(()=>{function ch(s,e=0,t=0){let n=Math.imul(s|0,374761393)^Math.imul(e|0,668265263)^Math.imul(t|0,607000170);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,Math.imul(n,2246822519)>>>0}var Ya=class{constructor(e=1){this.seed(e)}seed(e){return this.s=e>>>0,this}next(){this.s=this.s+1831565813|0;let e=Math.imul(this.s^this.s>>>15,1|this.s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e){return Math.floor(this.next()*e)}chance(e){return this.next()<e}pick(e){return e[Math.floor(this.next()*e.length)]}weighted(e){let t=0;for(let i of e)t+=i[1];let n=this.next()*t;for(let i of e)if(n-=i[1],n<=0)return i[0];return e[e.length-1][0]}};function hd(s,e,t=0){let n=Math.floor(s),i=Math.floor(e),r=s-n,o=e-i,a=r*r*(3-2*r),l=o*o*(3-2*o),c=(p,g)=>ch(p,g,t)/4294967296,h=c(n,i),u=c(n+1,i),f=c(n,i+1),d=c(n+1,i+1);return h+(u-h)*a+(f-h)*l+(h-u-f+d)*a*l}var Io=17037,Ja=s=>{let e=Math.floor(Math.abs(Number(s)));return Number.isFinite(e)&&e>0?e%4294967296:Io},z0=s=>{let e=2166136261;for(let t=0;t<s.length;t++)e=Math.imul(e^s.charCodeAt(t),16777619);return e},Za=(s,e,t=0)=>ch(s,z0(e),t),ys=(s,e,t=0)=>new Ya(Za(s,e,t)),ud=[{id:"downtown",name:"Dense downtown",core:.95,height:1,green:.15,industry:.1,spacing:86,density:1},{id:"port",name:"Industrial port",core:.45,height:.45,green:.12,industry:.75,spacing:112,density:.85},{id:"garden",name:"Garden city",core:.3,height:.3,green:.85,industry:.05,spacing:104,density:.75},{id:"market",name:"Market town",core:.55,height:.4,green:.4,industry:.15,spacing:90,density:.95},{id:"suburb",name:"Suburban sprawl",core:.25,height:.25,green:.55,industry:.2,spacing:98,density:.8},{id:"metropolis",name:"Mixed metropolis",core:.75,height:.8,green:.35,industry:.35,spacing:96,density:1}];function To(s){let e=ys(s,"character"),t=ud[e.int(ud.length)],n=i=>Math.min(1,Math.max(0,i+e.range(-.12,.12)));return{...t,core:n(t.core),height:n(t.height),green:n(t.green),industry:n(t.industry),spacing:t.spacing*e.range(.92,1.1),wide:e.range(.2,.6),palette:e.int(4)}}var V0=["New","Port","Upper","Old","East","Lower","Saint","Grand","North","West"],W0=["Mar","Hol","Ash","Bren","Cald","Dun","Ell","Fair","Gar","Kes","Lin","Mor","Ren","Sel","Tor","Wes"],K0=["ford","haven","mere","port","wick","field","gate","bridge","stead","more"];function $a(s){let e=ys(s,"name");return`${e.chance(.45)?`${e.pick(V0)} `:""}${e.pick(W0)}${e.pick(K0)}`}var Nt={ASPHALT:0,KERB:1,GRASS:2,GRAVEL:3,RUNOFF:4},hh=["asphalt","kerb","grass","gravel","runoff"],q0=2,fd=4;function X0(s,e,t,n,i,r){let o=(f,d)=>Math.pow(Math.hypot(d[0]-f[0],d[1]-f[1],(d[2]-f[2])*2)||1e-4,.5),l=0+o(s,e),c=l+o(e,t),h=c+o(t,n),u=l+(c-l)*i;for(let f=0;f<3;f++){let d=(l-u)/(l-0)*s[f]+(u-0)/(l-0)*e[f],p=(c-u)/(c-l)*e[f]+(u-l)/(c-l)*t[f],g=(h-u)/(h-c)*t[f]+(u-c)/(h-c)*n[f],A=(c-u)/(c-0)*d+(u-0)/(c-0)*p,m=(h-u)/(h-l)*p+(u-l)/(h-l)*g;r[f]=(c-u)/(c-l)*A+(u-l)/(c-l)*m}return r}var Ro={face:2.3,wall:3.9,shell:.9,taper:46},Y0={mountain:{spring:3.4,crown:7.6,arch:!0},highway:{spring:4.2,crown:7,arch:!0},short:{spring:3,crown:6.6,arch:!0},underpass:{spring:5.7,crown:5.7,arch:!1}},ja=class{constructor(e){this.def=e,this.width=e.width,this.halfW=e.width/2,this.street=!!e.street,this.build()}build(){let e=this.def.points,t=e.length,n=[],i=[0,0,0];for(let x=0;x<t;x++){let S=e[(x-1+t)%t],E=e[x],_=e[(x+1)%t],v=e[(x+2)%t],L=Math.max(8,Math.ceil(Math.hypot(_[0]-E[0],_[1]-E[1])/1));for(let B=0;B<L;B++)X0(S,E,_,v,B/L,i),n.push([i[0],i[1],i[2]])}let r=[0];for(let x=1;x<=n.length;x++){let S=n[x-1],E=n[x%n.length];r.push(r[x-1]+Math.hypot(E[0]-S[0],E[1]-S[1]))}let o=r[r.length-1],a=Math.round(o/q0);this.N=a,this.length=o,this.ds=o/a;let l=this.px=new Float32Array(a),c=this.pz=new Float32Array(a),h=this.py=new Float32Array(a),u=0;for(let x=0;x<a;x++){let S=x*this.ds;for(;r[u+1]<S;)u++;let E=(S-r[u])/(r[u+1]-r[u]||1),_=n[u],v=n[(u+1)%n.length];l[x]=_[0]+(v[0]-_[0])*E,c[x]=_[1]+(v[1]-_[1])*E,h[x]=_[2]+(v[2]-_[2])*E}for(let x=0;x<6;x++){let S=h.slice();for(let E=0;E<a;E++){let _=0;for(let v=-6;v<=6;v++)_+=S[(E+v+a)%a];h[E]=_/13}}let f=this.tx=new Float32Array(a),d=this.tz=new Float32Array(a),p=this.nx=new Float32Array(a),g=this.nz=new Float32Array(a),A=this.heading=new Float32Array(a),m=this.grade=new Float32Array(a);for(let x=0;x<a;x++){let S=(x-1+a)%a,E=(x+1)%a,_=l[E]-l[S],v=c[E]-c[S],L=Math.hypot(_,v)||1;_/=L,v/=L,f[x]=_,d[x]=v,p[x]=v,g[x]=-_,A[x]=Math.atan2(_,v),m[x]=(h[E]-h[S])/(2*this.ds)}let y=this.curv=new Float32Array(a);for(let x=0;x<a;x++){let S=(x-2+a)%a,E=(x+2)%a,_=A[E]-A[S];for(;_>Math.PI;)_-=2*Math.PI;for(;_<-Math.PI;)_+=2*Math.PI;y[x]=_/(4*this.ds)}Bo(y,4,3);let M=this.vcurv=new Float32Array(a);for(let x=0;x<a;x++){let S=(x-3+a)%a,E=(x+3)%a;M[x]=(h[E]-2*h[x]+h[S])/(9*this.ds*this.ds)}Bo(M,4,3),this.buildHash(),this.buildSides(),this.buildSectorsAndZones(),this.buildRacingLine(),this.buildCorners(),this.buildPit(),this.buildTunnels()}buildHash(){this.cell=40,this.hash=new Map;for(let r=0;r<this.N;r++){let o=this.key(Math.floor(this.px[r]/this.cell),Math.floor(this.pz[r]/this.cell)),a=this.hash.get(o);a||this.hash.set(o,a=[]),a.push(r)}let e=1/0,t=-1/0,n=1/0,i=-1/0;for(let r=0;r<this.N;r++)e=Math.min(e,this.px[r]),t=Math.max(t,this.px[r]),n=Math.min(n,this.pz[r]),i=Math.max(i,this.pz[r]);this.bounds={minX:e,maxX:t,minZ:n,maxZ:i,cx:(e+t)/2,cz:(n+i)/2,size:Math.max(t-e,i-n)}}key(e,t){return e*73856093^t*19349663}globalNearest(e,t,n=1,i=null){let r=Math.floor(e/this.cell),o=Math.floor(t/this.cell),a=-1,l=1/0;for(let c=n;c<=40;c=c*2+1){for(let h=-c;h<=c;h++)for(let u=-c;u<=c;u++){let f=this.hash.get(this.key(r+h,o+u));if(f)for(let d of f){if(i&&i(d))continue;let p=(this.px[d]-e)**2+(this.pz[d]-t)**2;p<l&&(l=p,a=d)}}if(a>=0)break}return{i:a,d:Math.sqrt(l)}}buildSides(){let e=this.N,t=this.halfW;this.kerbL=new Uint8Array(e),this.kerbR=new Uint8Array(e),this.runL=new Uint8Array(e),this.runR=new Uint8Array(e),this.barL=new Float32Array(e),this.barR=new Float32Array(e);let n=[];for(let l=0;l<e;l++)Math.abs(this.curv[l])>.0075&&n.push(l);let i=Math.round(22/this.ds);for(let l of n)for(let c=-i;c<=i;c++){let h=(l+c+e)%e;this.kerbL[h]=1,this.kerbR[h]=1}let r=Math.round(70/this.ds);for(let l=0;l<e;l++)this.runL[l]=this.street?Nt.RUNOFF:Nt.GRASS,this.runR[l]=this.runL[l];if(!this.street)for(let l=0;l<e;l++){let c=this.curv[l];if(!(Math.abs(c)<.011))for(let h=-r/3;h<=r;h++){let u=(l+Math.round(h)+e)%e;c>0?this.runR[u]=Nt.GRAVEL:this.runL[u]=Nt.GRAVEL}}let o=this.def.barrier;for(let l=0;l<e;l++){let c=t+o,h=t+o;this.runL[l]===Nt.GRAVEL&&(c+=14),this.runR[l]===Nt.GRAVEL&&(h+=14),this.street&&Math.abs(this.curv[l])>.01&&(this.curv[l]>0?h+=7:c+=7),this.barL[l]=c,this.barR[l]=h}let a=Math.round(160/this.ds);for(let l=0;l<e;l++)for(let c of[1,-1]){let h=c>0?this.barL:this.barR,u=h[l];for(let f=t+2;f<=u+t+4;f+=3){let d=this.px[l]+this.nx[l]*f*c,p=this.pz[l]+this.nz[l]*f*c,g=this.globalNearest(d,p,1,A=>{let m=Math.abs(A-l);return m=Math.min(m,e-m),m<a});if(g.i>=0&&g.d<t+3){h[l]=Math.max(t+2,Math.min(u,(f+(t-g.d))/2+t*.5));break}}}Bo(this.barL,3,2,Math.min),Bo(this.barR,3,2,Math.min);for(let l=0;l<40;l++){let c=!1;for(let h of[1,-1]){let u=h>0?this.barL:this.barR;for(let f=0;f<e;f++){let d=(f+1)%e,p=u[f]*h,g=u[d]*h,A=this.px[d]+this.nx[d]*g-(this.px[f]+this.nx[f]*p),m=this.pz[d]+this.nz[d]*g-(this.pz[f]+this.nz[f]*p);if(A*this.tx[f]+m*this.tz[f]<.4*this.ds)for(let y of[f,d,(f-1+e)%e,(d+1)%e])u[y]>t+1.6&&(u[y]=Math.max(t+1.6,u[y]-.25),c=!0)}}if(!c)break}}buildSectorsAndZones(){let e=this.length;this.sectors=[0,e/3,2*e/3];let t=this.N,n=new Uint8Array(t);for(let l=0;l<t;l++)n[l]=Math.abs(this.curv[l])<.0028?1:0;let i=0;for(;n[i]&&i<t-1;)i++;let r=[],o=i,a=0;for(let l=0;l<=t;l++){let c=(i+l)%t;n[c]&&l<t?(a||(o=c),a++):a&&(r.push({from:o,len:a}),a=0)}r.sort((l,c)=>c.len-l.len),this.drsZones=[];for(let l of r.slice(0,2)){let c=l.len*this.ds;if(c<380)continue;let h=(l.from*this.ds+70)%e,u=(l.from*this.ds+c-110)%e;this.drsZones.push({detect:(h-130+e)%e,start:h,end:u,length:c-180})}this.straights=r.filter(l=>l.len*this.ds>160).map(l=>({from:l.from*this.ds,len:l.len*this.ds}))}buildRacingLine(){let e=this.N,t=this.halfW-1.3,n=new Float32Array(e),i=new Float32Array(e),r=new Float32Array(e);(()=>{for(let c=0;c<e;c++)i[c]=this.px[c]+this.nx[c]*n[c],r[c]=this.pz[c]+this.nz[c]*n[c]})();for(let c of[24,12,6,3])for(let h=0;h<70;h++)for(let u=0;u<e;u++){let f=(u-c+e)%e,d=(u+c)%e,p=(i[f]+i[d])/2,g=(r[f]+r[d])/2,A=(p-this.px[u])*this.nx[u]+(g-this.pz[u])*this.nz[u];A=n[u]+(A-n[u])*.6,n[u]=Math.max(-t,Math.min(t,A)),i[u]=this.px[u]+this.nx[u]*n[u],r[u]=this.pz[u]+this.nz[u]*n[u]}this.lineOff=n,this.lineX=i,this.lineZ=r;let a=this.lineCurv=new Float32Array(e),l=this.lineDs=new Float32Array(e);for(let c=0;c<e;c++){let h=(c-3+e)%e,u=(c+3)%e,f=i[c]-i[h],d=r[c]-r[h],p=i[u]-i[c],g=r[u]-r[c],A=f*g-d*p,m=Math.hypot(f,d),y=Math.hypot(p,g),M=Math.hypot(i[u]-i[h],r[u]-r[h]);a[c]=-2*A/(m*y*M||1);let x=(c+1)%e;l[c]=Math.hypot(i[x]-i[c],r[x]-r[c])}Bo(a,3,2)}buildCorners(){let e=this.N,t=this.curv,n=[],i=Math.round(30/this.ds);for(let o=0;o<e;o++){let a=Math.abs(t[o]);if(a<.009)continue;let l=!0;for(let c=-i;c<=i&&l;c++)Math.abs(t[(o+c+e)%e])>a&&(l=!1);l&&n.push(o)}let r=[];for(let o of n){let a=r[r.length-1];if(a&&(o-a.i)*this.ds<70&&Math.sign(t[o])===Math.sign(t[a.i])){Math.abs(t[o])>Math.abs(t[a.i])&&(a.i=o);continue}r.push({i:o})}this.corners=r.map((o,a)=>{let l=o.i;for(let h=0;h<120;h++){let u=(o.i-h+e)%e;if(Math.abs(t[u])<.003){l=u;break}}let c=0;for(let h=1;h<300;h++){let u=(l-h+e)%e;if(Math.abs(t[u])>.004)break;c++}return{number:a+1,i:o.i,s:o.i*this.ds,entry:l,entryS:l*this.ds,dir:t[o.i]>0?"L":"R",radius:1/Math.abs(t[o.i]),straightBefore:c*this.ds}})}buildPit(){let e=this.halfW,t=this.pit={entry:-170,exit:230,offset:-(e+10),boxStart:10,boxGap:9,limit:80/3.6,wallFrom:-100,wallTo:160,wallLat:-(e+fd)};this.pitWall=new Uint8Array(this.N);for(let n=t.entry-20;n<=t.exit+20;n+=this.ds){let i=this.wrap(Math.round(this.wrapS(n)/this.ds));this.barR[i]=Math.max(this.barR[i],e+16),this.runR[i]=Nt.RUNOFF,this.kerbR[i]=0,n>=t.wallFrom&&n<=t.wallTo&&(this.pitWall[i]=1)}}buildTunnels(){let e=this.N,t=this.halfW,n=t+Ro.face,i=this.tunnel=new Uint8Array(e),r=this.sky=new Float32Array(e).fill(1);this.tunnels=(this.def.tunnels||[]).map((o,a)=>{let l=Math.round(o.from/this.ds),c=Math.round((o.to-o.from)/this.ds/2)*2,h=Math.round(Ro.taper/this.ds);for(let u=-h;u<=c+h;u++){let f=this.wrap(l+u),d=u<0?-u:u>c?u-c:0,p=dd(0,1,d/h);this.barL[f]=Math.min(this.barL[f],n+(this.barL[f]-n)*p),this.barR[f]=Math.min(this.barR[f],n+(this.barR[f]-n)*p),d<8&&(this.runL[f]=this.runR[f]=Nt.RUNOFF),d||(i[f]=a+1);let g=Math.min(u,c-u)*this.ds;r[f]=Math.min(r[f],g<0?1-.45*Math.exp(g/5):.55*Math.exp(-g/13))}return{...o,index:a,i0:l,n:c,i1:l+c,from:l*this.ds,to:(l+c)*this.ds,face:n,wall:t+Ro.wall,half:t+Ro.wall+Ro.shell,...Y0[o.style]}})}wrap(e){let t=this.N;return(e%t+t)%t}wrapS(e){let t=this.length;return(e%t+t)%t}project(e,t,n,i){let r=this.N,o=n,a=1/0;if(n<0)o=this.globalNearest(e,t).i;else{for(let A=-24;A<=24;A++){let m=(n+A+r)%r,y=(this.px[m]-e)**2+(this.pz[m]-t)**2;y<a&&(a=y,o=m)}a>3600&&(o=this.globalNearest(e,t).i)}let l=o,c=((e-this.px[l])*this.tx[l]+(t-this.pz[l])*this.tz[l])/this.ds,h=l;c<0&&(h=(o-1+r)%r,c=1+c),c=Math.max(0,Math.min(1,c));let u=(h+1)%r,f=this.px[h]+(this.px[u]-this.px[h])*c,d=this.pz[h]+(this.pz[u]-this.pz[h])*c,p=this.nx[h]+(this.nx[u]-this.nx[h])*c,g=this.nz[h]+(this.nz[u]-this.nz[h])*c;return i.i=h,i.t=c,i.s=(h+c)*this.ds,i.lat=(e-f)*p+(t-d)*g,i.y=this.py[h]+(this.py[u]-this.py[h])*c,i.grade=this.grade[h],i}pointAt(e,t=0,n={}){let i=this.wrapS(e)/this.ds,r=Math.floor(i)%this.N,o=(r+1)%this.N,a=i-Math.floor(i),l=this.nx[r]+(this.nx[o]-this.nx[r])*a,c=this.nz[r]+(this.nz[o]-this.nz[r])*a;n.x=this.px[r]+(this.px[o]-this.px[r])*a+l*t,n.z=this.pz[r]+(this.pz[o]-this.pz[r])*a+c*t,n.y=this.py[r]+(this.py[o]-this.py[r])*a;let h=this.heading[o]-this.heading[r];return h>Math.PI&&(h-=2*Math.PI),h<-Math.PI&&(h+=2*Math.PI),n.heading=this.heading[r]+h*a,n.i=r,n}surfaceAt(e,t){let n=this.halfW,i=Math.abs(t);if(i<=n)return Nt.ASPHALT;let r=t>0;return(r?this.kerbL[e]:this.kerbR[e])&&i<=n+1.3?Nt.KERB:i<=n+1.8?(this.street,Nt.RUNOFF):r?this.runL[e]:this.runR[e]}barrierAt(e,t,n=!1){return t>0?this.barL[e]:this.pitWall[e]&&!n?Math.min(this.barR[e],this.halfW+fd):this.barR[e]}barrierFace(e,t,n=!1){return t>0?this.barL[e]:-this.barrierAt(e,-1,n)}barrierKind(e,t){return this.tunnel[e]||t<0&&this.pitWall[e]||this.street?"concrete":(t>0?this.runL[e]:this.runR[e])===Nt.GRAVEL?"tyres":"armco"}outer(e,t){let n=t>0?this.barL[e]:this.barR[e];for(let i=-7;i<=7;i+=7){let r=this.tunnel[this.wrap(e+i)];r&&(n=Math.max(n,this.tunnels[r-1].half+.7))}return n}ceiling(e,t){let n=this.tunnel[e];if(!n)return 1/0;let i=this.tunnels[n-1];if(!i.arch)return i.crown;let r=Math.min(1,Math.abs(t)/i.wall);return i.spring+(i.crown-i.spring)*Math.sqrt(1-r*r)}vcurvAt(e){let t=this.wrapS(e)/this.ds,n=Math.floor(t)%this.N,i=(n+1)%this.N,r=t-Math.floor(t);return this.vcurv[n]+(this.vcurv[i]-this.vcurv[n])*r}surfaceHeight(e,t,n){let i=Math.abs(n);switch(e){case Nt.KERB:{let r=Math.min(1,Math.max(0,(i-this.halfW)/1.3));return .004+Math.sin(r*Math.PI*.9)*.05+.005*Math.sin(t*3.2)}case Nt.ASPHALT:return 7e-4*Math.sin(t*.83+n*.61)+2e-4*Math.sin(t*2.1+1.3)+.0014*Math.sin(t*.21-n*.5);case Nt.GRASS:return-.008+.003*Math.sin(t*.52+n*.9)+.0015*Math.sin(t*1.13-n*.6);case Nt.GRAVEL:return-.03+.004*Math.sin(t*.71+n*1.3)+.0025*Math.sin(t*1.6-n*.9);default:return 0}}terrainHeight(e,t){let n=this.globalNearest(e,t,2),i=n.i>=0?this.py[n.i]:0,r=n.i>=0?n.d:500,o=dd(this.halfW+30,this.halfW+180,r),a=this.hillPhase||0,l=(Math.sin(e*.0061+a)*Math.cos(t*.0047+a*1.7)*18+Math.sin(e*.017+t*.011+a*2.3)*5+Math.sin(t*.0023+1+a)*10)*(this.def.hills??1),c=r<this.halfW+2?-.06:-.12;return i+c+o*l}};function dd(s,e,t){let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)}function Bo(s,e,t,n=null){let i=s.length;for(let r=0;r<t;r++){let o=s.slice();for(let a=0;a<i;a++)if(n){let l=o[a];for(let c=-e;c<=e;c++)l=n(l,o[(a+c+i)%i]);s[a]=l}else{let l=0;for(let c=-e;c<=e;c++)l+=o[(a+c+i)%i];s[a]=l/(2*e+1)}}}var Ln=7,fh=8;function J0(s){let e=ys(s,"streets"),t=To(s),n=g=>{let A=[0];for(let y=0;y<g;y++)A.push(A[y]+t.spacing*e.range(1.38,1.95));let m=(A[0]+A[g])/2;return A.map(y=>y-m)},i=n(Ln),r=n(fh),o=e.range(8,26),a=e.range(420,760),l=e.range(420,760),c=e.next()*6.28,h=e.next()*6.28,u=(g,A)=>[g+Math.sin(A/a*6.283+c)*o,A+Math.sin(g/l*6.283+h)*o*.8],f=e.range(2.5,9),d=Za(s,"hills")&4095;return{xs:i,zs:r,warp:u,elevation:(g,A)=>f*2*(hd(g/520+40,A/520+40,d)-.35),ch:t}}function pd(s){let e=new Map,t=(c,h)=>s.has(h*Ln+c),n=(c,h)=>h*(Ln+1)+c,i=(c,h)=>e.has(c)?!1:(e.set(c,h),!0);for(let c of s){let h=c%Ln,u=(c-h)/Ln,f=!0;if(t(h,u-1)||(f=i(n(h,u),n(h+1,u))&&f),t(h+1,u)||(f=i(n(h+1,u),n(h+1,u+1))&&f),t(h,u+1)||(f=i(n(h+1,u+1),n(h,u+1))&&f),t(h-1,u)||(f=i(n(h,u+1),n(h,u))&&f),!f)return null}let r=e.keys().next().value,o=[],a=r;do o.push(a),a=e.get(a);while(a!==r&&o.length<200);if(o.length!==e.size)return null;let l=c=>[c%(Ln+1),Math.floor(c/(Ln+1))];return o.map(l).filter((c,h,u)=>{let f=u[(h-1+u.length)%u.length],d=u[(h+1)%u.length];return(c[0]-f[0])*(d[1]-c[1])!==(c[1]-f[1])*(d[0]-c[0])})}function Z0(s,e){let t=J0(s),n=ys(s,"circuit",e),i=new Set,r=(S,E)=>E*Ln+S,o=1+n.int(Ln-2),a=1+n.int(fh-5);for(let S=0;S<4;S++)i.add(r(o,a+S));let l=8+n.int(6);for(let S=0;S<400&&i.size<l;S++){let E=[...i],_=E[n.int(E.length)],v=_%Ln,L=(_-v)/Ln,B=n.pick([[1,0],[-1,0],[0,1],[0,-1]]),F=v+B[0],Q=L+B[1];F<0||Q<0||F>=Ln||Q>=fh||i.has(r(F,Q))||(i.add(r(F,Q)),pd(i)||i.delete(r(F,Q)))}let c=pd(i);if(!c||c.length<8)return null;n.chance(.5)&&c.reverse();let h=c.map(([S,E])=>[t.xs[S],t.zs[E]]),u=h.length,f=(S,E)=>Math.hypot(E[0]-S[0],E[1]-S[1]),d=0;for(let S=0;S<u;S++)f(h[S],h[(S+1)%u])>f(h[d],h[(d+1)%u])&&(d=S);let p=h[d],g=h[(d+1)%u],A=f(p,g);if(A<590)return null;let m=[(g[0]-p[0])/A,(g[1]-p[1])/A],y=Math.max(255,A*.46),M=[],x=(S,E)=>{let[_,v]=t.warp(S,E);M.push([_,v,t.elevation(_,v)])};for(let S of[0,110,220])y+S<A-95&&x(p[0]+m[0]*(y+S),p[1]+m[1]*(y+S));for(let S=1;S<=u;S++){let E=h[(d+S)%u],_=h[(d+S-1)%u],v=h[(d+S+1)%u],L=f(_,E),B=f(E,v),F=Math.min(n.pick([24,28,34,44,62]),L*.42,B*.42),Q=[(E[0]-_[0])/L,(E[1]-_[1])/L],z=[(v[0]-E[0])/B,(v[1]-E[1])/B];if(S>1)for(let I=130;I<L-120;I+=110)x(_[0]+Q[0]*I,_[1]+Q[1]*I);for(let I of[0,.5,1]){let P=1-I;x(P*P*(E[0]-Q[0]*F)+2*P*I*E[0]+I*I*(E[0]+z[0]*F),P*P*(E[1]-Q[1]*F)+2*P*I*E[1]+I*I*(E[1]+z[1]*F))}}for(let S of[250,125])y-S>90&&x(p[0]+m[0]*(y-S),p[1]+m[1]*(y-S));return{G:t,pts:M}}var uh=new Map;function dh(s){if(uh.has(s))return uh.get(s);let e=$a(s),t=To(s),n={id:"seedline",country:t.name,theme:"city",generated:!0,seed:s,width:12.5,barrier:3.4,hills:0,defaultTime:["golden","night","noon","morning"][ys(s,"time").int(4)],startIndex:0,street:!0,name:`${e} Street Circuit`,description:`Grown from world seed ${s}: ${t.name.toLowerCase()}, with its own streets, districts, tunnels and circuit. Another seed builds another city.`};for(let r=0;r<80;r++){let o=Z0(s,r);if(!o)continue;let a={...n,points:o.pts,elevation:o.G.elevation,grid:{xs:o.G.xs,zs:o.G.zs,warp:o.G.warp}},l=new ja(a);if(!(l.length<2300||l.length>5200||!$0(l)))return a.laps=Math.max(3,Math.round(15e3/l.length)),a.tunnels=j0(l,s),uh.set(s,a),a}return{...dh(Za(s,"fallback")),...n}}function $0(s){for(let e=0;e<s.N;e++)if(Math.abs(s.curv[e])>1/13)return!1;for(let e=s.pit.entry-10;e<s.pit.exit+10;e+=4)if(Math.abs(s.curv[s.wrap(Math.round(s.wrapS(e)/s.ds))])>.004)return!1;for(let e=0;e<s.N;e+=6)for(let t=e+90;t<s.N-90+Math.min(e,90);t+=6)if(t-e<s.N-90&&(s.px[e]-s.px[t])**2+(s.pz[e]-s.pz[t])**2<3844)return!1;return!0}function j0(s,e){let t=ys(e,"tunnels"),n=[],i=2+t.int(2),r=s.length;for(let o=0;o<160&&n.length<i;o++){let a=n.length===0?t.range(190,330):t.pick([t.range(62,95),t.range(110,170)]),l=t.range(330,r-300-a),c=l+a;if(n.some(f=>l<f.to+190&&c>f.from-190))continue;let h=0,u=0;for(let f=l-40;f<c+40;f+=4){let d=Math.abs(s.curv[s.wrap(Math.round(f/s.ds))]);h=Math.max(h,d),(f<l+16||f>c-16)&&(u=Math.max(u,d))}h>1/34||u>.006||n.push({from:l,to:c,style:a>180?"highway":a<100?"underpass":t.pick(["underpass","highway"])})}return n}var rn=9.81,er=1.225,Fn=[{id:"apex",name:"APEX R",class:"GT3",style:"gt",number:7,tagline:"Mid-engine GT racer. Balanced, communicative, built for long stints.",drivetrain:"RWD",layout:"Mid-engine",powerKw:405,mass:1290,cgHeight:.43,wheelbase:2.63,trackF:1.67,trackR:1.63,frontWeight:.45,yawRadius:1.18,wheelRadius:.335,wheelInertia:1.5,gripScale:1,engine:{type:"ice",cylinders:8,idle:1200,redline:8600,limiter:8900,inertia:.2,brake:55,torque:[[1e3,330],[2500,420],[4e3,505],[5500,560],[6800,575],[7800,548],[8900,470]],fuelRate:.046},gears:[3.1,2.3,1.82,1.49,1.25,1.07],finalDrive:3.6,shiftTime:.075,efficiency:.9,aero:{cd0:.8,clF0:.55,clR0:.55,kF:.085,kR:.11,kdF:.006,kdR:.016,floor:.55,hOpt:.055,drsDrag:.1},brakeTorque:13200,brakeBias:.57,fuelCapacity:110,fuelDefault:45,springs:[120,130],susp:{unsprung:42,rcF:.05,rcR:.06,antiDive:.25,antiSquat:.3,camberGain:.55,bumpTravel:.045,droop:.07},dims:{length:4.62,width:2.02,height:1.19},color:"#e8ecef",accent:"#ff3b2f"},{id:"proto",name:"PROTO LM",class:"LMP",style:"proto",number:11,tagline:"Closed-cockpit prototype. Huge downforce, ruthless on the brakes.",drivetrain:"RWD",layout:"Mid-engine",powerKw:500,mass:960,cgHeight:.33,wheelbase:3.01,trackF:1.62,trackR:1.58,frontWeight:.44,yawRadius:1.25,wheelRadius:.34,wheelInertia:1.3,gripScale:1.04,engine:{type:"ice",cylinders:6,idle:2e3,redline:9600,limiter:9800,inertia:.14,brake:50,torque:[[2e3,360],[4e3,470],[5500,540],[7e3,560],[8500,540],[9800,470]],fuelRate:.05},gears:[2.95,2.25,1.82,1.53,1.32,1.16,1.04],finalDrive:3.55,shiftTime:.04,efficiency:.92,aero:{cd0:.82,clF0:1.15,clR0:1.05,kF:.13,kR:.16,kdF:.008,kdR:.02,floor:1.45,hOpt:.045,drsDrag:.12},brakeTorque:12500,brakeBias:.56,fuelCapacity:75,fuelDefault:35,springs:[170,180],susp:{unsprung:36,rcF:.03,rcR:.045,antiDive:.3,antiSquat:.35,camberGain:.65,bumpTravel:.035,droop:.06},dims:{length:4.75,width:1.98,height:1.05},color:"#121417",accent:"#2ee6c5"},{id:"nightfall",name:"NIGHTFALL V12",class:"HYPER",style:"super",number:12,tagline:"Road-legal hypercar. Low drag, enormous top end, handles with respect.",drivetrain:"RWD",layout:"Mid-engine V12",powerKw:560,mass:1495,cgHeight:.46,wheelbase:2.7,trackF:1.7,trackR:1.66,frontWeight:.42,yawRadius:1.25,wheelRadius:.345,wheelInertia:1.7,gripScale:.93,engine:{type:"ice",cylinders:12,idle:1e3,redline:8900,limiter:9200,inertia:.26,brake:60,torque:[[1e3,420],[2500,560],[4e3,650],[5500,700],[7e3,690],[8200,640],[9200,560]],fuelRate:.06},gears:[3.3,2.4,1.86,1.5,1.24,1.04,.88],finalDrive:3.35,shiftTime:.09,efficiency:.88,aero:{cd0:.7,clF0:.3,clR0:.35,kF:.05,kR:.08,kdF:.004,kdR:.012,floor:.35,hOpt:.07,drsDrag:.06},brakeTorque:13e3,brakeBias:.6,fuelCapacity:90,fuelDefault:45,springs:[95,105],susp:{unsprung:45,rcF:.06,rcR:.075,antiDive:.2,antiSquat:.25,camberGain:.5,bumpTravel:.055,droop:.08},dims:{length:4.7,width:2.04,height:1.14},color:"#6a2bd6",accent:"#ffb020"},{id:"rally",name:"RALLY XR",class:"TCR",style:"rally",number:33,tagline:"All-wheel-drive hot hatch. Short gears, forgiving, loves kerbs.",drivetrain:"AWD",layout:"Front-engine",powerKw:290,awdFront:.42,mass:1230,cgHeight:.5,wheelbase:2.58,trackF:1.6,trackR:1.58,frontWeight:.58,yawRadius:1.12,wheelRadius:.33,wheelInertia:1.3,gripScale:.97,engine:{type:"ice",cylinders:4,idle:1e3,redline:7400,limiter:7600,inertia:.17,brake:40,torque:[[1e3,260],[2200,420],[3500,470],[5e3,470],[6200,430],[7600,360]],fuelRate:.035},gears:[3.4,2.42,1.85,1.48,1.2,1],finalDrive:4.1,shiftTime:.07,efficiency:.86,aero:{cd0:.74,clF0:.35,clR0:.4,kF:.05,kR:.08,kdF:.004,kdR:.012,floor:.25,hOpt:.08,drsDrag:.07},brakeTorque:10500,brakeBias:.64,fuelCapacity:70,fuelDefault:35,springs:[80,70],susp:{unsprung:40,rcF:.09,rcR:.1,antiDive:.15,antiSquat:.15,camberGain:.35,bumpTravel:.07,droop:.1},dims:{length:4.3,width:1.9,height:1.4},color:"#ff6a1a",accent:"#111418"},{id:"volt",name:"VOLT GT-E",class:"E-GT",style:"ev",number:1,tagline:"Twin-motor electric grand tourer. Instant torque, heavy, single speed.",drivetrain:"AWD",layout:"Twin motor",powerKw:520,awdFront:.4,mass:1840,cgHeight:.4,wheelbase:2.9,trackF:1.68,trackR:1.66,frontWeight:.49,yawRadius:1.32,wheelRadius:.345,wheelInertia:1.8,gripScale:.95,engine:{type:"ev",idle:0,redline:16e3,limiter:16500,inertia:.08,brake:45,maxTorque:1050,fuelRate:0},gears:[1],finalDrive:8.6,shiftTime:0,efficiency:.94,aero:{cd0:.64,clF0:.25,clR0:.3,kF:.045,kR:.07,kdF:.004,kdR:.011,floor:.3,hOpt:.07,drsDrag:.05},brakeTorque:14500,brakeBias:.6,fuelCapacity:0,fuelDefault:0,springs:[110,115],susp:{unsprung:48,rcF:.06,rcR:.07,antiDive:.2,antiSquat:.25,camberGain:.5,bumpTravel:.05,droop:.08},dims:{length:4.95,width:2,height:1.28},color:"#1fb7c7",accent:"#e8ecef"},{id:"formula",name:"VORTEX FR",class:"FORMULA",style:"formula",number:4,tagline:"Open-wheel single-seater. Featherweight, savage downforce, punishes every mistake.",drivetrain:"RWD",layout:"Mid-engine V6 hybrid",powerKw:740,mass:800,cgHeight:.28,wheelbase:3.6,trackF:1.6,trackR:1.55,frontWeight:.45,yawRadius:1.3,wheelRadius:.36,wheelInertia:1.2,gripScale:1.1,engine:{type:"ice",cylinders:6,idle:4e3,redline:12e3,limiter:12500,inertia:.08,brake:45,torque:[[4e3,430],[6e3,540],[8e3,620],[1e4,630],[11500,600],[12500,540]],fuelRate:.05},gears:[3,2.35,1.95,1.66,1.45,1.29,1.16,1.05],finalDrive:4.55,shiftTime:.03,efficiency:.93,aero:{cd0:.95,clF0:1.4,clR0:1.3,kF:.15,kR:.17,kdF:.009,kdR:.022,floor:1.9,hOpt:.04,drsDrag:.16},brakeTorque:10500,brakeBias:.56,fuelCapacity:100,fuelDefault:40,springs:[200,190],susp:{unsprung:30,rcF:.04,rcR:.06,antiDive:.35,antiSquat:.4,camberGain:.7,bumpTravel:.03,droop:.05},dims:{length:5.5,width:2,height:.97},color:"#0d1b2a",accent:"#ffcf3a"}],md=s=>Fn.find(e=>e.id===s)||Fn[0],ph={soft:{id:"soft",name:"Soft",color:"#ff3b3b",mu:1.78,wetMu:.82,tOpt:92,window:14,wear:1.7,heat:1.15},medium:{id:"medium",name:"Medium",color:"#ffd23f",mu:1.7,wetMu:.8,tOpt:98,window:16,wear:1,heat:1},hard:{id:"hard",name:"Hard",color:"#f2f2f2",mu:1.62,wetMu:.76,tOpt:106,window:18,wear:.6,heat:.88},wet:{id:"wet",name:"Wet",color:"#3aa0ff",mu:1.42,wetMu:1.36,tOpt:62,window:16,wear:2.4,heat:1.25}},Ah={asphalt:{mu:1,crr:.013,drag:0,bump:0},kerb:{mu:.9,crr:.018,drag:0,bump:1},runoff:{mu:.94,crr:.016,drag:0,bump:0},grass:{mu:.58,crr:.045,drag:.0034,bump:.35},gravel:{mu:.48,crr:.16,drag:.016,bump:.7}};function eg(s){let e=[],t=s.length;for(let n=0;n<t;n++){let i=s[(n-1+t)%t],r=s[n],o=s[(n+1)%t],a=r[3]||25,l=Ad(r[0]-i[0],r[1]-i[1]),c=Ad(o[0]-r[0],o[1]-r[1]),h=[r[0]-l[0]*a,r[1]-l[1]*a],u=[r[0]+c[0]*a,r[1]+c[1]*a];for(let f of[0,.5,1]){let d=1-f;e.push([d*d*h[0]+2*d*f*r[0]+f*f*u[0],d*d*h[1]+2*d*f*r[1]+f*f*u[1],r[2]||0])}}return e}function Ad(s,e){let t=Math.hypot(s,e)||1;return[s/t,e/t]}var el=[{id:"suncoast",name:"Suncoast Ring",country:"Pacific Coast",theme:"coast",description:"A fast coastal circuit: a 650 m main straight, a technical clifftop complex and a long sweeping back section where aero balance decides the lap.",width:14,barrier:16,hills:.7,defaultTime:"golden",laps:5,startIndex:0,tunnels:[{from:1868,to:1950,style:"short"},{from:2430,to:2636,style:"mountain"}],points:[[0,-150,0],[0,100,0],[0,330,.5],[-10,430,1],[-55,495,2],[-130,512,3],[-230,497,4],[-300,522,6],[-360,590,8],[-440,620,10],[-520,592,11],[-560,520,11],[-552,430,10],[-600,362,9],[-680,332,8],[-740,262,7],[-748,150,6],[-702,60,5],[-690,-60,4],[-722,-170,3],[-692,-262,2],[-612,-302,2],[-522,-272,1],[-452,-322,1],[-352,-382,.5],[-222,-402,0],[-112,-420,0],[-32,-392,0],[0,-310,0]]},{id:"ironwood",name:"Ironwood Park",country:"Northern Highlands",theme:"forest",description:"Old-school parkland circuit carved through pine forest. Big elevation change, blind crests and a plunging downhill section that punishes cold brakes.",width:12.5,barrier:13,hills:1.8,defaultTime:"morning",laps:5,startIndex:0,tunnels:[{from:1080,to:1166,style:"short"},{from:2060,to:2276,style:"mountain"}],points:[[0,0,10],[0,200,11],[0,400,13],[25,490,15],[100,535,17],[195,520,19],[255,465,22],[275,380,24],[340,305,26],[445,290,27],[540,325,29],[615,400,31],[640,500,33],[605,590,35],[520,635,36],[430,640,37],[370,705,38],[260,760,38],[120,770,36],[-20,720,33],[-120,630,30],[-160,500,26],[-140,380,22],[-190,250,18],[-260,150,15],[-270,30,12],[-210,-80,10],[-120,-140,9],[-40,-120,9],[0,-60,10]]},{id:"harbour",name:"Neon Harbour",country:"Port District",theme:"city",description:"A night street race between dockside warehouses. Ninety-degree corners, walls on every exit and a 700 m blast along the waterfront.",width:11.5,barrier:3.2,hills:0,defaultTime:"night",laps:6,startIndex:0,street:!0,tunnels:[{from:1400,to:1480,style:"underpass"},{from:2206,to:2466,style:"highway"}],points:eg([[0,420,0,32],[-180,420,0,24],[-180,560,0,24],[-420,560,0,30],[-420,300,0,22],[-300,300,0,22],[-300,120,0,30],[-520,120,0,34],[-520,-180,0,40],[-250,-260,0,30],[-120,-180,0,20],[0,-260,0,28]])}],Do=Io,gd={id:"seedline",generated:!0,theme:"city",street:!0};for(let s of["name","country","description","width","barrier","hills","defaultTime","laps","startIndex","points","tunnels","elevation","grid","seed"])Object.defineProperty(gd,s,{enumerable:!0,get:()=>s==="name"?`${$a(Do)} Street Circuit`:s==="country"?To(Do).name:dh(Do)[s]});el.push(gd);var _d=s=>(Do=Ja(s),Do);var xd={morning:{id:"morning",name:"Morning",sunElevation:18,sunAzimuth:110,exposure:.76},noon:{id:"noon",name:"Midday",sunElevation:58,sunAzimuth:165,exposure:.56},golden:{id:"golden",name:"Golden hour",sunElevation:11,sunAzimuth:250,exposure:.85},night:{id:"night",name:"Night",sunElevation:-12,sunAzimuth:250,exposure:.85}},yd={dry:{id:"dry",name:"Dry",wet:0,cloud:.1,ambient:24},overcast:{id:"overcast",name:"Overcast",wet:0,cloud:.8,ambient:17},rain:{id:"rain",name:"Rain",wet:1,cloud:1,ambient:13}},Ed={grandprix:{id:"grandprix",name:"Grand Prix",blurb:"Standing start, full field, flags, penalties and DRS.",ai:!0},sprint:{id:"sprint",name:"Sprint",blurb:"Three-lap dash. Grid order reversed, no DRS for the first lap.",ai:!0},endurance:{id:"endurance",name:"Endurance",blurb:"Long race with tyre wear, fuel load and one mandatory pit stop.",ai:!0},timetrial:{id:"timetrial",name:"Time Trial",blurb:"Solo running against the clock and your ghost. Track limits delete laps.",ai:!1},championship:{id:"championship",name:"Championship",blurb:"Three rounds, one per circuit. 25-18-15-12-10-8-6-4 points plus fastest lap.",ai:!0}};var vd=["#e8ecef","#121417","#ff3b2f","#ff6a1a","#ffd23f","#38e07b","#1fb7c7","#2f6bff","#6a2bd6","#ff4fa3","#8a96a3","#c9fb61"];var Md={rookie:{id:"rookie",name:"Rookie",pace:.78},club:{id:"club",name:"Club",pace:.85},pro:{id:"pro",name:"Pro",pace:.93},alien:{id:"alien",name:"Alien",pace:1}};var Sd="horizon-run-save-v2";function tl(s){return{frontWing:5,rearWing:6,rideF:Math.round(s.aero.hOpt*1e3+5),rideR:Math.round(s.aero.hOpt*1e3+15),springF:s.springs[0],springR:s.springs[1],arbF:6,arbR:5,bumpF:6,bumpR:6,reboundF:7,reboundR:7,brakeBias:Math.round(s.brakeBias*100),brakePressure:100,diffPower:55,diffCoast:35,preload:80,finalDrive:0,compound:"medium",pressureF:24.5,pressureR:24,camberF:-3,camberR:-2,fuel:s.fuelDefault}}function Cd(){let s={};for(let t of Fn)s[t.id]=tl(t);let e={};for(let t of Fn)e[t.id]={body:t.color,accent:t.accent};return{version:2,profile:{name:"Driver",code:"YOU",number:17,created:Date.now(),races:0,wins:0,podiums:0,poles:0,fastestLaps:0,distance:0,penalties:0,records:{},history:[]},garage:{carId:"nightfall",colors:e},setups:s,event:{mode:"grandprix",trackId:"suncoast",seed:Io,laps:5,opponents:7,difficulty:"club",aiPace:0,catchup:"light",weather:"dry",time:"golden",startPos:"back",rules:{damage:!0,tyreWear:!0,fuel:!0,penalties:!0,flags:!0,drs:!0,ghost:!0}},championship:null,settings:{quality:"auto",gpu:"auto",ao:!0,gfxRev:2,dynamicRes:!0,pacing:!0,resolution:1,shadows:!0,bloom:!0,motionBlur:!1,particles:!0,reflections:!0,mirrors:!0,rays:!0,haze:!0,objectBlur:"auto",flames:!0,dof:!0,scans:!0,interiors:!0,sharpness:.5,camera:"chase",fov:62,cockpitFov:75,shake:.6,units:"kmh",physics:"simple",handling:"sport",abs:!0,tc:!0,stability:!0,steeringAid:!0,autoGears:!0,racingLine:"braking",autoDrs:!1,volume:.8,engineVolume:.9,sfxVolume:.8,musicVolume:.45,showFps:!1,showStats:!1,telemetry:!1,sceneryDensity:"normal",sceneryDistance:"normal",traffic:"normal",people:"normal",sensitivity:1,deadzone:.08,steerCurve:1.5,rumble:!0,bindings:{}},lastResult:null,ghosts:{}}}function wd(s,e){if(!e||typeof e!="object"||Array.isArray(e))return e===void 0?s:e;let t={...s};for(let n of Object.keys(e))t[n]=s&&typeof s[n]=="object"&&!Array.isArray(s[n])&&s[n]!==null?wd(s[n],e[n]):e[n];return t}function tg(s){let e=Cd(),t=s.event,n=(o,a)=>Object.prototype.hasOwnProperty.call(a,o);n(t.mode,Ed)||(t.mode=e.event.mode),el.some(o=>o.id===t.trackId)||(t.trackId=e.event.trackId),t.seed=_d(Ja(t.seed)),n(t.weather,yd)||(t.weather=e.event.weather),t.time!=="auto"&&!n(t.time,xd)&&(t.time=e.event.time),n(t.difficulty,Md)||(t.difficulty=e.event.difficulty),["pole","middle","back","random"].includes(t.startPos)||(t.startPos=e.event.startPos),["off","light","strong"].includes(t.catchup)||(t.catchup=e.event.catchup),t.aiPace=Math.min(10,Math.max(-10,Math.round(+t.aiPace)||0)),t.laps=Math.min(30,Math.max(1,Math.round(+t.laps)||e.event.laps)),t.opponents=Math.min(9,Math.max(1,Math.round(+t.opponents)||e.event.opponents)),Fn.some(o=>o.id===s.garage.carId)||(s.garage.carId=e.garage.carId);for(let o of Fn)(!s.setups[o.id]||typeof s.setups[o.id]!="object")&&(s.setups[o.id]=e.setups[o.id]),s.garage.colors[o.id]||(s.garage.colors[o.id]=e.garage.colors[o.id]);let i=s.settings;i.gfxRev>=2||(i.quality="auto",i.gfxRev=2),["auto","low","medium","high","ultra"].includes(i.quality)||(i.quality="auto"),["auto","integrated","dedicated"].includes(i.gpu)||(i.gpu="auto"),["low","normal","high"].includes(i.sceneryDensity)||(i.sceneryDensity="normal"),["near","normal","far"].includes(i.sceneryDistance)||(i.sceneryDistance="normal");for(let o of["traffic","people"])["off","few","normal","many"].includes(i[o])||(i[o]="normal");["simulation","sport","arcade"].includes(i.handling)||(i.handling="sport"),["simple","real"].includes(i.physics)||(i.physics="simple"),i.sharpness=Math.min(1,Math.max(0,Number.isFinite(+i.sharpness)?+i.sharpness:.5)),i.cockpitFov=Math.min(95,Math.max(55,+i.cockpitFov||75));let r=s.championship;return r&&(!Array.isArray(r.tracks)||!r.tracks.every(o=>el.some(a=>a.id===o))||typeof r.standings!="object")&&(s.championship=null),s}var tr=null;function Pn(){if(tr)return tr;let s=null;try{s=JSON.parse(localStorage.getItem(Sd)||"null")}catch{s=null}return tr=tg(wd(Cd(),s||{})),tr}function qi(s=tr){tr=s;try{localStorage.setItem(Sd,JSON.stringify(s))}catch{}}var ng=()=>md(Pn().garage.carId),nl=()=>{let s=Pn(),e=ng();return{...tl(e),...s.setups[e.id]||{}}};var il=1.45,gh=Math.tan(Math.PI/(2*il)),Ai=.11,ig=Math.tan(.12),sg=Math.tan(.095),bd=.74,ct=(s,e,t)=>s<e?e:s>t?t:s,Es=(s,e,t)=>s+(e-s)*t,rg=1.2;function og(s){return Math.sin(il*Math.atan(gh*s))}function ag(s,e){if(e<=s[0][0])return s[0][1]*Math.max(.3,e/s[0][0]);for(let t=1;t<s.length;t++)if(e<=s[t][0]){let n=s[t-1],i=s[t];return n[1]+(i[1]-n[1])*(e-n[0])/(i[0]-n[0])}return s[s.length-1][1]}function Id(s,e){if(s<e*.45)return ct(.55+s/(e*.45)*.35,.45,.9);let t=(s-e)/e;return t<0?1-t*t*.6:Math.exp(-t*t*.55)}function rl(s,e){let t={};t.car=s,t.massDry=s.mass,t.wb=s.wheelbase,t.fw=s.frontWeight,t.a=t.wb*(1-t.fw),t.b=t.wb*t.fw,t.trackF=s.trackF,t.trackR=s.trackR,t.R=s.wheelRadius,t.Iw=s.wheelInertia,t.yawRadius=s.yawRadius;let n=(e.rideF+e.rideR)/2e3;t.cgH=s.cgHeight+(n-s.aero.hOpt)*.9,t.rideF=e.rideF/1e3,t.rideR=e.rideR/1e3,t.springF=e.springF,t.springR=e.springR;let i=(e.arbF*9+e.springF*.5)*s.trackF**2,r=(e.arbR*7.5+e.springR*.5)*s.trackR**2;t.rsdF=ct(i/(i+r),.3,.75);let o=s.aero;t.aero=o,t.frontWing=e.frontWing,t.rearWing=e.rearWing,t.clF=o.clF0+o.kF*e.frontWing,t.clRwing=o.kR*e.rearWing,t.clR=o.clR0+t.clRwing,t.cdA=o.cd0+o.kdF*e.frontWing+o.kdR*e.rearWing,t.floor=o.floor,t.hOpt=o.hOpt,t.engine=s.engine,t.ev=s.engine.type==="ev",t.final=s.finalDrive*(1+(e.finalDrive||0)/100),t.gears=s.gears.slice(),t.shiftTime=s.shiftTime,t.eff=s.efficiency,t.drive=s.drivetrain,t.frontSplit=s.drivetrain==="AWD"?s.awdFront:s.drivetrain==="FWD"?1:0,t.diffPower=e.diffPower/100,t.diffCoast=e.diffCoast/100,t.preload=e.preload,t.powerW=s.powerKw*1e3,t.brakeTorque=s.brakeTorque*e.brakePressure/100,t.bias=e.brakeBias/100,t.compound=ph[e.compound]||ph.medium,t.gripScale=s.gripScale;let a=g=>ct(1-.011*(g-24.5)**2,.85,1);t.pressF=a(e.pressureF),t.pressR=a(e.pressureR),t.pressHeatF=1+(24.5-e.pressureF)*.03,t.pressHeatR=1+(24.5-e.pressureR)*.03;let l=g=>.965+.022*Math.min(Math.abs(g),3.5)-.045*Math.max(0,Math.abs(g)-3.5),c=g=>1.02-.012*Math.abs(g);t.camLatF=l(e.camberF),t.camLatR=l(e.camberR),t.camLongF=c(e.camberF),t.camLongR=c(e.camberR),t.camWearF=1+.07*(Math.abs(e.camberF)-2),t.camWearR=1+.07*(Math.abs(e.camberR)-2),t.camF=Math.abs(e.camberF),t.camR=Math.abs(e.camberR);let h=s.susp||{};t.mu=h.unsprung??42,t.kF=e.springF*1e3,t.kR=e.springR*1e3,t.karbF=e.arbF*9e3,t.karbR=e.arbR*7500,t.kt=32e4,t.ct=400,t.rcF=h.rcF??.05,t.rcR=h.rcR??.08,t.antiDive=h.antiDive??.25,t.antiSquat=h.antiSquat??.3,t.camberGain=h.camberGain??.55,t.bumpTravel=h.bumpTravel??.045,t.droop=h.droop??.07;let u=s.mass+(e.fuel||0)*bd-4*t.mu,f=u*t.fw/2,d=u*(1-t.fw)/2,p=(g,A)=>2*Math.sqrt(g*A);return t.cbF=p(t.kF,f)*.055*(e.bumpF??6),t.cbR=p(t.kR,d)*.055*(e.bumpR??6),t.crF=p(t.kF,f)*.09*(e.reboundF??7),t.crR=p(t.kR,d)*.09*(e.reboundR??7),t.fuel0=(e.fuel||0)*bd,t.steerLock=.42,t.rearGrip=s.rearGrip||(s.drivetrain==="AWD"&&s.frontWeight>.5?1.02:1.07),t}var lg=["FL","FR","RL","RR"],cg=[1,1,1,-1,-1,1,-1,-1,1,0,-1,0,.45,1,.45,-1,-.45,1,-.45,-1],_h=new Float64Array(4),hg=new Float64Array(4),Lo=new Float64Array(2);function Td(s,e,t,n,i){let r=s.preload+(t>=0?s.diffPower:s.diffCoast)*Math.abs(t),o=ct(160*(e[n].omega-e[i].omega),-r,r);_h[n]+=t/2-o/2,_h[i]+=t/2+o/2}function mh(s,e,t){let n=s.x[e+1]-s.x[e],i=s.z[e+1]-s.z[e],r=Math.hypot(n,i)||1;t>0?(Lo[0]=-i/r,Lo[1]=n/r):(Lo[0]=i/r,Lo[1]=-n/r)}var sl=class{constructor(e,t,n={}){this.car=e,this.setup=t,this.p=rl(e,t),this.opts={abs:!0,tc:!0,esc:!1,wet:0,ambient:22,damage:!0,tyreWear:!0,fuel:!0,...n};let i=this.p;this.x=0,this.z=0,this.y=0,this.yaw=0,this.vx=0,this.vz=0,this.r=0,this.u=0,this.v=0,this.speed=0,this.axF=0,this.ayL=0,this.gLong=0,this.gLat=0,this.controls={throttle:0,brake:0,steer:0,handbrake:0},this.steerAngle=0,this.gear=1,this.targetGear=1,this.shiftTimer=0,this.rpm=i.ev?0:i.engine.idle,this.limiter=0,this.engineTorque=0,this.power=0,this.powerBoost=1,this.fuel=(this.opts.fuel,i.fuel0),this.damage={front:0,rear:0,engine:0,susp:0},this.damagePull=0,this.tow=0,this.drsOpen=!1,this.drsAvailable=!1,this.downforceF=0,this.downforceR=0,this.drag=0,this.cdA=i.cdA,this.clA=0,this.rideHF=i.rideF,this.rideHR=i.rideR,this.bottoming=0,this.brakeTemp=[this.opts.ambient+200,this.opts.ambient+200],this.absActive=!1,this.tcActive=!1,this.escActive=!1,this.wheels=[0,1,2,3].map(r=>({name:lg[r],front:r<2,left:r%2===0,pF:r<2?i.a:-i.b,pL:(r%2===0?1:-1)*(r<2?i.trackF:i.trackR)/2,omega:0,angle:0,steer:0,fz:0,fx:0,fy:0,kappa:0,alpha:0,slip:0,slipPower:0,temp:82,core:82,wear:0,surface:Nt.ASPHALT,absScale:1,rot:0,lat:0,offTrack:!1,zRel:0,travel:0,camber:0,roadRate:0})),this.tcScale=1,this.q={i:-1,t:0,s:0,lat:0,y:0,grade:0},this.trackIdx=-1,this.susp={pitch:0,roll:0,heave:0,bump:0},this.vs={h:0,vh:0,th:0,vth:0,ph:0,vph:0,zw:[0,0,0,0],vzw:[0,0,0,0],road:[0,0,0,0],curve:[0,0,0,0],ft:[0,0,0,0],fs:[0,0,0,0],xs:[0,0,0,0],init:!1},this.plankDrag=0,this.events=[],this.lastImpact=0,this.time=0,this.ghost=!1,this.retired=!1,this.reverseHold=0}get mass(){return this.p.massDry+this.fuel}ratioOf(e){let t=this.p;return e===0?0:e<0?-(t.ev?1:3.1)*t.final:t.gears[e-1]*t.final}get gearRatio(){return this.ratioOf(this.gear)}place(e,t,n,i=0){this.x=e,this.z=t,this.yaw=n,this.y=i,this.vx=this.vz=this.r=0;for(let o of this.wheels)o.omega=0;this.trackIdx=-1;let r=this.vs;r.h=r.vh=r.th=r.vth=r.ph=r.vph=0;for(let o=0;o<4;o++)r.zw[o]=r.vzw[o]=0,r.road[o]=0;r.init=!1,this.aySm=this.axSm=0}shift(e){let t=this.p;if(t.ev){e<0&&this.speed<1?this.gear=this.gear===1?-1:this.gear:e>0&&this.gear===-1&&(this.gear=1);return}let n=this.shiftTimer>0?this.targetGear:this.gear,i=ct(n+e,-1,t.gears.length);if(i!==n&&!(i===-1&&this.u>1)){if(e<0&&i>0){let r=t.gears[i-1]*t.final;if(Math.abs(this.avgDrivenOmega())*r*60/(2*Math.PI)>t.engine.limiter*1.02){this.events.push({type:"shiftDenied"});return}}this.targetGear=i,this.shiftTimer=i===0||n===0?.02:t.shiftTime,this.events.push({type:"shift",dir:e})}}avgDrivenOmega(){let e=this.wheels,t=this.p.frontSplit,n=(e[0].omega+e[1].omega)/2,i=(e[2].omega+e[3].omega)/2;return t>=1?n:t<=0?i:n*t+i*(1-t)}autoGearbox(e){let t=this.p,n=this.controls;if(t.ev||this.shiftTimer>0)return;let i=t.engine.redline;if(this.gear>0){let r=this.p.frontSplit>0?.25:.12,o=this.wheels.some((a,l)=>(t.frontSplit>0||l>1)&&a.kappa>r*2.4);if(this.rpm>i*.975&&this.gear<t.gears.length&&!o)this.shift(1);else if(this.gear>1){let a=Math.abs(this.u)/t.R*t.gears[this.gear-1]*t.final*60/(2*Math.PI),l=Math.max(this.rpm,a)*t.gears[this.gear-2]/t.gears[this.gear-1];(l<i*.82&&Math.max(this.rpm,a)<i*.5||n.brake>.2&&l<i*.9)&&this.shift(-1)}}this.gear===0&&this.shift(1)}step(e,t){let n=this.p,i=this.controls,r=this.opts;this.time+=e;let o=t.project(this.x,this.z,this.trackIdx,this.q);this.trackIdx=o.i;let a=this.mass,l=a*n.yawRadius*n.yawRadius,c=Math.sin(this.yaw),h=Math.cos(this.yaw),u=c,f=h,d=h,p=-c,g=this.vx*u+this.vz*f,A=this.vx*d+this.vz*p,m=Math.hypot(this.vx,this.vz);this.u=g,this.v=A,this.speed=m;let y=ct(i.steer,-1,1)*n.steerLock+this.damage.susp*.005*this.damagePull,M=3.2*e;this.steerAngle+=ct(y-this.steerAngle,-M,M);let x=this.steerAngle,S=.1*Math.abs(x);this.wheels[0].steer=x>0?x+S:x+S*.6,this.wheels[1].steer=x<0?x-S:x-S*.6,this.wheels[2].steer=0,this.wheels[3].steer=0;let E=.5*er*m*m,_=n.aero,v=this.rideHF,L=this.rideHR,B=Id(v,n.hOpt),F=Id(L,n.hOpt),z=.42+ct((L-v)*3.5,-.08,.1),I=this.drsOpen?1:0,P=n.clF+n.floor*z*B,D=n.clR-I*(n.clRwing*.8)+n.floor*(1-z)*F,U=n.cdA-I*(_.kdR*n.rearWing*.75+_.drsDrag);P*=1-.45*this.damage.front,D*=1-.3*this.damage.rear,U*=1+.12*(this.damage.front+this.damage.rear);let H=this.tow;U*=1-.3*H,P*=1-.28*H,D*=1-.12*H,m>1&&(U*=1+1.4*(A/m)**2),U*=1+this.bottoming*.05,this.cdA=U,this.clA=P+D,this.downforceF=Es(this.downforceF,E*P,.5),this.downforceR=Es(this.downforceR,E*D,.5),this.drag=E*U;let k=this.wheels,K=this.vs,V=t.nx[o.i],ce=t.nz[o.i],ye=t.tx[o.i],Y=t.tz[o.i],J=t.vcurvAt(o.s),ee=0;for(let R=0;R<4;R++){let O=k[R],$=u*O.pF+d*O.pL,_e=f*O.pF+p*O.pL,he=o.lat+$*V+_e*ce,Ce=$*ye+_e*Y;O.lat=he,O.surface=t.surfaceAt(o.i,he,this.x+$,this.z+_e),O.offTrack=Math.abs(he)>t.halfW+.1;let Ue=.5*J*Ce*Ce,je=Ue+t.surfaceHeight(O.surface,o.s+Ce,he,this.x+$,this.z+_e);O.roadRate=K.init?ct((je-K.road[R])/e,-2.5,2.5):0,K.road[R]=je,K.curve[R]=Ue,O.surface!==Nt.ASPHALT&&(ee+=Math.abs(O.roadRate))}K.init=!0,this.susp.bump=Math.min(1.5,ee*.25);let xe=this.vx*ye+this.vz*Y;this.suspend(e,a,xe*xe*J);let de=a*rn/4;this.shiftTimer>0&&(this.shiftTimer-=e,this.shiftTimer<=0&&(this.gear=this.targetGear,this.shiftTimer=0));let ue=this.gearRatio,Ge=this.avgDrivenOmega(),q=ct(i.throttle,0,1);(this.retired||r.fuel&&n.fuel0>0&&this.fuel<=0)&&(q=0);let re=0,me=-1,X=1,oe=0;if(this.escActive=!1,r.esc&&g>6&&!this.arcadeDrift){let R=n.compound.mu*n.gripScale*rn*(1+this.clA*.5*er*g*g/(a*rn)),O=R/g;X=1-.45*ct((Math.abs(g*this.r)/R-.25)/.6,0,1);let $=ct(g*this.steerAngle/n.wb,-O*1.1,O*1.1),_e=this.r-$,he=Math.atan2(A,Math.abs(g)),Ce=(he-(this._betaPrev??he))/e;this._betaPrev=he,this._betaRate=(this._betaRate??0)+(Ce-(this._betaRate??0))*ct(e/.05,0,1);let Ue=(this.wheels[0].slip+this.wheels[1].slip)/2,je=(this.wheels[2].slip+this.wheels[3].slip)/2,Ee=je>1.02&&je>Ue+.06,Qe=Math.sign(this._betaRate)===Math.sign(he)&&Math.abs(this._betaRate)>.06,tt=Math.abs(he)>.07||Math.abs(this.r)>O*1.25||Ee&&Qe&&Math.abs(he)>.03;if(r.escDrift){this._hbRecent=i.handbrake>.3?.8:Math.max(0,(this._hbRecent||0)-e),this._hbRecent>0&&g>8&&(this._drift=!0),this._drift&&(Math.abs(he)<.05?this._driftEnd=(this._driftEnd||0)+e:this._driftEnd=0,(this._driftEnd>.35||g<5||!i.counter&&i.throttle<.2&&this._hbRecent<=0&&Math.abs(he)>.35)&&(this._drift=!1));let De=this._drift;this._drift&&Math.abs(he)>.4&&(Qe||Math.abs(he)>.6)&&(oe=-Math.sign(this.r)*l*8*ct((Math.abs(he)-.4)/.25,0,1),this.escActive=!0),De||this._hbRecent>0?tt=Math.abs(he)>n.steerLock*.9||Math.abs(he)>n.steerLock*.62&&Qe:tt=Math.abs(he)>.07||Math.abs(this.r)>O*1.35&&Qe&&Math.abs(he)>.03||Ee&&Qe&&Math.abs(he)>.035}if(tt&&Math.abs(_e)>.04&&Math.sign(_e)===Math.sign(this.r)){let De=ct((Math.abs(_e)-.04)*3+Math.max(0,Math.abs(he)-.04)*4+(Ee?(je-1)*1.2:0),0,1);me=_e>0?1:0,re=De*n.brakeTorque*(r.escDrift&&Math.abs(he)>n.steerLock*.62?.5:.35),X*=1-.85*De,q*=1-.7*De,this.escActive=De>.05}}let ne=0,ie=n.engine;if(n.ev){let R=Math.abs(Ge*ue);this.rpm=R*60/(2*Math.PI);let O=Math.min(ie.maxTorque,n.powerW/Math.max(R,1)),$=q*O*(1-this.damage.engine*.4)*this.powerBoost;q<.05&&this.u>3&&this.gear>0&&($=-Math.min(ie.maxTorque*.22,n.powerW*.18/Math.max(R,1))),this.rpm>ie.limiter&&($=Math.min($,0)),this.engineTorque=$,ne=$*ue*n.eff,this.power=Math.max(0,$*R)}else{let R=Math.abs(Ge*ue)*60/(2*Math.PI),O,$=!1;if(this.gear===0||this.shiftTimer>0){let he=ie.idle+q*(ie.redline-ie.idle),Ce=this.ratioOf(this.targetGear),Ue=this.shiftTimer>0&&Ce>0?Math.abs(Ge*Ce)*60/(2*Math.PI):he;O=Es(this.rpm,Ue,ct(e*(this.shiftTimer>0?28:6),0,1))}else{let he=ie.idle+2600+q*1500;R<ie.idle*1.15+q*2600?($=!0,O=Math.max(R,Es(this.rpm,ie.idle+q*(he-ie.idle),ct(e*8,0,1)))):O=R}O>=ie.limiter&&(this.limiter=.07),this.limiter>0&&(this.limiter-=e),this.rpm=ct(O,ie.idle*.8,ie.limiter+150);let _e=ag(ie.torque,this.rpm)*q*(1-this.damage.engine*.45)*this.powerBoost;_e-=(1-q)*ie.brake*(this.rpm/ie.redline),this.limiter>0&&(_e=-ie.brake*.6),(this.gear===0||this.shiftTimer>0)&&(_e=0),$&&q<.05&&(_e=Math.max(_e,0)+(this.gear>0?18:0)),this.engineTorque=_e,ne=_e*ue*n.eff,this.power=Math.max(0,_e*this.rpm*2*Math.PI/60),r.fuel&&n.fuel0>0&&(this.fuel=Math.max(0,this.fuel-ie.fuelRate*(.08+q*this.rpm/ie.redline)*e))}if(this.tcActive=!1,r.tc&&ne>0){let R=0;for(let he=0;he<4;he++)(n.frontSplit>0||he>1)&&(R=Math.max(R,k[he].kappa));let O=0;for(let he=0;he<4;he++)(n.frontSplit>0||he>1)&&k[he].kappa>.03&&(O=Math.max(O,k[he].slip));let $=r.escDrift&&this._drift,_e=$?Ai*(i.counter?2.2:1.5):Ai*1.15;R>_e||!$&&O>1.12?(this.tcScale=Math.max(.15,this.tcScale-e*9),this.tcActive=!0):this.tcScale=Math.min(1,this.tcScale+e*3),ne*=this.tcScale}else this.tcScale=1;if(i.handbrake>.3&&(ne*=1-ct(i.handbrake,0,1)*(1-n.frontSplit)),ne<0&&(r.tc||r.esc)){let R=0;for(let O=0;O<4;O++)(n.frontSplit>0||O>1)&&(R=Math.min(R,k[O].kappa));R<-Ai*.8&&(ne*=ct(1-(-R-Ai*.8)/(Ai*.6),0,1))}let pe=_h;pe[0]=pe[1]=pe[2]=pe[3]=0;let Re=n.frontSplit;Re>0&&Td(n,k,ne*Re,0,1),Re<1&&Td(n,k,ne*(1-Re),2,3);let Ne=this.gear!==0&&this.shiftTimer<=0?(ie.inertia||.1)*ue*ue:0,Je=ct(i.brake,0,1),Ve=this.brakeTemp,ot=Ve[0]>780?Math.max(.6,1-(Ve[0]-780)*.0011):Ve[0]<120?.92:1,T=Ve[1]>780?Math.max(.6,1-(Ve[1]-780)*.0011):Ve[1]<120?.92:1,be=hg;be[0]=be[1]=Je*n.brakeTorque*n.bias/2*ot,be[2]=be[3]=Je*n.brakeTorque*(1-n.bias)/2*T*X;let Pe=ct(i.handbrake,0,1)*4200;me>=0&&(be[me]+=re);let Ie=n.compound,fe=r.wet,Xe=Es(Ie.mu,Ie.wetMu,fe)*n.gripScale,Ae=0,Se=0,b=0,C=0;this.absActive=!1;for(let R=0;R<4;R++){let O=k[R],$=Math.cos(O.steer),_e=Math.sin(O.steer),he=g-this.r*O.pL,Ce=A+this.r*O.pF,Ue=he*$+Ce*_e,je=-he*_e+Ce*$,Ee=Math.max(Math.abs(Ue),3),Qe=(O.omega*n.R-Ue)/Ee,tt=je/Math.max(Math.abs(Ue),.8),De=Ah[hh[O.surface]],xt=Math.abs(O.temp-Ie.tOpt),Ot=xt<=Ie.window?1:Math.max(.74,1-(xt-Ie.window)*.0055);O.temp<45&&(Ot*=.94);let ni=1-.32*Math.pow(O.wear,1.6),za=ct(1-.11*(O.fz/de-1),.72,1.12),Mo=O.front?n.pressF:n.pressR*n.rearGrip,So=Xe*De.mu*Ot*ni*za*Mo*(O.surface===Nt.KERB?Es(1,.8,fe):1)*(1-fe*.04),Va=O.front?n.camLongF:n.camLongR,Co=Qe/Ai,Vn=tt/(O.front?ig:sg),Zs=(O.left?-1:1)*(O.front?n.camF:n.camR)-K.ph*57.2958*(1-n.camberGain);O.camber=Zs;let $s=Zs*ct(-Vn*3,-1,1),Wa=$s>=0?Math.max(.9,1.04-.0028*($s-3.2)**2):Math.max(.9,1.0113+.006*$s),Wn=Math.hypot(Co,Vn),ii=0,Kn=0;if(Wn>1e-6&&O.fz>0){let We=So*O.fz*og(Wn);ii=We*(Co/Wn)*Va,Kn=-We*(Vn/Wn)*Wa}let Wi=a/4*Math.abs(je)/e*.9;Math.abs(Kn)>Wi&&(Kn=Math.sign(Kn)*Wi);let wo=0;Math.abs(Ue)>.05&&(wo=Math.sign(Ue)*Math.min((De.crr+De.drag*Math.abs(Ue))*Math.max(O.fz,de*.6),a/4*Math.abs(Ue)/e*.5)),O.kappa=Qe,O.alpha=Math.atan(tt),O.fx=ii,O.fy=Kn,O.slip=Wn;let js=Math.abs(Qe)>1e-4?Math.abs(ii/Qe):So*O.fz*il*gh/Ai;js=Math.min(js,So*O.fz*il*gh/Ai);let Ka=js*n.R/Ee,lh=R<2&&Re>0||R>=2&&Re<1,bo=n.Iw+(lh?Ne*(R<2?Re:1-Re)/2:0),qa=1+e*Ka*n.R/bo;O.omega+=e*(pe[R]-ii*n.R)/bo/qa;let gs=be[R],w=R>1?Pe:0;r.abs&&gs>0&&m>3?(Qe<-Ai*1.05||Wn>1.08&&Qe<-.025?(O.absScale=Math.max(O.fz<de*.25?0:.15,O.absScale-e*16),this.absActive=!0):O.absScale=Math.min(1,O.absScale+e*7),gs*=O.absScale):O.absScale=1,gs+=w;let G=gs*e/(bo*qa);Math.abs(O.omega)<=G?O.omega=0:O.omega-=Math.sign(O.omega)*G,O.rot+=O.omega*e;let te=(ii-wo)*$-Kn*_e,Z=(ii-wo)*_e+Kn*$;Ae+=te,Se+=Z,b+=O.pF*Z-O.pL*te;let j=Math.hypot(O.omega*n.R-Ue,je),Le=Math.abs(ii)*Math.abs(O.omega*n.R-Ue)+Math.abs(Kn)*Math.abs(je);O.slipPower=Le,O.slipV=j,C+=Le;let He=Ie.heat*(O.front?n.pressHeatF:n.pressHeatR),Fe=Le*1e-4*He+O.fz*Math.abs(Ue)*23e-7*He,Oe=(O.temp-r.ambient)*(.006+34e-5*m)*(1+fe*1.8);O.temp+=(Fe-Oe)*e,O.temp+=(Ve[R<2?0:1]-O.temp)*.0018*e,r.tyreWear&&(O.wear=Math.min(1,O.wear+Le*1e-7*Ie.wear*(O.front?n.camWearF:n.camWearR)*(O.surface===Nt.GRAVEL?3:1)*e))}this.slipEnergy=C;for(let R=0;R<2;R++){let O=R*2,$=(be[O]*k[O].absScale*Math.abs(k[O].omega)+be[O+1]*k[O+1].absScale*Math.abs(k[O+1].omega))/2;Ve[R]+=($*46e-5*(R===0?1:1.25)-(Ve[R]-r.ambient)*(.01+.0012*m))*e}let W=Ae*u+Se*d,ge=Ae*f+Se*p;if(m>.01){let R=this.drag+this.plankDrag;W-=R*this.vx/m,ge-=R*this.vz/m}W-=a*rn*o.grade*t.tx[o.i],ge-=a*rn*o.grade*t.tz[o.i];let se=W/a,Me=ge/a;this.vx+=se*e,this.vz+=Me*e,this.r+=(b+oe)/l*e,m<.4&&Je>.2&&q<.05&&(this.vx*=.8,this.vz*=.8,this.r*=.8),r.arcade&&this.arcade(e,a),this.x+=this.vx*e,this.z+=this.vz*e,this.yaw+=this.r*e,this.y=Math.max(Es(this.y,o.y,ct(e*20,0,1)),o.y-.06);let Te=se*u+Me*f,ae=se*d+Me*p,le=ct(e/.015,0,1);this.axF+=(ct(Te,-60,60)-this.axF)*le,this.ayL+=(ct(ae,-60,60)-this.ayL)*le,this.gLong=this.axF/rn,this.gLat=this.ayL/rn;let we=this.susp;we.pitch=-K.th,we.roll=-K.ph,we.heave=K.h;for(let R=0;R<4;R++)k[R].zRel=K.zw[R],k[R].travel=K.xs[R];this.collideBarriers(t,o)}arcadeGrip(e){let t=this.p,n=this.wheels,i=0;for(let o=0;o<4;o++)i+=Ah[hh[n[o].surface]].mu;i=Math.min(1,i/4);let r=1+.5*er*(t.clF+t.clR+t.floor*.6)*e*e/(this.mass*rn);return(this.opts.street?1.12:1.06)*(1+.45*ct(1-(e-12)/22,0,1))*rg*t.compound.mu*t.gripScale*rn*r*i*(1-this.opts.wet*.25)}arcade(e,t){let n=this.p,i=this.controls,r=Math.sin(this.yaw),o=Math.cos(this.yaw),a=this.vx*r+this.vz*o,l=this.vx*o-this.vz*r,c=Math.hypot(a,l);if(c<5&&i.throttle>.3&&this.gear!==0){let y=3.4*(1-c/5)*i.throttle*(this.gear<0?-1:1)*e;this.vx+=r*y,this.vz+=o*y}if(a>1.5&&a<28&&i.throttle>.3&&this.gear>0){let y=6*(1-a/28)*Math.min(1,Math.abs(i.steerInput??i.steer)*1.4)*i.throttle*e;this.vx+=r*y,this.vz+=o*y}if(c<1.5){this.arcadeDrift=0,this.lean=this.r;return}let h=this.arcadeGrip(c),u=ct(i.steerInput??i.steer,-1,1);if(!this.arcadeDrift&&i.handbrake>.5&&a>12&&(Math.abs(u)>.15||Math.abs(this.r)>.15)&&(this.arcadeDrift=Math.sign(u||this.r),this.arcadeHold=0),this.arcadeDrift&&i.handbrake>.5&&Math.abs(u)>.3&&(this.arcadeDrift=Math.sign(u)),this.arcadeDrift){let y=this.arcadeDrift,M=ct(u*y*1.25,-1,1);this.arcadeHold=M<-.45&&i.handbrake<.5?this.arcadeHold+e:0,this.arcadeLift=i.throttle<.15&&i.handbrake<.5?(this.arcadeLift||0)+e:0,(this.arcadeHold>.6||this.arcadeLift>1||a<8||i.brake>.6)&&(this.arcadeDrift=0,this.arcadeExit=.45)}if(this.arcadeDrift){let y=this.arcadeDrift,M=ct(u*y*1.25,-1,1),x=y*h/c*(.6+(M>0?.4:.45)*M),S=Math.atan2(this.vx,this.vz)+x*e,E=1.2+2.5*(1-i.throttle)+6*i.handbrake+10*i.brake,_=Math.max(0,c+(i.throttle*1.5-E)*e);this.vx=Math.sin(S)*_,this.vz=Math.cos(S)*_;let v=.32+.14*M,L=S+y*v-this.yaw;L=Math.atan2(Math.sin(L),Math.cos(L)),this.r+=(x+L*5-this.r)*Math.min(1,e*12);return}let f=a*Math.tan(this.steerAngle)/n.wb,d=h/Math.max(c,3),p=ct(f,-d,d);if(this.arcadeExit>0){this.arcadeExit-=e;let y=Math.atan2(this.vx,this.vz)-this.yaw;y=Math.atan2(Math.sin(y),Math.cos(y));let M=ct(this.arcadeExit/.45,0,1);p=p*(1-M)+ct(y*6,-d*1.5,d*1.5)*M}let g=this.opts.street;if(g){let y=this.r-(this.lean??this.r),M=this.r-y*(Math.abs(y)>.5?Math.exp(-e*60):1),x=Math.abs(p)>Math.abs(M)?10.5-Math.min(2.5,c*.05):10;this.lean=M+(p-M)*Math.min(1,e*x),this.r+=(this.lean-this.r)*Math.min(1,e*22)}else this.r+=(p-this.r)*Math.min(1,e*10);let A=l*Math.exp(-e*(Math.abs(a)>3?g?4.6:7:3)),m=Math.sign(a||1)*Math.sqrt(a*a+.9*(l*l-A*A));this.vx=m*r+A*o,this.vz=m*o-A*r}suspend(e,t,n){let i=this.p,r=this.vs,o=this.wheels,a=i.mu,l=t-4*a,c=rn+n,h=(t*i.cgH-4*a*i.R)/l,u=(i.trackF+i.trackR)/2,f=l*(.36*u)**2,d=l*(.5*i.wb)**2,p=this.axF,g=this.ayL;this.aySm=(this.aySm??0)+(g-(this.aySm??0))*ct(e/.03,0,1),this.axSm=(this.axSm??0)+(p-(this.axSm??0))*ct(e/.03,0,1);let A=p<0?i.antiDive:i.antiSquat,m=(i.rcF*i.b+i.rcR*i.a)/i.wb,y=l*g*(h-m),M=(1-A)*l*p*h,x=l*rn*i.fw/2,S=l*rn*(1-i.fw)/2,E=this.downforceF,_=this.downforceR,v=r.fs,L=r.xs,B=r.ft,F=this._tyreF||(this._tyreF=[0,0,0,0]);F[0]=F[1]=F[2]=F[3]=0;let Q=0,z=2,I=e/z;for(let ce=0;ce<z;ce++){for(let re=0;re<4;re++){let me=o[re],X=re<2,oe=r.h+r.th*me.pF+r.ph*me.pL,ne=r.vh+r.vth*me.pF+r.vph*me.pL,ie=r.zw[re]-oe,pe=r.vzw[re]-ne,Re=Math.max(0,(X?x:S)+(X?i.kF:i.kR)*ie),Ne=ie-i.bumpTravel;Ne>0&&(Re+=4e5*Ne+3e7*Ne*Ne),ie<-i.droop&&(Re+=3e5*(ie+i.droop));let Je=pe>0?X?i.cbF:i.cbR:X?i.crF:i.crR,Ve=Math.abs(pe);Re+=Math.sign(pe)*(Ve<.1?Je*Ve:Je*.1+Je*.45*(Ve-.1)),v[re]=Re,L[re]=ie}let ye=i.karbF*(L[0]-L[1]),Y=i.karbR*(L[2]-L[3]);v[0]+=ye,v[1]-=ye,v[2]+=Y,v[3]-=Y;let J=0,ee=0,xe=0;for(let re=0;re<4;re++){let me=o[re],X=((re<2?x:S)+a*rn)/i.kt,oe=r.road[re]-r.zw[re]+X,ne=0;oe>0&&(ne=Math.max(0,i.kt*oe+i.ct*(me.roadRate-r.vzw[re]))),B[re]=ne,F[re]+=ne/z,r.vzw[re]+=((ne-v[re])/a-c)*I,r.zw[re]+=r.vzw[re]*I,J+=v[re],ee+=v[re]*me.pF,xe+=v[re]*me.pL}let de=i.rideF+r.h+r.th*i.a-(r.curve[0]+r.curve[1])/2,ue=i.rideR+r.h-r.th*i.b-(r.curve[2]+r.curve[3])/2,Ge=0,q=0;de<.004&&(Ge=6e5*(.004-de)+Math.max(0,-(r.vh+r.vth*i.a))*4e3),ue<.004&&(q=6e5*(.004-ue)+Math.max(0,-(r.vh-r.vth*i.b))*4e3),J+=Ge+q,ee+=Ge*i.a-q*i.b,Q+=(Ge+q)/z,r.vh+=((J-E-_)/l-c)*I,r.vth+=(ee-E*i.a+_*i.b+M)/d*I,r.vph+=(xe+y)/f*I,r.h+=r.vh*I,r.th+=r.vth*I,r.ph+=r.vph*I}r.h=ct(r.h,-.2,1.2),r.th=ct(r.th,-.35,.35),r.ph=ct(r.ph,-.35,.35),this.plankDrag=Q*.35,this.rideHF=i.rideF+r.h+r.th*i.a-(r.curve[0]+r.curve[1])/2,this.rideHR=i.rideR+r.h-r.th*i.b-(r.curve[2]+r.curve[3])/2,this.bottoming=Math.max(0,.012-Math.min(this.rideHF,this.rideHR))/.012;let P=(A*l*h+4*a*i.R)*this.axSm/i.wb,D=(l*i.fw*i.rcF+2*a*i.R)*this.aySm/i.trackF,U=(l*(1-i.fw)*i.rcR+2*a*i.R)*this.aySm/i.trackR,H=-P/2-D,k=-P/2+D,K=P/2-U,V=P/2+U;o[0].fz=F[0]>0?Math.max(0,F[0]+H):0,o[1].fz=F[1]>0?Math.max(0,F[1]+k):0,o[2].fz=F[2]>0?Math.max(0,F[2]+K):0,o[3].fz=F[3]>0?Math.max(0,F[3]+V):0}collideBarriers(e,t){if(t.i<0||!e.barrierFace&&!e.contacts)return;let n=this.p,i=this.car,r=i.dims.length/2,o=i.dims.width/2,a=Math.sin(this.yaw),l=Math.cos(this.yaw),c=a,h=l,u=l,f=-a,d=this.x,p=this.z,g=e.N,A=this._contacts||(this._contacts=[]);A.length=0;let m=this._barPts||(this._barPts={x:new Float64Array(12),z:new Float64Array(12),i:new Int32Array(12)}),y=cg;if(e.contacts)e.contacts(this,A);else for(let P of[1,-1]){for(let H=0;H<12;H++){let k=(t.i-5+H+g)%g,K=e.barrierFace(k,P,this.inPit);m.x[H]=e.px[k]+e.nx[k]*K,m.z[H]=e.pz[k]+e.nz[k]*K,m.i[H]=k}let U=this._segOk||(this._segOk=new Uint8Array(12));for(let H=0;H<11;H++){let k=m.i[H];U[H]=(m.x[H+1]-m.x[H])*e.tx[k]+(m.z[H+1]-m.z[H])*e.tz[k]>.05?1:0}for(let H=0;H<y.length;H+=2){let k=y[H]*r,K=y[H+1]*o,V=d+c*k+u*K,ce=p+h*k+f*K,ye=1/0,Y=-1,J=0,ee=0,xe=0;for(let ne=0;ne<11;ne++){if(!U[ne])continue;let ie=m.x[ne],pe=m.z[ne],Re=m.x[ne+1]-ie,Ne=m.z[ne+1]-pe,Je=Re*Re+Ne*Ne||1e-9,Ve=((V-ie)*Re+(ce-pe)*Ne)/Je;Ve=Ve<0?0:Ve>1?1:Ve;let ot=ie+Re*Ve,T=pe+Ne*Ve,be=(V-ot)**2+(ce-T)**2;be<ye&&(ye=be,Y=ne,J=Ve,ee=ot,xe=T)}if(Y<0)continue;let de=0,ue=0,Ge=Lo;mh(m,Y,P),de=Ge[0],ue=Ge[1],J<=0&&Y>0&&U[Y-1]?(mh(m,Y-1,P),de+=Ge[0],ue+=Ge[1]):J>=1&&Y<10&&U[Y+1]&&(mh(m,Y+1,P),de+=Ge[0],ue+=Ge[1]);let q=Math.hypot(de,ue)||1;if(de/=q,ue/=q,(V-ee)*de+(ce-xe)*ue>=0)continue;let me=Math.sqrt(ye);if(me>2.5)continue;let X=de,oe=ue;me>1e-4&&(X=(ee-V)/me,oe=(xe-ce)/me),A.push({x:V,z:ce,nx:X,nz:oe,depth:me,i:m.i[Y],side:P})}for(let H=1;H<11;H++){if(!U[H-1]&&!U[H])continue;let k=m.x[H]-d,K=m.z[H]-p,V=k*c+K*h,ce=k*u+K*f;if(Math.abs(V)>=r||Math.abs(ce)>=o)continue;let ye=[r-V,r+V,o-ce,o+ce],Y=0;for(let ee=1;ee<4;ee++)ye[ee]<ye[Y]&&(Y=ee);let J=Y===0?[-c,-h]:Y===1?[c,h]:Y===2?[-u,-f]:[u,f];A.push({x:m.x[H],z:m.z[H],nx:J[0],nz:J[1],depth:ye[Y],i:m.i[H],side:P})}}if(!A.length)return;let M=0,x=0;for(let P=0;P<3;P++)for(let D of A){let U=D.depth-(M*D.nx+x*D.nz);U>0&&(M+=D.nx*U,x+=D.nz*U)}this.x+=M,this.z+=x;let S=this.mass,E=S*n.yawRadius*n.yawRadius,_=0,v=0,L=A[0],B=0,F=0;for(let P of A){P.rx=P.x-d,P.rz=P.z-p,P.tx=-P.nz,P.tz=P.nx;let D=P.rz*P.nx-P.rx*P.nz,U=P.rz*P.tx-P.rx*P.tz;P.kn=1/S+D*D/E,P.kt=1/S+U*U/E;let H=(this.vx+this.r*P.rz)*P.nx+(this.vz-this.r*P.rx)*P.nz,k=e.barrierKind(P.i,P.side),K=Math.max(0,-H);P.e=k==="tyres"?.06+.2*Math.exp(-K/4):k==="armco"?.12+.33*Math.exp(-K/6):.1+.3*Math.exp(-K/5),P.mu=k==="tyres"?.7:k==="armco"?.35:.5,P.target=K>.5?P.e*K:0,P.jn=0,P.jt=0,K>_&&(_=K,L=P)}for(let P=0;P<6;P++)for(let D of A){let U=(this.vx+this.r*D.rz)*D.nx+(this.vz-this.r*D.rx)*D.nz,H=(D.target-U)/D.kn,k=Math.max(0,D.jn+H);H=k-D.jn,D.jn=k,this.applyImpulse(D,D.nx*H,D.nz*H,S,E),B+=D.nx*H,F+=D.nz*H;let K=(this.vx+this.r*D.rz)*D.tx+(this.vz-this.r*D.rx)*D.tz,V=-K/D.kt,ce=ct(D.jt+V,-D.mu*D.jn,D.mu*D.jn);V=ce-D.jt,D.jt=ce,this.applyImpulse(D,D.tx*V,D.tz*V,S,E),B+=D.tx*V,F+=D.tz*V,P===0&&(v=Math.max(v,Math.abs(K)))}let Q=B*c+F*h,z=B*u+F*f,I=S-4*n.mu;if(this.vs.vph+=z*.06/(I*(.36*(n.trackF+n.trackR)/2)**2),this.vs.vth+=Q*.05/(I*(.5*n.wb)**2),_>1.5){let P=L.rx*u+L.rz*f;this.applyDamage(_,L.rx*c+L.rz*h>0,Math.sign(P)||1)}this.events.push({type:"wall",speed:_,scrape:v,kind:e.barrierKind(L.i,L.side),x:L.x,z:L.z})}applyImpulse(e,t,n,i,r){this.vx+=t/i,this.vz+=n/i,this.r+=(e.rz*t-e.rx*n)/r}applyDamage(e,t,n=0){if(!this.opts.damage)return;let i=Math.max(0,e-6),r=Math.min(.35,i*i*.0012);r<=0||(t?this.damage.front=Math.min(1,this.damage.front+r):this.damage.rear=Math.min(1,this.damage.rear+r),this.damage.susp=Math.min(1,this.damage.susp+r*.35),n&&(this.damagePull=n),e>20&&(this.damage.engine=Math.min(.6,this.damage.engine+r*.4)))}totalDamage(){let e=this.damage;return Math.min(1,(e.front+e.rear+e.engine+e.susp)/2.2)}recover(e,t,n=0){let i=e.pointAt(t,n);this.place(i.x,i.z,i.heading,i.y),this.steerAngle=0,this.axF=this.ayL=0,this.p.ev||(this.gear=1)}};var ug=typeof location<"u"&&/^https?:$/.test(location.protocol)&&!/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);function _n(s){return ug?s==="index"?"./":s:`${s}.html`}var ol=[{id:"home",href:_n("index"),label:"Drive"},{id:"events",href:_n("events"),label:"Race"},{id:"garage",href:_n("garage"),label:"Garage"},{id:"tuning",href:_n("tuning"),label:"Tuning"},{id:"tracks",href:_n("tracks"),label:"Circuits"},{id:"profile",href:_n("profile"),label:"Career"},{id:"settings",href:_n("settings"),label:"Settings"}],fg={results:"profile"},Vt=(s,e=document)=>e.querySelector(s),al=(s,e=document)=>Array.from(e.querySelectorAll(s));function mi(s){let e=document.createElement("template");return e.innerHTML=s.trim(),e.content.firstElementChild}var ir=s=>String(s).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function Bd(s){let e=Pn(),t=fg[s]||s;document.body.prepend(mi('<a class="skip" href="#app">Skip to content</a>'),mi(`<header class="nav">
      <a class="brand" href="${_n("index")}">Horizon Run</a>
      <nav class="nav-links" aria-label="Pages">${ol.map(n=>`<a href="${n.href}" ${n.id===t?'class="active" aria-current="page"':""}>${n.label}</a>`).join("")}</nav>
      <div class="nav-side"><a href="${_n("rules")}">Rulebook</a><a href="${_n("credits")}">Credits</a><span class="who">${ir(e.profile.name)} #${e.profile.number}</span><span><kbd>Q</kbd> <kbd>E</kbd> switch page</span></div>
    </header>`)),document.addEventListener("keydown",n=>{if(n.repeat||n.ctrlKey||n.altKey||n.metaKey||n.code!=="KeyQ"&&n.code!=="KeyE"||/^(INPUT|SELECT|TEXTAREA)$/.test(n.target.tagName)&&n.target.type!=="range"&&n.target.type!=="checkbox")return;let i=ol.findIndex(o=>o.id===t),r=ol.length;location.href=ol[i<0?0:(i+(n.code==="KeyE"?1:r-1))%r].href}),Vt(".nav-links .active")?.scrollIntoView({block:"nearest",inline:"center"})}var nr=null,Rd=0;function xh(s){nr||(nr=mi('<div class="toast" role="status"></div>'),document.body.append(nr)),nr.textContent=s,nr.classList.add("show"),clearTimeout(Rd),Rd=setTimeout(()=>nr.classList.remove("show"),1800)}function Dd(s,e,t){let n=mi(`<div class="seg">${s.map(i=>`<button type="button" data-v="${ir(i.value)}" aria-pressed="${String(i.value)===String(e)}" class="${String(i.value)===String(e)?"on":""}">${ir(i.label)}</button>`).join("")}</div>`);return n.addEventListener("click",i=>{let r=i.target.closest("button");if(!r)return;al("button",n).forEach(a=>{a.classList.toggle("on",a===r),a.setAttribute("aria-pressed",a===r)});let o=s.find(a=>String(a.value)===r.dataset.v);t(o?o.value:r.dataset.v)}),n}function Ld(s){return s.map(([e,t])=>`<div class="kv"><span>${e}</span><b>${t}</b></div>`).join("")}var wp=0,cu=1,bp=2;var Fs=1,Ip=2,Gr=3,Gn=0,tn=1,ln=2,Pi=0,Qr=1,hu=2,uu=3,fu=4,Tp=5;var Ps=100,Rp=101,Bp=102,Dp=103,Lp=104,Fp=200,Pp=201,Np=202,Up=203,du=204,pu=205,Op=206,kp=207,Gp=208,Qp=209,Hp=210,zp=211,Vp=212,Wp=213,Kp=214,Ul=0,Ol=1,kl=2,xr=3,Gl=4,Ql=5,Hl=6,zl=7,Au=0,qp=1,Xp=2,Qn=0,mu=1,gu=2,_u=3,xu=4,yu=5,Eu=6,vu=7,qh="attached",Yp="detached",Mu=300,os=301,Hr=302,fc=303,dc=304,oi=1e3,en=1001,yr=1002,St=1003,zr=1004;var Ns=1005;var wt=1006,Vr=1007;var zt=1008;var et=1009,Su=1010,Cu=1011,Ni=1012,pc=1013,Rn=1014,qt=1015,Rt=1016,Ac=1017,mc=1018,Us=1020,Wr=35902,Ui=35899,wu=1021,ci=1022,Bt=1023,Si=1026,Oi=1027,hi=1028,gc=1029,cn=1030,_c=1031;var xc=1033,as=33776,ki=33777,Ia=33778,Gi=33779,Kr=35840,yc=35841,ls=35842,Os=35843,qr=36196,ks=37492,Gs=37496,Xr=37488,Yr=37489,Qs=37490,Jr=37491,Qi=37808,Ec=37809,vc=37810,Mc=37811,cs=37812,Sc=37813,Cc=37814,wc=37815,bc=37816,Ic=37817,Tc=37818,Rc=37819,Bc=37820,Dc=37821,hs=36492,Lc=36494,Zr=36495,$r=36283,jr=36284,Hs=36285,eo=36286;var Is=2300,Ts=2301,Pl=2302,Xh=2303,Yh=2400,Jh=2401,Zh=2402,Jp=2500;var bu=0,Ta=1,to=2,Zp=3200;var Fc=0,$p=1,Mn="",mt="srgb",Wt="srgb-linear",Er="linear",Et="srgb";var Nl=7680;var jp=519,eA=512,tA=513,nA=514,Iu=515,iA=516,sA=517,Tu=518,Ru=519,Bu=35044;var Ra="300 es",Un=2e3,vr=2001;function dg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function pg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function rA(){let s=Mr("canvas");return s.style.display="block",s}var Fd={},Sr=null;function Xo(...s){let e="THREE."+s.shift();Sr?Sr("log",e,...s):console.log(e,...s)}function oA(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ye(...s){s=oA(s);let e="THREE."+s.shift();if(Sr)Sr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function nt(...s){s=oA(s);let e="THREE."+s.shift();if(Sr)Sr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function bs(...s){let e=s.join(" ");e in Fd||(Fd[e]=!0,Ye(...s))}function aA(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var lA={[Ul]:Ul,[kl]:Hl,[Gl]:Gl,[xr]:Ql,[Ol]:Ol,[Hl]:kl,[zl]:zl,[Ql]:xr},ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pd=1234567,Vo=Math.PI/180,Rs=180/Math.PI;function ei(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[s&255]+on[s>>8&255]+on[s>>16&255]+on[s>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ut(s,e,t){return Math.max(e,Math.min(t,s))}function Du(s,e){return(s%e+e)%e}function Ag(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function mg(s,e,t){return s!==e?(t-s)/(e-s):0}function Wo(s,e,t){return(1-t)*s+t*e}function gg(s,e,t,n){return Wo(s,e,1-Math.exp(-t*n))}function _g(s,e=1){return e-Math.abs(Du(s,e*2)-e)}function xg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function yg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Eg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function vg(s,e){return s+Math.random()*(e-s)}function Mg(s){return s*(.5-Math.random())}function Sg(s){s!==void 0&&(Pd=s);let e=Pd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cg(s){return s*Vo}function wg(s){return s*Rs}function bg(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Ig(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Lu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Tg(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*h,a*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Pc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fu(s,e){if(e.constructor===Float32Array)return s;let t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Pu(s,e){if(e.constructor===Float32Array)return s;let t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var zs={DEG2RAD:Vo,RAD2DEG:Rs,generateUUID:ei,clamp:ut,euclideanModulo:Du,mapLinear:Ag,inverseLerp:mg,lerp:Wo,damp:gg,pingpong:_g,smoothstep:xg,smootherstep:yg,randInt:Eg,randFloat:vg,randFloatSpread:Mg,seededRandom:Sg,degToRad:Cg,radToDeg:wg,isPowerOfTwo:bg,ceilPowerOfTwo:Ig,floorPowerOfTwo:Lu,setQuaternionFromProperEuler:Tg,normalize:Pu,denormalize:Fu},Qu=class Qu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qu.prototype.isVector2=!0;var ve=Qu,pn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],g=r[o+3];if(u!==g||l!==f||c!==d||h!==p){let A=l*f+c*d+h*p+u*g;A<0&&(f=-f,d=-d,p=-p,g=-g,A=-A);let m=1-a;if(A<.9995){let y=Math.acos(A),M=Math.sin(y);m=Math.sin(m*y)/M,a=Math.sin(a*y)/M,l=l*m+f*a,c=c*m+d*a,h=h*m+p*a,u=u*m+g*a}else{l=l*m+f*a,c=c*m+d*a,h=h*m+p*a,u=u*m+g*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hu=class Hu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yh.copy(this).projectOnVector(e),this.sub(yh)}reflect(e){return this.sub(yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hu.prototype.isVector3=!0;var N=Hu,yh=new N,Nd=new pn,zu=class zu{constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],g=i[0],A=i[3],m=i[6],y=i[1],M=i[4],x=i[7],S=i[2],E=i[5],_=i[8];return r[0]=o*g+a*y+l*S,r[3]=o*A+a*M+l*E,r[6]=o*m+a*x+l*_,r[1]=c*g+h*y+u*S,r[4]=c*A+h*M+u*E,r[7]=c*m+h*x+u*_,r[2]=f*g+d*y+p*S,r[5]=f*A+d*M+p*E,r[8]=f*m+d*x+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=u*g,e[1]=(i*c-h*n)*g,e[2]=(a*n-i*o)*g,e[3]=f*g,e[4]=(h*t-i*l)*g,e[5]=(i*r-a*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};zu.prototype.isMatrix3=!0;var st=zu,Eh=new st,Ud=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Od=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rg(){let s={enabled:!0,workingColorSpace:Wt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(i.r=Mi(i.r),i.g=Mi(i.g),i.b=Mi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(i.r=_r(i.r),i.g=_r(i.g),i.b=_r(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mn?Er:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Wt]:{primaries:e,whitePoint:n,transfer:Er,toXYZ:Ud,fromXYZ:Od,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Ud,fromXYZ:Od,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),s}var lt=Rg();function Mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _r(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var sr,Vl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sr===void 0&&(sr=Mr("canvas")),sr.width=e.width,sr.height=e.height;let i=sr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bg=0,Cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(vh(i[o].image)):r.push(vh(i[o]))}else r=vh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function vh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Vl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Dg=0,Mh=new N,Ht=class s extends ai{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=en,i=en,r=wt,o=zt,a=Bt,l=et,c=s.DEFAULT_ANISOTROPY,h=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=ei(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oi:e.x=e.x-Math.floor(e.x);break;case en:e.x=e.x<0?0:1;break;case yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oi:e.y=e.y-Math.floor(e.y);break;case en:e.y=e.y<0?0:1;break;case yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Mu;Ht.DEFAULT_ANISOTROPY=1;var Vu=class Vu{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],g=l[2],A=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(p-A)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(p+A)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,x=(d+1)/2,S=(m+1)/2,E=(h+f)/4,_=(u+g)/4,v=(p+A)/4;return M>x&&M>S?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=E/n,r=_/n):x>S?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=E/i,r=v/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=_/r,i=v/r),this.set(n,i,r,t),this}let y=Math.sqrt((A-p)*(A-p)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(A-p)/y,this.y=(u-g)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vu.prototype.isVector4=!0;var ht=Vu,Wl=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ht({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends Wl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yo=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=St,this.minFilter=St,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wr=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=St,this.minFilter=St,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var uc=class uc{constructor(e,t,n,i,r,o,a,l,c,h,u,f,d,p,g,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,d,p,g,A)}set(e,t,n,i,r,o,a,l,c,h,u,f,d,p,g,A){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=g,m[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/rr.setFromMatrixColumn(e,0).length(),r=1/rr.setFromMatrixColumn(e,1).length(),o=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,g=c*u;t[0]=f+g*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=g+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,g=c*u;t[0]=f-g*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,g=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+g,t[1]=l*u,t[5]=g*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=g-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-g*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+g,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lg,e,Fg)}lookAt(e,t,n){let i=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Xi.crossVectors(n,Sn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Xi.crossVectors(n,Sn)),Xi.normalize(),ll.crossVectors(Sn,Xi),i[0]=Xi.x,i[4]=ll.x,i[8]=Sn.x,i[1]=Xi.y,i[5]=ll.y,i[9]=Sn.y,i[2]=Xi.z,i[6]=ll.z,i[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],g=n[6],A=n[10],m=n[14],y=n[3],M=n[7],x=n[11],S=n[15],E=i[0],_=i[4],v=i[8],L=i[12],B=i[1],F=i[5],Q=i[9],z=i[13],I=i[2],P=i[6],D=i[10],U=i[14],H=i[3],k=i[7],K=i[11],V=i[15];return r[0]=o*E+a*B+l*I+c*H,r[4]=o*_+a*F+l*P+c*k,r[8]=o*v+a*Q+l*D+c*K,r[12]=o*L+a*z+l*U+c*V,r[1]=h*E+u*B+f*I+d*H,r[5]=h*_+u*F+f*P+d*k,r[9]=h*v+u*Q+f*D+d*K,r[13]=h*L+u*z+f*U+d*V,r[2]=p*E+g*B+A*I+m*H,r[6]=p*_+g*F+A*P+m*k,r[10]=p*v+g*Q+A*D+m*K,r[14]=p*L+g*z+A*U+m*V,r[3]=y*E+M*B+x*I+S*H,r[7]=y*_+M*F+x*P+S*k,r[11]=y*v+M*Q+x*D+S*K,r[15]=y*L+M*z+x*U+S*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],g=e[7],A=e[11],m=e[15],y=l*d-c*f,M=a*d-c*u,x=a*f-l*u,S=o*d-c*h,E=o*f-l*h,_=o*u-a*h;return t*(g*y-A*M+m*x)-n*(p*y-A*S+m*E)+i*(p*M-g*S+m*_)-r*(p*x-g*E+A*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],g=e[13],A=e[14],m=e[15],y=t*a-n*o,M=t*l-i*o,x=t*c-r*o,S=n*l-i*a,E=n*c-r*a,_=i*c-r*l,v=h*g-u*p,L=h*A-f*p,B=h*m-d*p,F=u*A-f*g,Q=u*m-d*g,z=f*m-d*A,I=y*z-M*Q+x*F+S*B-E*L+_*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/I;return e[0]=(a*z-l*Q+c*F)*P,e[1]=(i*Q-n*z-r*F)*P,e[2]=(g*_-A*E+m*S)*P,e[3]=(f*E-u*_-d*S)*P,e[4]=(l*B-o*z-c*L)*P,e[5]=(t*z-i*B+r*L)*P,e[6]=(A*x-p*_-m*M)*P,e[7]=(h*_-f*x+d*M)*P,e[8]=(o*Q-a*B+c*v)*P,e[9]=(n*B-t*Q-r*v)*P,e[10]=(p*E-g*x+m*y)*P,e[11]=(u*x-h*E-d*y)*P,e[12]=(a*L-o*F-l*v)*P,e[13]=(t*F-n*L+i*v)*P,e[14]=(g*M-p*S-A*y)*P,e[15]=(h*S-u*M+f*y)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,g=o*h,A=o*u,m=a*u,y=l*c,M=l*h,x=l*u,S=n.x,E=n.y,_=n.z;return i[0]=(1-(g+m))*S,i[1]=(d+x)*S,i[2]=(p-M)*S,i[3]=0,i[4]=(d-x)*E,i[5]=(1-(f+m))*E,i[6]=(A+y)*E,i[7]=0,i[8]=(p+M)*_,i[9]=(A-y)*_,i[10]=(1-(f+g))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=rr.set(i[0],i[1],i[2]).length(),a=rr.set(i[4],i[5],i[6]).length(),l=rr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Xn.copy(this);let c=1/o,h=1/a,u=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,t.setFromRotationMatrix(Xn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Un,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===Un)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===vr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Un,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===Un)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===vr)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};uc.prototype.isMatrix4=!0;var ze=uc,rr=new N,Xn=new ze,Lg=new N(0,0,0),Fg=new N(1,1,1),Xi=new N,ll=new N,Sn=new N,kd=new ze,Gd=new pn,On=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gd.setFromEuler(this),this.setFromQuaternion(Gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Jo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pg=0,Qd=new N,or=new pn,gi=new ze,cl=new N,Fo=new N,Ng=new N,Ug=new pn,Hd=new N(1,0,0),zd=new N(0,1,0),Vd=new N(0,0,1),Wd={type:"added"},Og={type:"removed"},ar={type:"childadded",child:null},Sh={type:"childremoved",child:null},vt=class s extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new On,n=new pn,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ze},normalMatrix:{value:new st}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(Hd,e)}rotateY(e){return this.rotateOnAxis(zd,e)}rotateZ(e){return this.rotateOnAxis(Vd,e)}translateOnAxis(e,t){return Qd.copy(e).applyQuaternion(this.quaternion),this.position.add(Qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hd,e)}translateY(e){return this.translateOnAxis(zd,e)}translateZ(e){return this.translateOnAxis(Vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cl.copy(e):cl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Fo,cl,this.up):gi.lookAt(cl,Fo,this.up),this.quaternion.setFromRotationMatrix(gi),i&&(gi.extractRotation(i.matrixWorld),or.setFromRotationMatrix(gi),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wd),ar.child=e,this.dispatchEvent(ar),ar.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Og),Sh.child=e,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wd),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,e,Ng),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,Ug,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vt.DEFAULT_UP=new N(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $e=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},kg={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let A=t.getJointPose(g,n),m=this._getHandJoint(c,g);A!==null&&(m.matrix.fromArray(A.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=A.radius),m.visible=A!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kg)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cA={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},hl={h:0,s:0,l:0};function Ch(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=Du(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ch(o,r,e+1/3),this.g=Ch(o,r,e),this.b=Ch(o,r,e-1/3)}return lt.colorSpaceToWorking(this,i),this}setStyle(e,t=mt){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=cA[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return lt.workingToColorSpace(an.copy(this),e),Math.round(ut(an.r*255,0,255))*65536+Math.round(ut(an.g*255,0,255))*256+Math.round(ut(an.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(an.copy(this),t);let n=an.r,i=an.g,r=an.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=mt){lt.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,i=an.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(hl);let n=Wo(Yi.h,hl.h,t),i=Wo(Yi.s,hl.s,t),r=Wo(Yi.l,hl.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Be;Be.NAMES=cA;var Ir=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new N,_i=new N,wh=new N,xi=new N,lr=new N,cr=new N,Kd=new N,bh=new N,Ih=new N,Th=new N,Rh=new ht,Bh=new ht,Dh=new ht,es=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Yn.subVectors(e,t),i.cross(Yn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Yn.subVectors(i,t),_i.subVectors(n,t),wh.subVectors(e,t);let o=Yn.dot(Yn),a=Yn.dot(_i),l=Yn.dot(wh),c=_i.dot(_i),h=_i.dot(wh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(a,xi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Rh.setScalar(0),Bh.setScalar(0),Dh.setScalar(0),Rh.fromBufferAttribute(e,t),Bh.fromBufferAttribute(e,n),Dh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Rh,r.x),o.addScaledVector(Bh,r.y),o.addScaledVector(Dh,r.z),o}static isFrontFacing(e,t,n,i){return Yn.subVectors(n,t),_i.subVectors(e,t),Yn.cross(_i).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Yn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;lr.subVectors(i,n),cr.subVectors(r,n),bh.subVectors(e,n);let l=lr.dot(bh),c=cr.dot(bh);if(l<=0&&c<=0)return t.copy(n);Ih.subVectors(e,i);let h=lr.dot(Ih),u=cr.dot(Ih);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(lr,o);Th.subVectors(e,r);let d=lr.dot(Th),p=cr.dot(Th);if(p>=0&&d<=p)return t.copy(r);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(cr,a);let A=h*p-d*u;if(A<=0&&u-h>=0&&d-p>=0)return Kd.subVectors(r,i),a=(u-h)/(u-h+(d-p)),t.copy(i).addScaledVector(Kd,a);let m=1/(A+g+f);return o=g*m,a=f*m,t.copy(n).addScaledVector(lr,o).addScaledVector(cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ut=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ul.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ul.copy(n.boundingBox)),ul.applyMatrix4(e.matrixWorld),this.union(ul)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Po),fl.subVectors(this.max,Po),hr.subVectors(e.a,Po),ur.subVectors(e.b,Po),fr.subVectors(e.c,Po),Ji.subVectors(ur,hr),Zi.subVectors(fr,ur),vs.subVectors(hr,fr);let t=[0,-Ji.z,Ji.y,0,-Zi.z,Zi.y,0,-vs.z,vs.y,Ji.z,0,-Ji.x,Zi.z,0,-Zi.x,vs.z,0,-vs.x,-Ji.y,Ji.x,0,-Zi.y,Zi.x,0,-vs.y,vs.x,0];return!Lh(t,hr,ur,fr,fl)||(t=[1,0,0,0,1,0,0,0,1],!Lh(t,hr,ur,fr,fl))?!1:(dl.crossVectors(Ji,Zi),t=[dl.x,dl.y,dl.z],Lh(t,hr,ur,fr,fl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new N,new N,new N,new N,new N,new N,new N,new N],Jn=new N,ul=new Ut,hr=new N,ur=new N,fr=new N,Ji=new N,Zi=new N,vs=new N,Po=new N,fl=new N,dl=new N,Ms=new N;function Lh(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ms.fromArray(s,r);let a=i.x*Math.abs(Ms.x)+i.y*Math.abs(Ms.y)+i.z*Math.abs(Ms.z),l=e.dot(Ms),c=t.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qt=new N,pl=new ve,Gg=0,Mt=class extends ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bu,this.updateRanges=[],this.gpuType=qt,this.version=0,this._normalizationScale=e!==void 0?Pc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pl.fromBufferAttribute(this,t),pl.applyMatrix3(e),this.setXY(t,pl.x,pl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pu(e,this.array)}};var Zo=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $o=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qg=new Ut,No=new N,Fh=new N,xn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);let t=No.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(No,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(Fh)),this.expandByPoint(No.copy(e.center).sub(Fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hg=0,Nn=new ze,Ph=new vt,dr=new N,Cn=new Ut,Uo=new Ut,$t=new N,_t=class s extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dg(e)?$o:Zo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return Ph.lookAt(e),Ph.updateMatrix(),this.applyMatrix4(Ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ut);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(Cn.min,Uo.min),Cn.expandByPoint($t),$t.addVectors(Cn.max,Uo.max),Cn.expandByPoint($t)):(Cn.expandByPoint(Uo.min),Cn.expandByPoint(Uo.max))}Cn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$t.fromBufferAttribute(a,c),l&&(dr.fromBufferAttribute(e,c),$t.add(dr)),i=Math.max(i,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new N,l[L]=new N;let h=new N,u=new N,f=new N,d=new ve,p=new ve,g=new ve,A=new N,m=new N;function y(L,B,F){c[L]=c[B]=c[F]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,B),f.fromBufferAttribute(n,F),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,B),g.fromBufferAttribute(r,F),u.sub(h),f.sub(h),p.sub(d),g.sub(d);let Q=1/(p.x*g.y-g.x*p.y);isFinite(Q)&&(A.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(Q),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(Q),a[L].add(A),a[B].add(A),a[F].add(A),l[L].add(m),l[B].add(m),l[F].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,B=M.length;L<B;++L){let F=M[L],Q=F.start,z=F.count;for(let I=Q,P=Q+z;I<P;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let x=new N,S=new N,E=new N,_=new N;function v(L){E.fromBufferAttribute(i,L),_.copy(E);let B=a[L];x.copy(B),x.sub(E.multiplyScalar(E.dot(B))).normalize(),S.crossVectors(_,B);let Q=S.dot(l[L])<0?-1:1;o.setXYZW(L,x.x,x.y,x.z,Q)}for(let L=0,B=n.count;L<B;++L)c[L]&&v(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),g=e.getX(f+1),A=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,A),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,A),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(A,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let g=0,A=l.length;g<A;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Mt(f,h,u)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ts=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bu,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ei()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var dn=new N,ns=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Pc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pu(e,this.data.array)}},Nh=new N,zg=new N,Vg=new st,Zn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Nh.subVectors(n,t).cross(zg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Nh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vg.getNormalMatrix(e),i=this.coplanarPoint(Nh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wg=0,yn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=Qr,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=du,this.blendDst=pu,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nl,this.stencilZFail=Nl,this.stencilZPass=Nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ei=new N,Uh=new N,Al=new N,ml=new N,Bs=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Uh.copy(e).add(t).multiplyScalar(.5),Al.copy(t).sub(e).normalize(),ml.copy(this.origin).sub(Uh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Al),a=ml.dot(this.direction),l=-ml.dot(Al),c=ml.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Uh).addScaledVector(Al,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),i=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,g=t.y-o.y,A=t.z-o.z,m=n.x-o.x,y=n.y-o.y,M=n.z-o.z,x=Math.abs(l),S=Math.abs(c),E=Math.abs(h),_,v,L,B,F,Q,z,I,P,D,U,H;if(x>=S&&x>=E?(L=l,Q=u,P=p,H=m,l>=0?(_=c,v=h,B=f,F=d,z=g,I=A,D=y,U=M):(_=h,v=c,B=d,F=f,z=A,I=g,D=M,U=y)):S>=E?(L=c,Q=f,P=g,H=y,c>=0?(_=h,v=l,B=d,F=u,z=A,I=p,D=M,U=m):(_=l,v=h,B=u,F=d,z=p,I=A,D=m,U=M)):(L=h,Q=d,P=A,H=M,h>=0?(_=l,v=c,B=u,F=f,z=p,I=g,D=m,U=y):(_=c,v=l,B=f,F=u,z=g,I=p,D=y,U=m)),L===0)return null;let k=_/L,K=v/L,V=1/L,ce=B-k*Q,ye=F-K*Q,Y=z-k*P,J=I-K*P,ee=D-k*H,xe=U-K*H,de=ee*J-xe*Y,ue=ce*xe-ye*ee,Ge=Y*ye-J*ce;if(i){if(de<0||ue<0||Ge<0)return null}else if((de<0||ue<0||Ge<0)&&(de>0||ue>0||Ge>0))return null;let q=de+ue+Ge;if(q===0)return null;let re=V*(de*Q+ue*P+Ge*H);return(q>0?re<0:re>0)?null:this.at(re/q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xd=new ze,Ss=new Bs,gl=new xn,Yd=new N,_l=new N,xl=new N,yl=new N,Oh=new N,El=new N,Jd=new N,vl=new N,Ze=class extends vt{constructor(e=new _t,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){El.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Oh.fromBufferAttribute(u,e),o?El.addScaledVector(Oh,h):El.addScaledVector(Oh.sub(t),h))}t.add(El)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!(gl.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(gl,Yd)===null||Ss.origin.distanceToSquared(Yd)>(e.far-e.near)**2))&&(Xd.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(Xd),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let A=f[p],m=o[A.materialIndex],y=Math.max(A.start,d.start),M=Math.min(a.count,Math.min(A.start+A.count,d.start+d.count));for(let x=y,S=M;x<S;x+=3){let E=a.getX(x),_=a.getX(x+1),v=a.getX(x+2);i=Ml(this,m,e,n,c,h,u,E,_,v),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=A.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let A=p,m=g;A<m;A+=3){let y=a.getX(A),M=a.getX(A+1),x=a.getX(A+2);i=Ml(this,o,e,n,c,h,u,y,M,x),i&&(i.faceIndex=Math.floor(A/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let A=f[p],m=o[A.materialIndex],y=Math.max(A.start,d.start),M=Math.min(l.count,Math.min(A.start+A.count,d.start+d.count));for(let x=y,S=M;x<S;x+=3){let E=x,_=x+1,v=x+2;i=Ml(this,m,e,n,c,h,u,E,_,v),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=A.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let A=p,m=g;A<m;A+=3){let y=A,M=A+1,x=A+2;i=Ml(this,o,e,n,c,h,u,y,M,x),i&&(i.faceIndex=Math.floor(A/3),t.push(i))}}}};function Kg(s,e,t,n,i,r,o,a){let l;if(e.side===tn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Gn,a),l===null)return null;vl.copy(a),vl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(vl);return c<t.near||c>t.far?null:{distance:c,point:vl.clone(),object:s}}function Ml(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,_l),s.getVertexPosition(l,xl),s.getVertexPosition(c,yl);let h=Kg(s,e,t,n,_l,xl,yl,Jd);if(h){let u=new N;es.getBarycoord(Jd,_l,xl,yl,u),i&&(h.uv=es.getInterpolatedAttribute(i,a,l,c,u,new ve)),r&&(h.uv1=es.getInterpolatedAttribute(r,a,l,c,u,new ve)),o&&(h.normal=es.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};es.getNormal(_l,xl,yl,f.normal),h.face=f,h.barycoord=u}return h}var Oo=new ht,Zd=new ht,$d=new ht,qg=new ht,jd=new ze,Sl=new N,kh=new xn,ep=new ze,Gh=new Bs,jo=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qh,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ut),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sl),this.boundingBox.expandByPoint(Sl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sl),this.boundingSphere.expandByPoint(Sl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kh.copy(this.boundingSphere),kh.applyMatrix4(i),e.ray.intersectsSphere(kh)!==!1&&(ep.copy(i).invert(),Gh.copy(e.ray).applyMatrix4(ep),!(this.boundingBox!==null&&Gh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ye("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Zd.fromBufferAttribute(i.attributes.skinIndex,e),$d.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Oo.copy(t),t.set(0,0,0,0)):(Oo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Oo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=$d.getComponent(r);if(o!==0){let a=Zd.getComponent(r);jd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(qg.copy(Oo).applyMatrix4(jd),o)}}return t.isVector4&&(t.w=Oo.w),t.applyMatrix4(this.bindMatrixInverse)}},Tr=class extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},$n=class extends Ht{constructor(e=null,t=1,n=1,i,r,o,a,l,c=St,h=St,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tp=new ze,Xg=new ze,ea=class s{constructor(e=[],t=[]){this.uuid=ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ye("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Xg;tp.multiplyMatrices(a,t[r]),tp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new $n(t,e,e,Bt,qt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ye("Skeleton: No bone found with UUID:",r),o=new Tr),this.bones.push(o),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Ci=class extends Mt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pr=new ze,np=new ze,Cl=[],ip=new Ut,Yg=new ze,ko=new Ze,Go=new xn,ta=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Yg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ut),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),ip.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(ip)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),Go.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(Go)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ko.geometry=this.geometry,ko.material=this.material,ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Go.copy(this.boundingSphere),Go.applyMatrix4(n),e.ray.intersectsSphere(Go)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,pr),np.multiplyMatrices(n,pr),ko.matrixWorld=np,ko.raycast(e,Cl);for(let o=0,a=Cl.length;o<a;o++){let l=Cl[o];l.instanceId=r,l.object=this,t.push(l)}Cl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new $n(new Float32Array(i*this.count),i,this.count,hi,qt));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cs=new xn,Jg=new ve(.5,.5),wl=new N,is=class{constructor(e=new Zn,t=new Zn,n=new Zn,i=new Zn,r=new Zn,o=new Zn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],g=r[9],A=r[10],m=r[11],y=r[12],M=r[13],x=r[14],S=r[15];if(i[0].setComponents(c-o,d-h,m-p,S-y).normalize(),i[1].setComponents(c+o,d+h,m+p,S+y).normalize(),i[2].setComponents(c+a,d+u,m+g,S+M).normalize(),i[3].setComponents(c-a,d-u,m-g,S-M).normalize(),n)i[4].setComponents(l,f,A,x).normalize(),i[5].setComponents(c-l,d-f,m-A,S-x).normalize();else if(i[4].setComponents(c-l,d-f,m-A,S-x).normalize(),t===Un)i[5].setComponents(c+l,d+f,m+A,S+x).normalize();else if(t===vr)i[5].setComponents(l,f,A,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=Jg.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(wl.x=i.normal.x>0?e.max.x:e.min.x,wl.y=i.normal.y>0?e.max.y:e.min.y,wl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sp=new ze,Kl=class s{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];sp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new is),n[i].setFromProjectionMatrix(sp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new is),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Rr=class extends yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ql=new N,Xl=new N,rp=new ze,Qo=new Bs,bl=new xn,Qh=new N,op=new N,Ds=class extends vt{constructor(e=new _t,t=new Rr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ql.fromBufferAttribute(t,i-1),Xl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ql.distanceTo(Xl);e.setAttribute("lineDistance",new it(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(i),bl.radius+=r,e.ray.intersectsSphere(bl)===!1)return;rp.copy(i).invert(),Qo.copy(e.ray).applyMatrix4(rp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,A=p-1;g<A;g+=c){let m=h.getX(g),y=h.getX(g+1),M=Il(this,e,Qo,l,m,y,g);M&&t.push(M)}if(this.isLineLoop){let g=h.getX(p-1),A=h.getX(d),m=Il(this,e,Qo,l,g,A,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=d,A=p-1;g<A;g+=c){let m=Il(this,e,Qo,l,g,g+1,g);m&&t.push(m)}if(this.isLineLoop){let g=Il(this,e,Qo,l,p-1,d,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Il(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(ql.fromBufferAttribute(a,i),Xl.fromBufferAttribute(a,r),t.distanceSqToSegment(ql,Xl,Qh,op)>n)return;Qh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Qh);if(!(c<e.near||c>e.far))return{distance:c,point:op.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var ap=new N,lp=new N,na=class extends Ds{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ap.fromBufferAttribute(t,i),lp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ap.distanceTo(lp);e.setAttribute("lineDistance",new it(n,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ia=class extends Ds{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Br=class extends yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cp=new ze,$h=new Bs,Tl=new xn,Rl=new N,sa=class extends vt{constructor(e=new _t,t=new Br){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(i),Tl.radius+=r,e.ray.intersectsSphere(Tl)===!1)return;cp.copy(i).invert(),$h.copy(e.ray).applyMatrix4(cp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,g=d;p<g;p++){let A=c.getX(p);Rl.fromBufferAttribute(u,A),hp(Rl,A,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,g=d;p<g;p++)Rl.fromBufferAttribute(u,p),hp(Rl,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hp(s,e,t,n,i,r,o){let a=$h.distanceSqToPoint(s);if(a<t){let l=new N;$h.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ss=class extends Ht{constructor(e=[],t,n,i,r,o,a,l,c,h,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},ra=class extends ss{constructor(e,t,n,i,r,o){super(e,t,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=en,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Dr=class extends ss{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,os),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},oa=class extends Ht{constructor(e=[],t=os,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wi=class extends Ht{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class extends Ht{constructor(e,t,n=Rn,i,r,o,a=St,l=St,c,h=Si,u=1){if(h!==Si&&h!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},aa=class extends jn{constructor(e,t=Rn,n=os,i,r,o=St,a=St,l,c=Si){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},la=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wn=class s extends _t{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2));function p(g,A,m,y,M,x,S,E,_,v,L){let B=x/_,F=S/v,Q=x/2,z=S/2,I=E/2,P=_+1,D=v+1,U=0,H=0,k=new N;for(let K=0;K<D;K++){let V=K*F-z;for(let ce=0;ce<P;ce++){let ye=ce*B-Q;k[g]=ye*y,k[A]=V*M,k[m]=I,c.push(k.x,k.y,k.z),k[g]=0,k[A]=0,k[m]=E>0?1:-1,h.push(k.x,k.y,k.z),u.push(ce/_),u.push(1-K/v),U+=1}}for(let K=0;K<v;K++)for(let V=0;V<_;V++){let ce=f+V+P*K,ye=f+V+P*(K+1),Y=f+(V+1)+P*(K+1),J=f+(V+1)+P*K;l.push(ce,ye,J),l.push(ye,Y,J),H+=6}a.addGroup(d,H,L),d+=H,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var bi=class s extends _t{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new N,h=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ii=class s extends _t{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,g=[],A=n/2,m=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(d,2));function y(){let x=new N,S=new N,E=0,_=(t-e)/n;for(let v=0;v<=r;v++){let L=[],B=v/r,F=B*(t-e)+e;for(let Q=0;Q<=i;Q++){let z=Q/i,I=z*l+a,P=Math.sin(I),D=Math.cos(I);S.x=F*P,S.y=-B*n+A,S.z=F*D,u.push(S.x,S.y,S.z),x.set(P,_,D).normalize(),f.push(x.x,x.y,x.z),d.push(z,1-B),L.push(p++)}g.push(L)}for(let v=0;v<i;v++)for(let L=0;L<r;L++){let B=g[L][v],F=g[L+1][v],Q=g[L+1][v+1],z=g[L][v+1];(e>0||L!==0)&&(h.push(B,F,z),E+=3),(t>0||L!==r-1)&&(h.push(F,Q,z),E+=3)}c.addGroup(m,E,0),m+=E}function M(x){let S=p,E=new ve,_=new N,v=0,L=x===!0?e:t,B=x===!0?1:-1;for(let Q=1;Q<=i;Q++)u.push(0,A*B,0),f.push(0,B,0),d.push(.5,.5),p++;let F=p;for(let Q=0;Q<=i;Q++){let I=Q/i*l+a,P=Math.cos(I),D=Math.sin(I);_.x=L*D,_.y=A*B,_.z=L*P,u.push(_.x,_.y,_.z),f.push(0,B,0),E.x=P*.5+.5,E.y=D*.5*B+.5,d.push(E.x,E.y),p++}for(let Q=0;Q<i;Q++){let z=S+Q,I=F+Q;x===!0?h.push(I,I+1,z):h.push(I+1,I,z),v+=3}c.addGroup(m,v,x===!0?1:2),m+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ve:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,i=[],r=[],o=[],a=new N,l=new ze;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ut(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(ut(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends bn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yl=class extends Lr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nu(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var up=new N,fp=new N,Hh=new Nu,zh=new Nu,Vh=new Nu,Jl=class extends bn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(fp.subVectors(i[0],i[1]).add(i[0]),c=fp);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(up.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=up),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),A=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),A<1e-4&&(A=g),Hh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,g,A),zh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,g,A),Vh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,g,A)}else this.curveType==="catmullrom"&&(Hh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),zh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Vh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Hh.calc(l),zh.calc(l),Vh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function dp(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Zg(s,e){let t=1-s;return t*t*e}function $g(s,e){return 2*(1-s)*s*e}function jg(s,e){return s*s*e}function Ko(s,e,t,n){return Zg(s,e)+$g(s,t)+jg(s,n)}function e_(s,e){let t=1-s;return t*t*t*e}function t_(s,e){let t=1-s;return 3*t*t*s*e}function n_(s,e){return 3*(1-s)*s*s*e}function i_(s,e){return s*s*s*e}function qo(s,e,t,n,i){return e_(s,e)+t_(s,t)+n_(s,n)+i_(s,i)}var ca=class extends bn{constructor(e=new ve,t=new ve,n=new ve,i=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ve){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(e,i.x,r.x,o.x,a.x),qo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zl=class extends bn{constructor(e=new N,t=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(e,i.x,r.x,o.x,a.x),qo(e,i.y,r.y,o.y,a.y),qo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ha=class extends bn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends bn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends bn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ko(e,i.x,r.x,o.x),Ko(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jl=class extends bn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ko(e,i.x,r.x,o.x),Ko(e,i.y,r.y,o.y),Ko(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(dp(a,l.x,c.x,h.x,u.x),dp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ve().fromArray(i))}return this}},jh=Object.freeze({__proto__:null,ArcCurve:Yl,CatmullRomCurve3:Jl,CubicBezierCurve:ca,CubicBezierCurve3:Zl,EllipseCurve:Lr,LineCurve:ha,LineCurve3:$l,QuadraticBezierCurve:ua,QuadraticBezierCurve3:jl,SplineCurve:fa}),ec=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new jh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},da=class extends ec{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ha(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ua(this.currentPoint.clone(),new ve(e,t),new ve(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new ca(this.currentPoint.clone(),new ve(e,t),new ve(n,i),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new fa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Lr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fr=class extends da{constructor(e){super(e),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new da().fromJSON(i))}return this}};function s_(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=hA(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=c_(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let h=a,u=l;for(let f=t;f<i;f+=t){let d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return pa(r,o,t,a,l,c,0),o}function hA(s,e,t,n,i){let r;if(i===y_(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=pp(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=pp(o/n|0,s[o],s[o+1],r);return r&&Pr(r,r.next)&&(ma(r),r=r.next),r}function Ls(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Pr(t,t.next)||Lt(t.prev,t,t.next)===0)){if(ma(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function pa(s,e,t,n,i,r,o){if(!s)return;!o&&r&&p_(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?o_(s,n,i,r):r_(s)){e.push(l.i,s.i,c.i),ma(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=a_(Ls(s),e),pa(s,e,t,n,i,r,2)):o===2&&l_(s,e,t,n,i,r):pa(Ls(s),e,t,n,i,r,1);break}}}function r_(s){let e=s.prev,t=s,n=s.next;if(Lt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ho(i,a,r,l,o,c,p.x,p.y)&&Lt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function o_(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Lt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),g=Math.max(a,l,c),A=Math.max(h,u,f),m=eu(d,p,e,t,n),y=eu(g,A,e,t,n),M=s.prevZ,x=s.nextZ;for(;M&&M.z>=m&&x&&x.z<=y;){if(M.x>=d&&M.x<=g&&M.y>=p&&M.y<=A&&M!==i&&M!==o&&Ho(a,h,l,u,c,f,M.x,M.y)&&Lt(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=g&&x.y>=p&&x.y<=A&&x!==i&&x!==o&&Ho(a,h,l,u,c,f,x.x,x.y)&&Lt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=g&&M.y>=p&&M.y<=A&&M!==i&&M!==o&&Ho(a,h,l,u,c,f,M.x,M.y)&&Lt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=g&&x.y>=p&&x.y<=A&&x!==i&&x!==o&&Ho(a,h,l,u,c,f,x.x,x.y)&&Lt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function a_(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Pr(n,i)&&fA(n,t,t.next,i)&&Aa(n,i)&&Aa(i,n)&&(e.push(n.i,t.i,i.i),ma(t),ma(t.next),t=s=i),t=t.next}while(t!==s);return Ls(t)}function l_(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&g_(o,a)){let l=dA(o,a);o=Ls(o,o.next),l=Ls(l,l.next),pa(o,e,t,n,i,r,0),pa(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function c_(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=hA(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(m_(c))}i.sort(h_);for(let r=0;r<i.length;r++)t=u_(i[r],t);return t}function h_(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function u_(s,e){let t=f_(s,e);if(!t)return e;let n=dA(t,s);return Ls(n,n.next),Ls(t,t.next)}function f_(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Pr(s,t))return t;do{if(Pr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&uA(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Aa(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&d_(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function d_(s,e){return Lt(s.prev,s,e.prev)<0&&Lt(e.next,s,s.next)<0}function p_(s,e,t,n){let i=s;do i.z===0&&(i.z=eu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,A_(i)}function A_(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function eu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function m_(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function uA(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Ho(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&uA(s,e,t,n,i,r,o,a)}function g_(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!__(s,e)&&(Aa(s,e)&&Aa(e,s)&&x_(s,e)&&(Lt(s.prev,s,e.prev)||Lt(s,e.prev,e))||Pr(s,e)&&Lt(s.prev,s,s.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Pr(s,e){return s.x===e.x&&s.y===e.y}function fA(s,e,t,n){let i=Dl(Lt(s,e,t)),r=Dl(Lt(s,e,n)),o=Dl(Lt(t,n,s)),a=Dl(Lt(t,n,e));return!!(i!==r&&o!==a||i===0&&Bl(s,t,e)||r===0&&Bl(s,n,e)||o===0&&Bl(t,s,n)||a===0&&Bl(t,e,n))}function Bl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Dl(s){return s>0?1:s<0?-1:0}function __(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&fA(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Aa(s,e){return Lt(s.prev,s,s.next)<0?Lt(s,e,s.next)>=0&&Lt(s,s.prev,e)>=0:Lt(s,e,s.prev)<0||Lt(s,s.next,e)<0}function x_(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function dA(s,e){let t=tu(s.i,s.x,s.y),n=tu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function pp(s,e,t,n){let i=tu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ma(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function tu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function y_(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var nu=class{static triangulate(e,t,n=2){return s_(e,t,n)}},ws=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Ap(e),mp(n,e);let o=e.length;t.forEach(Ap);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,mp(n,t[l]);let a=nu.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ap(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function mp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ga=class s extends _t{constructor(e=new Fr([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new it(i,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,A=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:E_,M,x=!1,S,E,_,v;if(m){M=m.getSpacedPoints(h),x=!0,f=!1;let X=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,X),E=new N,_=new N,v=new N}f||(A=0,d=0,p=0,g=0);let L=a.extractPoints(c),B=L.shape,F=L.holes;if(!ws.isClockWise(B)){B=B.reverse();for(let X=0,oe=F.length;X<oe;X++){let ne=F[X];ws.isClockWise(ne)&&(F[X]=ne.reverse())}}function z(X){let ne=10000000000000001e-36,ie=X[0];for(let pe=1;pe<=X.length;pe++){let Re=pe%X.length,Ne=X[Re],Je=Ne.x-ie.x,Ve=Ne.y-ie.y,ot=Je*Je+Ve*Ve,T=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(ie.x),Math.abs(ie.y)),be=ne*T*T;if(ot<=be){X.splice(Re,1),pe--;continue}ie=Ne}}z(B),F.forEach(z);let I=F.length,P=B;for(let X=0;X<I;X++){let oe=F[X];B=B.concat(oe)}function D(X,oe,ne){return oe||nt("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(oe,ne)}let U=B.length;function H(X,oe,ne){let ie,pe,Re,Ne=X.x-oe.x,Je=X.y-oe.y,Ve=ne.x-X.x,ot=ne.y-X.y,T=Ne*Ne+Je*Je,be=Ne*ot-Je*Ve;if(Math.abs(be)>Number.EPSILON){let Pe=Math.sqrt(T),Ie=Math.sqrt(Ve*Ve+ot*ot),fe=oe.x-Je/Pe,Xe=oe.y+Ne/Pe,Ae=ne.x-ot/Ie,Se=ne.y+Ve/Ie,b=((Ae-fe)*ot-(Se-Xe)*Ve)/(Ne*ot-Je*Ve);ie=fe+Ne*b-X.x,pe=Xe+Je*b-X.y;let C=ie*ie+pe*pe;if(C<=2)return new ve(ie,pe);Re=Math.sqrt(C/2)}else{let Pe=!1;Ne>Number.EPSILON?Ve>Number.EPSILON&&(Pe=!0):Ne<-Number.EPSILON?Ve<-Number.EPSILON&&(Pe=!0):Math.sign(Je)===Math.sign(ot)&&(Pe=!0),Pe?(ie=-Je,pe=Ne,Re=Math.sqrt(T)):(ie=Ne,pe=Je,Re=Math.sqrt(T/2))}return new ve(ie/Re,pe/Re)}let k=[];for(let X=0,oe=P.length,ne=oe-1,ie=X+1;X<oe;X++,ne++,ie++)ne===oe&&(ne=0),ie===oe&&(ie=0),k[X]=H(P[X],P[ne],P[ie]);let K=[],V,ce=k.concat();for(let X=0,oe=I;X<oe;X++){let ne=F[X];V=[];for(let ie=0,pe=ne.length,Re=pe-1,Ne=ie+1;ie<pe;ie++,Re++,Ne++)Re===pe&&(Re=0),Ne===pe&&(Ne=0),V[ie]=H(ne[ie],ne[Re],ne[Ne]);K.push(V),ce=ce.concat(V)}let ye;if(A===0)ye=ws.triangulateShape(P,F);else{let X=[],oe=[];for(let ne=0;ne<A;ne++){let ie=ne/A,pe=d*Math.cos(ie*Math.PI/2),Re=p*Math.sin(ie*Math.PI/2)+g;for(let Ne=0,Je=P.length;Ne<Je;Ne++){let Ve=D(P[Ne],k[Ne],Re);ue(Ve.x,Ve.y,-pe),ie===0&&X.push(Ve)}for(let Ne=0,Je=I;Ne<Je;Ne++){let Ve=F[Ne];V=K[Ne];let ot=[];for(let T=0,be=Ve.length;T<be;T++){let Pe=D(Ve[T],V[T],Re);ue(Pe.x,Pe.y,-pe),ie===0&&ot.push(Pe)}ie===0&&oe.push(ot)}}ye=ws.triangulateShape(X,oe)}let Y=ye.length,J=p+g;for(let X=0;X<U;X++){let oe=f?D(B[X],ce[X],J):B[X];x?(_.copy(S.normals[0]).multiplyScalar(oe.x),E.copy(S.binormals[0]).multiplyScalar(oe.y),v.copy(M[0]).add(_).add(E),ue(v.x,v.y,v.z)):ue(oe.x,oe.y,0)}for(let X=1;X<=h;X++)for(let oe=0;oe<U;oe++){let ne=f?D(B[oe],ce[oe],J):B[oe];x?(_.copy(S.normals[X]).multiplyScalar(ne.x),E.copy(S.binormals[X]).multiplyScalar(ne.y),v.copy(M[X]).add(_).add(E),ue(v.x,v.y,v.z)):ue(ne.x,ne.y,u/h*X)}for(let X=A-1;X>=0;X--){let oe=X/A,ne=d*Math.cos(oe*Math.PI/2),ie=p*Math.sin(oe*Math.PI/2)+g;for(let pe=0,Re=P.length;pe<Re;pe++){let Ne=D(P[pe],k[pe],ie);ue(Ne.x,Ne.y,u+ne)}for(let pe=0,Re=F.length;pe<Re;pe++){let Ne=F[pe];V=K[pe];for(let Je=0,Ve=Ne.length;Je<Ve;Je++){let ot=D(Ne[Je],V[Je],ie);x?ue(ot.x,ot.y+M[h-1].y,M[h-1].x+ne):ue(ot.x,ot.y,u+ne)}}}ee(),xe();function ee(){let X=i.length/3;if(f){let oe=0,ne=U*oe;for(let ie=0;ie<Y;ie++){let pe=ye[ie];Ge(pe[2]+ne,pe[1]+ne,pe[0]+ne)}oe=h+A*2,ne=U*oe;for(let ie=0;ie<Y;ie++){let pe=ye[ie];Ge(pe[0]+ne,pe[1]+ne,pe[2]+ne)}}else{for(let oe=0;oe<Y;oe++){let ne=ye[oe];Ge(ne[2],ne[1],ne[0])}for(let oe=0;oe<Y;oe++){let ne=ye[oe];Ge(ne[0]+U*h,ne[1]+U*h,ne[2]+U*h)}}n.addGroup(X,i.length/3-X,0)}function xe(){let X=i.length/3,oe=0;de(P,oe),oe+=P.length;for(let ne=0,ie=F.length;ne<ie;ne++){let pe=F[ne];de(pe,oe),oe+=pe.length}n.addGroup(X,i.length/3-X,1)}function de(X,oe){let ne=X.length;for(;--ne>=0;){let ie=ne,pe=ne-1;pe<0&&(pe=X.length-1);for(let Re=0,Ne=h+A*2;Re<Ne;Re++){let Je=U*Re,Ve=U*(Re+1),ot=oe+ie+Je,T=oe+pe+Je,be=oe+pe+Ve,Pe=oe+ie+Ve;q(ot,T,be,Pe)}}}function ue(X,oe,ne){l.push(X),l.push(oe),l.push(ne)}function Ge(X,oe,ne){re(X),re(oe),re(ne);let ie=i.length/3,pe=y.generateTopUV(n,i,ie-3,ie-2,ie-1);me(pe[0]),me(pe[1]),me(pe[2])}function q(X,oe,ne,ie){re(X),re(oe),re(ie),re(oe),re(ne),re(ie);let pe=i.length/3,Re=y.generateSideWallUV(n,i,pe-6,pe-3,pe-2,pe-1);me(Re[0]),me(Re[1]),me(Re[3]),me(Re[1]),me(Re[2]),me(Re[3])}function re(X){i.push(l[X*3+0]),i.push(l[X*3+1]),i.push(l[X*3+2])}function me(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return v_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new jh[i.type]().fromJSON(i)),new s(n,e.options)}},E_={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ve(r,o),new ve(a,l),new ve(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],g=e[r*3],A=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-u),new ve(f,1-p),new ve(g,1-m)]:[new ve(a,1-l),new ve(h,1-u),new ve(d,1-p),new ve(A,1-m)]}};function v_(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _a=class s extends _t{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ut(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new N,f=new ve,d=new N,p=new N,g=new N,A=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:A=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-A,d.z=m*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:A=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-A,d.z=m*0,p.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(p)}for(let y=0;y<=t;y++){let M=n+y*h*i,x=Math.sin(M),S=Math.cos(M);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*x,u.y=e[E].y,u.z=e[E].x*S,o.push(u.x,u.y,u.z),f.x=y/t,f.y=E/(e.length-1),a.push(f.x,f.y);let _=l[3*E+0]*x,v=l[3*E+1],L=l[3*E+0]*S;c.push(_,v,L)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let x=M+y*e.length,S=x,E=x+e.length,_=x+e.length+1,v=x+1;r.push(S,E,v),r.push(_,v,E)}this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(a,2)),this.setAttribute("normal",new it(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var An=class s extends _t{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],g=[],A=[];for(let m=0;m<h;m++){let y=m*f-o;for(let M=0;M<c;M++){let x=M*u-r;p.push(x,-y,0),g.push(0,0,1),A.push(M/a),A.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let M=y+c*m,x=y+c*(m+1),S=y+1+c*(m+1),E=y+1+c*m;d.push(M,x,E),d.push(x,S,E)}this.setIndex(d),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(g,3)),this.setAttribute("uv",new it(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},xa=class s extends _t{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/i,d=new N,p=new ve;for(let g=0;g<=i;g++){for(let A=0;A<=n;A++){let m=r+A/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let g=0;g<i;g++){let A=g*(n+1);for(let m=0;m<n;m++){let y=m+A,M=y,x=y+n+1,S=y+n+2,E=y+1;a.push(M,x,E),a.push(x,S,E)}}this.setIndex(a),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ya=class s extends _t{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,d=[],p=[],g=[],A=[];for(let m=0;m<=n;m++){let y=[],M=m/n,x=o+M*a,S=e*Math.cos(x),E=Math.sqrt(e*e-S*S),_=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let v=0;v<=t;v++){let L=v/t,B=i+L*r;u.x=-E*Math.cos(B),u.y=S,u.z=E*Math.sin(B),p.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),A.push(L+_,1-M),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let M=h[m][y+1],x=h[m][y],S=h[m+1][y],E=h[m+1][y+1];(m!==0||o>0)&&d.push(M,x,E),(m!==n-1||l<Math.PI)&&d.push(x,S,E)}this.setIndex(d),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(g,3)),this.setAttribute("uv",new it(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ea=class s extends _t{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],f=new N,d=new N,p=new N;for(let g=0;g<=n;g++){let A=o+g/n*a;for(let m=0;m<=i;m++){let y=m/i*r;d.x=(e+t*Math.cos(A))*Math.cos(y),d.y=(e+t*Math.cos(A))*Math.sin(y),d.z=t*Math.sin(A),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/i),u.push(g/n)}}for(let g=1;g<=n;g++)for(let A=1;A<=i;A++){let m=(i+1)*g+A-1,y=(i+1)*(g-1)+A-1,M=(i+1)*(g-1)+A,x=(i+1)*g+A;l.push(m,y,x),l.push(y,M,x)}this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Vs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(gp(i))i.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(gp(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function hn(s){let e={};for(let t=0;t<s.length;t++){let n=Vs(s[t]);for(let i in n)e[i]=n[i]}return e}function gp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function M_(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Uu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var pA={clone:Vs,merge:hn},S_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S_,this.fragmentShader=C_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=M_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(i.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(i.value);break;case"m3":this.uniforms[n].value=new st().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ze().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tc=class extends mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rt=class extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ct=class extends rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Nr=class extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nc=class extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ji(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function zo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function w_(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function _p(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function b_(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var li=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ic=class extends li{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jh:r=e,a=2*t-n;break;case Zh:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jh:o=e,l=2*n-t;break;case Zh:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),g=p*p,A=g*p,m=-f*A+2*f*g-f*p,y=(1+f)*A+(-1.5-2*f)*g+(-.5+f)*p+1,M=(-1-d)*A+(1.5+d)*g+.5*p,x=d*A-d*g;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+y*o[c+S]+M*o[l+S]+x*o[u+S];return r}},sc=class extends li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},rc=class extends li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},oc=class extends li{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),g=1-p;for(let A=0;A!==a;++A)r[A]=o[c+A]*g+o[l+A]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let g=o[c+p],A=o[l+p],m=d*f+p*2,y=u[m],M=u[m+1],x=e*f+p*2,S=h[x],E=h[x+1],_=T_(n,t,y,S,i);r[p]=AA(_,g,M,E,A)}return r}};function AA(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function I_(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function T_(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=AA(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=I_(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var En=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ji(t,this.TimeBufferType),this.values=ji(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ji(e.times,Array),values:ji(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),zo(e.settings)&&(n.settings={inTangents:ji(e.settings.inTangents,Array),outTangents:ji(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case Ts:t=this.InterpolantFactoryMethodLinear;break;case Pl:t=this.InterpolantFactoryMethodSmooth;break;case Xh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Ts;case this.InterpolantFactoryMethodSmooth:return Pl;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;zo(this.settings)&&(xp(this.settings.inTangents,e),xp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;zo(this.settings)&&(yp(this.settings.inTangents,e),yp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){nt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&pg(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){nt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Pl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let g=t[u+p];if(g!==t[f+p]||g!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,zo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function xp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function yp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Ts;var Ti=class extends En{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Is;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};va.prototype.ValueTypeName="color";var Ri=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};Ri.prototype.ValueTypeName="number";var ac=class extends li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Bi=class extends En{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ac(this.times,this.values,this.getValueSize(),e)}};Bi.prototype.ValueTypeName="quaternion";Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends En{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Is;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends En{constructor(e,t,n,i){super(e,t,n,i)}};rs.prototype.ValueTypeName="vector";var Ma=class{constructor(e="",t=-1,n=[],i=Jp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(B_(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(En.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=w_(l);l=_p(l,1,h),c=_p(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ri(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function R_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ri;case"vector":case"vector2":case"vector3":case"vector4":return rs;case"color":return va;case"quaternion":return Bi;case"bool":case"boolean":return Ti;case"string":return Di}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function B_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=R_(s.type);if(s.times===void 0){let n=[],i=[];b_(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),zo(s.settings)&&(t.settings={inTangents:ji(s.settings.inTangents,Float32Array),outTangents:ji(s.settings.outTangents,Float32Array)}),t}var ri={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Ep(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Ep(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Ep(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var lc=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mA=new lc,vn=class{constructor(e){this.manager=e!==void 0?e:mA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vn.DEFAULT_MATERIAL_NAME="__DEFAULT";var vi={},iu=class extends Error{constructor(e,t){super(e),this.response=t}},In=class extends vn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ri.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(vi[e]!==void 0){vi[e].push({onLoad:t,onProgress:n,onError:i});return}vi[e]=[],vi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ye("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=vi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,g=0,A=new ReadableStream({start(m){y();function y(){u.read().then(({done:M,value:x})=>{if(M)m.close();else{g+=x.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:g,total:d});for(let E=0,_=h.length;E<_;E++){let v=h[E];v.onProgress&&v.onProgress(S)}m.enqueue(x),y()}},M=>{m.error(M)})}}});return new Response(A)}else throw new iu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{ri.add(`file:${e}`,c);let h=vi[e];delete vi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=vi[e];if(h===void 0)throw this.manager.itemError(e),c;delete vi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ar=new WeakMap,cc=class extends vn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ri.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ar.get(o);u===void 0&&(u=[],Ar.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Mr("img");function l(){h(),t&&t(this);let u=Ar.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ar.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),ri.remove(`image:${e}`);let f=Ar.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Ar.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ri.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Sa=class extends vn{constructor(e){super(e)}load(e,t,n,i){let r=new Ht,o=new cc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ur=class extends vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Wh=new ze,vp=new N,Mp=new N,Or=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=et,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vp.setFromMatrixPosition(e.matrixWorld),t.position.copy(vp),Mp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===vr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ll=new N,Fl=new pn,si=new N,Ca=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ll,Fl,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Fl,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ll,Fl,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Fl,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$i=new N,Sp=new ve,Cp=new ve,kt=class extends Ca{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Sp,Cp),t.subVectors(Cp,Sp)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},su=class extends Or{constructor(){super(new kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Rs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},kn=class extends Ur{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new su}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ru=class extends Or{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0}},wa=class extends Ur{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Li=class extends Ca{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ou=class extends Or{constructor(){super(new Li(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fi=class extends Ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Tn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Kh=new WeakMap,ba=class extends vn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ye("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ye("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ri.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Kh.has(o)===!0?(i&&i(Kh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ri.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Kh.set(l,c),ri.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ri.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var mr=-90,gr=1,kr=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new kt(mr,gr,e,t);i.layers=this.layers,this.add(i);let r=new kt(mr,gr,e,t);r.layers=this.layers,this.add(r);let o=new kt(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new kt(mr,gr,e,t);a.layers=this.layers,this.add(a);let l=new kt(mr,gr,e,t);l.layers=this.layers,this.add(l);let c=new kt(mr,gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let A=!1;e.isWebGLRenderer===!0?A=e.state.buffers.depth.getReversed():A=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hc=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ou="\\[\\]\\.:\\/",D_=new RegExp("["+Ou+"]","g"),ku="[^"+Ou+"]",L_="[^"+Ou.replace("\\.","")+"]",F_=/((?:WC+[\/:])*)/.source.replace("WC",ku),P_=/(WCOD+)?/.source.replace("WCOD",L_),N_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),U_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),O_=new RegExp("^"+F_+P_+N_+U_+"$"),k_=["material","materials","bones","map"],au=class{constructor(e,t,n){let i=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(D_,"")}static parseTrackName(e){let t=O_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);k_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=au;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r1=new Float32Array(1);var Wu=class Wu{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};Wu.prototype.isMatrix2=!0;var lu=Wu;function Gu(s,e,t,n){let i=G_(n);switch(t){case wu:return s*e;case hi:return s*e/i.components*i.byteLength;case gc:return s*e/i.components*i.byteLength;case cn:return s*e*2/i.components*i.byteLength;case _c:return s*e*2/i.components*i.byteLength;case ci:return s*e*3/i.components*i.byteLength;case Bt:return s*e*4/i.components*i.byteLength;case xc:return s*e*4/i.components*i.byteLength;case as:case ki:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ia:case Gi:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yc:case Os:return Math.max(s,16)*Math.max(e,8)/4;case Kr:case ls:return Math.max(s,8)*Math.max(e,8)/2;case qr:case ks:case Xr:case Yr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Gs:case Qs:case Jr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Qi:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case vc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case cs:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case wc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case bc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case hs:case Lc:case Zr:return Math.ceil(s/4)*Math.ceil(e/4)*16;case $r:case jr:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Hs:case eo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function G_(s){switch(s){case et:case Su:return{byteLength:1,components:1};case Ni:case Cu:case Rt:return{byteLength:2,components:1};case Ac:case mc:return{byteLength:2,components:4};case Rn:case pc:case qt:return{byteLength:4,components:1};case Wr:case Ui:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function OA(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function H_(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],g=u[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let g=u[d];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var z_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V_=`#ifdef USE_ALPHAHASH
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
#endif`,W_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y_=`#ifdef USE_AOMAP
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
#endif`,J_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z_=`#ifdef USE_BATCHING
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
#endif`,$_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nx=`#ifdef USE_IRIDESCENCE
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
#endif`,ix=`#ifdef USE_BUMPMAP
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
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fx=`#define PI 3.141592653589793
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
} // validated`,dx=`vec3 transformedNormal = objectNormal;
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
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_x="gl_FragColor = linearToOutputTexel( gl_FragColor );",xx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tx=`#ifdef USE_GRADIENTMAP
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
}`,Rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kx=`PhysicalMaterial material;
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
#endif`,Gx=`uniform sampler2D dfgLUT;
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
}`,Qx=`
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
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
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
#endif`,zx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ey=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ty=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ny=`#if defined( USE_MORPHCOLORS )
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
#endif`,iy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sy=`#ifdef USE_MORPHTARGETS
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
#endif`,ry=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ay=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,uy=`#ifdef USE_NORMALMAP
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
#endif`,fy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,py=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ay=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,my=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,My=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,by=`float getShadowMask() {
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
}`,Iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ty=`#ifdef USE_SKINNING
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
#endif`,Ry=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,Dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Py=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ny=`#ifdef USE_TRANSMISSION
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
#endif`,Uy=`#ifdef USE_TRANSMISSION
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
#endif`,Oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zy=`uniform sampler2D t2D;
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
}`,Vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wy=`uniform float backgroundBlurriness;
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xy=`#include <common>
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
}`,Yy=`#if DEPTH_PACKING == 3200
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
}`,Jy=`#define DISTANCE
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
}`,Zy=`#define DISTANCE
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eE=`uniform float scale;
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
}`,tE=`uniform vec3 diffuse;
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
}`,nE=`#include <common>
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
}`,iE=`uniform vec3 diffuse;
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
}`,sE=`#define LAMBERT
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
}`,rE=`#define LAMBERT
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
}`,oE=`#define MATCAP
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
}`,aE=`#define MATCAP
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
}`,lE=`#define NORMAL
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
}`,cE=`#define NORMAL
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
}`,hE=`#define PHONG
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
}`,uE=`#define PHONG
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
}`,fE=`#define STANDARD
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
}`,dE=`#define STANDARD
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
}`,pE=`#define TOON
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
}`,AE=`#define TOON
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
}`,mE=`uniform float size;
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
}`,gE=`uniform vec3 diffuse;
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
}`,_E=`#include <common>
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
}`,xE=`uniform vec3 color;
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
}`,yE=`uniform float rotation;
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
}`,EE=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:z_,alphahash_pars_fragment:V_,alphamap_fragment:W_,alphamap_pars_fragment:K_,alphatest_fragment:q_,alphatest_pars_fragment:X_,aomap_fragment:Y_,aomap_pars_fragment:J_,batching_pars_vertex:Z_,batching_vertex:$_,begin_vertex:j_,beginnormal_vertex:ex,bsdfs:tx,iridescence_fragment:nx,bumpmap_pars_fragment:ix,clipping_planes_fragment:sx,clipping_planes_pars_fragment:rx,clipping_planes_pars_vertex:ox,clipping_planes_vertex:ax,color_fragment:lx,color_pars_fragment:cx,color_pars_vertex:hx,color_vertex:ux,common:fx,defaultnormal_vertex:dx,displacementmap_pars_vertex:px,displacementmap_vertex:Ax,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:_x,colorspace_pars_fragment:xx,envmap_fragment:yx,envmap_common_pars_fragment:Ex,envmap_pars_fragment:vx,envmap_pars_vertex:Mx,envmap_physical_pars_fragment:Fx,envmap_vertex:Sx,fog_vertex:Cx,fog_pars_vertex:wx,fog_fragment:bx,fog_pars_fragment:Ix,gradientmap_pars_fragment:Tx,lightmap_pars_fragment:Rx,lights_lambert_fragment:Bx,lights_lambert_pars_fragment:Dx,lights_pars_begin:Lx,lights_toon_fragment:Px,lights_toon_pars_fragment:Nx,lights_phong_fragment:Ux,lights_phong_pars_fragment:Ox,lights_physical_fragment:kx,lights_physical_pars_fragment:Gx,lights_fragment_begin:Qx,lights_fragment_maps:Hx,lights_fragment_end:zx,lightprobes_pars_fragment:Vx,logdepthbuf_fragment:Wx,logdepthbuf_pars_fragment:Kx,logdepthbuf_pars_vertex:qx,logdepthbuf_vertex:Xx,map_fragment:Yx,map_pars_fragment:Jx,map_particle_fragment:Zx,map_particle_pars_fragment:$x,metalnessmap_fragment:jx,metalnessmap_pars_fragment:ey,morphinstance_vertex:ty,morphcolor_vertex:ny,morphnormal_vertex:iy,morphtarget_pars_vertex:sy,morphtarget_vertex:ry,normal_fragment_begin:oy,normal_fragment_maps:ay,normal_pars_fragment:ly,normal_pars_vertex:cy,normal_vertex:hy,normalmap_pars_fragment:uy,clearcoat_normal_fragment_begin:fy,clearcoat_normal_fragment_maps:dy,clearcoat_pars_fragment:py,iridescence_pars_fragment:Ay,opaque_fragment:my,packing:gy,premultiplied_alpha_fragment:_y,project_vertex:xy,dithering_fragment:yy,dithering_pars_fragment:Ey,roughnessmap_fragment:vy,roughnessmap_pars_fragment:My,shadowmap_pars_fragment:Sy,shadowmap_pars_vertex:Cy,shadowmap_vertex:wy,shadowmask_pars_fragment:by,skinbase_vertex:Iy,skinning_pars_vertex:Ty,skinning_vertex:Ry,skinnormal_vertex:By,specularmap_fragment:Dy,specularmap_pars_fragment:Ly,tonemapping_fragment:Fy,tonemapping_pars_fragment:Py,transmission_fragment:Ny,transmission_pars_fragment:Uy,uv_pars_fragment:Oy,uv_pars_vertex:ky,uv_vertex:Gy,worldpos_vertex:Qy,background_vert:Hy,background_frag:zy,backgroundCube_vert:Vy,backgroundCube_frag:Wy,cube_vert:Ky,cube_frag:qy,depth_vert:Xy,depth_frag:Yy,distance_vert:Jy,distance_frag:Zy,equirect_vert:$y,equirect_frag:jy,linedashed_vert:eE,linedashed_frag:tE,meshbasic_vert:nE,meshbasic_frag:iE,meshlambert_vert:sE,meshlambert_frag:rE,meshmatcap_vert:oE,meshmatcap_frag:aE,meshnormal_vert:lE,meshnormal_frag:cE,meshphong_vert:hE,meshphong_frag:uE,meshphysical_vert:fE,meshphysical_frag:dE,meshtoon_vert:pE,meshtoon_frag:AE,points_vert:mE,points_frag:gE,shadow_vert:_E,shadow_frag:xE,sprite_vert:yE,sprite_frag:EE},ke={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},fi={basic:{uniforms:hn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:hn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:hn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:hn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:hn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Be(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:hn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:hn([ke.points,ke.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:hn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:hn([ke.common,ke.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:hn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:hn([ke.sprite,ke.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:hn([ke.common,ke.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:hn([ke.lights,ke.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};fi.physical={uniforms:hn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Nc={r:0,b:0,g:0},vE=new ze,kA=new st;kA.set(-1,0,0,0,1,0,0,0,1);function ME(s,e,t,n,i,r){let o=new Be(0),a=i===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let x=y.backgroundBlurriness>0;M=e.get(M,x)}return M}function p(y){let M=!1,x=d(y);x===null?A(o,a):x&&x.isColor&&(A(x,1),M=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,M){let x=d(M);x&&x.isCubeTexture?(c===void 0&&(c=new Ze(new wn(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Vs(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vE.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kA),c.material.toneMapped=lt.getTransfer(x.colorSpace)!==Et,(h!==x||u!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ze(new An(2,2),new mn({name:"BackgroundMaterial",uniforms:Vs(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=lt.getTransfer(x.colorSpace)!==Et,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function A(y,M){y.getRGB(Nc,Uu(s)),t.buffers.color.setClear(Nc.r,Nc.g,Nc.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,A(o,a)},render:p,addToRenderList:g,dispose:m}}function SE(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(F,Q,z,I,P){let D=!1,U=u(F,I,z,Q);r!==U&&(r=U,c(r.object)),D=d(F,I,z,P),D&&p(F,I,z,P),P!==null&&e.update(P,s.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,x(F,Q,z,I),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return s.createVertexArray()}function c(F){return s.bindVertexArray(F)}function h(F){return s.deleteVertexArray(F)}function u(F,Q,z,I){let P=I.wireframe===!0,D=n[Q.id];D===void 0&&(D={},n[Q.id]=D);let U=F.isInstancedMesh===!0?F.id:0,H=D[U];H===void 0&&(H={},D[U]=H);let k=H[z.id];k===void 0&&(k={},H[z.id]=k);let K=k[P];return K===void 0&&(K=f(l()),k[P]=K),K}function f(F){let Q=[],z=[],I=[];for(let P=0;P<t;P++)Q[P]=0,z[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:z,attributeDivisors:I,object:F,attributes:{},index:null}}function d(F,Q,z,I){let P=r.attributes,D=Q.attributes,U=0,H=z.getAttributes();for(let k in H)if(H[k].location>=0){let V=P[k],ce=D[k];if(ce===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(ce=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(ce=F.instanceColor)),V===void 0||V.attribute!==ce||ce&&V.data!==ce.data)return!0;U++}return r.attributesNum!==U||r.index!==I}function p(F,Q,z,I){let P={},D=Q.attributes,U=0,H=z.getAttributes();for(let k in H)if(H[k].location>=0){let V=D[k];V===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(V=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(V=F.instanceColor));let ce={};ce.attribute=V,V&&V.data&&(ce.data=V.data),P[k]=ce,U++}r.attributes=P,r.attributesNum=U,r.index=I}function g(){let F=r.newAttributes;for(let Q=0,z=F.length;Q<z;Q++)F[Q]=0}function A(F){m(F,0)}function m(F,Q){let z=r.newAttributes,I=r.enabledAttributes,P=r.attributeDivisors;z[F]=1,I[F]===0&&(s.enableVertexAttribArray(F),I[F]=1),P[F]!==Q&&(s.vertexAttribDivisor(F,Q),P[F]=Q)}function y(){let F=r.newAttributes,Q=r.enabledAttributes;for(let z=0,I=Q.length;z<I;z++)Q[z]!==F[z]&&(s.disableVertexAttribArray(z),Q[z]=0)}function M(F,Q,z,I,P,D,U){U===!0?s.vertexAttribIPointer(F,Q,z,P,D):s.vertexAttribPointer(F,Q,z,I,P,D)}function x(F,Q,z,I){g();let P=I.attributes,D=z.getAttributes(),U=Q.defaultAttributeValues;for(let H in D){let k=D[H];if(k.location>=0){let K=P[H];if(K===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(K=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(K=F.instanceColor)),K!==void 0){let V=K.normalized,ce=K.itemSize,ye=e.get(K);if(ye===void 0)continue;let Y=ye.buffer,J=ye.type,ee=ye.bytesPerElement,xe=J===s.INT||J===s.UNSIGNED_INT||K.gpuType===pc;if(K.isInterleavedBufferAttribute){let de=K.data,ue=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Ge=K.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let q=0;q<k.locationSize;q++)m(k.location+q,de.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let q=0;q<k.locationSize;q++)A(k.location+q);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let q=0;q<k.locationSize;q++)M(k.location+q,ce/k.locationSize,J,V,ue*ee,(Ge+ce/k.locationSize*q)*ee,xe)}else{if(K.isInstancedBufferAttribute){for(let de=0;de<k.locationSize;de++)m(k.location+de,K.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let de=0;de<k.locationSize;de++)A(k.location+de);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let de=0;de<k.locationSize;de++)M(k.location+de,ce/k.locationSize,J,V,ce*ee,ce/k.locationSize*de*ee,xe)}}else if(U!==void 0){let V=U[H];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(k.location,V);break;case 3:s.vertexAttrib3fv(k.location,V);break;case 4:s.vertexAttrib4fv(k.location,V);break;default:s.vertexAttrib1fv(k.location,V)}}}}y()}function S(){L();for(let F in n){let Q=n[F];for(let z in Q){let I=Q[z];for(let P in I){let D=I[P];for(let U in D)h(D[U].object),delete D[U];delete I[P]}}delete n[F]}}function E(F){if(n[F.id]===void 0)return;let Q=n[F.id];for(let z in Q){let I=Q[z];for(let P in I){let D=I[P];for(let U in D)h(D[U].object),delete D[U];delete I[P]}}delete n[F.id]}function _(F){for(let Q in n){let z=n[Q];for(let I in z){let P=z[I];if(P[F.id]===void 0)continue;let D=P[F.id];for(let U in D)h(D[U].object),delete D[U];delete P[F.id]}}}function v(F){for(let Q in n){let z=n[Q],I=F.isInstancedMesh===!0?F.id:0,P=z[I];if(P!==void 0){for(let D in P){let U=P[D];for(let H in U)h(U[H].object),delete U[H];delete P[D]}delete z[I],Object.keys(z).length===0&&delete n[Q]}}}function L(){B(),o=!0,r!==i&&(r=i,c(r.object))}function B(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:B,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:A,disableUnusedAttributes:y}}function CE(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function wE(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==Bt&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let v=_===Rt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==et&&_!==qt&&!v&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),A=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:A,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,maxSamples:S,samples:E}}function bE(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Zn,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,g=u.clipIntersection,A=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!A)r?h(null):c();else{let y=r?0:n,M=y*4,x=m.clippingState||null;l.value=x,x=h(p,f,M,d);for(let S=0;S!==M;++S)x[S]=t[S];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let g=u!==null?u.length:0,A=null;if(g!==0){if(A=l.value,p!==!0||A===null){let m=d+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(A===null||A.length<m)&&(A=new Float32Array(m));for(let M=0,x=d;M!==g;++M,x+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(A,x),A[x+3]=o.constant}l.value=A,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,A}}var io=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new oa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new wn(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Pi});r.uniforms.tEquirect.value=t;let o=new Ze(i,r),a=t.minFilter;return t.minFilter===zt&&(t.minFilter=wt),new kr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},gA=256,IE=3,TE=20,GA=256,QA=16,RE=3,BE=new N,DE=new Be,so=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new kr(1,10,null),this._boxMesh=new Ze(new wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=BE}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(DE));let A=new kr(n,i,h);return A.position.copy(a),A.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yA(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xA(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gA,Lu(e))}_fromTexture(e,t){e.mapping===os||e.mapping===Hr?this._setSize(e.image.length===0?gA:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_A(e,!1,!1),n=Math.log2(e)-IE;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_A(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===os||e.mapping===Hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=yA()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xA()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=LE(),this._integrationMaterial=FE());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/QA);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-RE)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(GA*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=PE());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function _A(s,e,t){return new io(s,{minFilter:zt,generateMipmaps:e,type:Rt,colorSpace:Wt,depthBuffer:t})}function La(s,e,t){return new mn({name:s,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:tn,blending:Pi,depthTest:!1,depthWrite:!1})}function LE(){return La("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${GA}u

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
	`)}function FE(){return La("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:QA}},`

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
	`)}function PE(){return La("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${TE}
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
	`)}function xA(){return La("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yA(){return La("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function NE(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===fc||d===dc)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let g=new io(p.height);return g.fromEquirectangularTexture(s,f),e.set(f,g),f.addEventListener("dispose",c),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===fc||d===dc,g=d===os||d===Hr;if(p||g){let A=t.get(f),m=A!==void 0?A.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new so(s)),A=p?n.fromEquirectangular(f,A):n.fromCubemap(f,A),A.texture.pmremVersion=f.pmremVersion,t.set(f,A),A.texture;if(A!==void 0)return A.texture;{let y=f.image;return p&&y&&y.height>0||g&&y&&l(y)?(n===null&&(n=new so(s)),A=p?n.fromEquirectangular(f):n.fromCubemap(f),A.texture.pmremVersion=f.pmremVersion,t.set(f,A),f.addEventListener("dispose",h),A.texture):null}}}return f}function a(f,d){return d===fc?f.mapping=os:d===dc&&(f.mapping=Hr),f}function l(f){let d=0,p=6;for(let g=0;g<p;g++)f[g]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function UE(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&bs("WebGLRenderer: "+n+" extension not supported."),i}}}function OE(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let A in p.attributes)e.remove(p.attributes[A]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let g=r.get(p);g&&(e.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",a),i[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function h(p){let g=p.attributes;for(let A in g)e.update(g[A],s.ARRAY_BUFFER)}function u(p){let g=p.index,A=p.attributes.position,m=0;if(A===void 0)return;let y=g!==null?g.array.length:A.array.length/3-1,M=A.count>=65535?$o:Zo,x=new M(Math.ceil(y/3)*6,1),S=x.array;if(g!==null){let _=g.array;m=g.version;for(let v=0,L=0;v<y;v+=3){let B=_[v+0],F=_[v+1],Q=_[v+2];S[L++]=B,S[L++]=F,S[L++]=F,S[L++]=Q,S[L++]=Q,S[L++]=B}}else{m=A.version;for(let _=0,v=0;_<y;_+=3){let L=_+0,B=_+1,F=_+2;S[v++]=L,S[v++]=B,S[v++]=B,S[v++]=F,S[v++]=F,S[v++]=L}}x.version=m;let E=r.get(p);E&&e.remove(E),r.set(p,x)}function f(p){let g=r.get(p);if(g){let A=p.index;A!==null&&g.version<A.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in i){let g=i[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function kE(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let g=0;for(let A=0;A<d;A++)g+=f[A];t.update(g,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function GE(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function QE(s,e,t){let n=new WeakMap,i=new ht;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let L=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,A=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),g===!0&&(M=3);let x=a.attributes.position.count*M,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*S*4*u),_=new Yo(E,x,S,u);_.type=qt,_.needsUpdate=!0;let v=M*4;for(let B=0;B<u;B++){let F=A[B],Q=m[B],z=y[B],I=x*S*4*B;for(let P=0;P<F.count;P++){let D=P*v;d===!0&&(i.fromBufferAttribute(F,P),E[I+D+0]=i.x,E[I+D+1]=i.y,E[I+D+2]=i.z,E[I+D+3]=0),p===!0&&(i.fromBufferAttribute(Q,P),E[I+D+4]=i.x,E[I+D+5]=i.y,E[I+D+6]=i.z,E[I+D+7]=0),g===!0&&(i.fromBufferAttribute(z,P),E[I+D+8]=i.x,E[I+D+9]=i.y,E[I+D+10]=i.z,E[I+D+11]=z.itemSize===4?i.w:1)}}f={count:u,texture:_,size:new ve(x,S)},n.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function HE(s,e,t,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var zE={[mu]:"LINEAR_TONE_MAPPING",[gu]:"REINHARD_TONE_MAPPING",[_u]:"CINEON_TONE_MAPPING",[xu]:"ACES_FILMIC_TONE_MAPPING",[Eu]:"AGX_TONE_MAPPING",[vu]:"NEUTRAL_TONE_MAPPING",[yu]:"CUSTOM_TONE_MAPPING"};function VE(s,e,t,n,i,r){let o=new Kt(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new _t;h.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new it([0,2,0,0,2,0],2));let u=new tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ze(h,u),d=new Li(-1,1,1,-1,0,1),p=null,g=null,A=!1,m,y=null,M=[],x=!1;this.setSize=function(S,E){o.setSize(S,E),a!==null&&a.setSize(S,E),l!==null&&l.setSize(S,E);for(let _=0;_<M.length;_++){let v=M[_];v.setSize&&v.setSize(S,E)}},this.setEffects=function(S){M=S,x=M.length>0&&M[0].isRenderPass===!0;let E=o.width,_=o.height;M.length>0&&a===null&&(a=new Kt(E,_,{type:Rt,depthBuffer:!1,stencilBuffer:!1}),l=new Kt(E,_,{type:Rt,depthBuffer:!1,stencilBuffer:!1}));let v=i===!0&&M.some(L=>L.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&c===null&&(c=new jn(E,_),r===!0&&(c.format=Oi,c.type=Us)),o.dispose(),o.depthTexture=v?c:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let L=0;L<M.length;L++){let B=M[L];B.setSize&&B.setSize(E,_),v&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(S,E){if(A||S.toneMapping===Qn&&M.length===0)return!1;if(y=E,E!==null){let _=E.width,v=E.height;(o.width!==_||o.height!==v)&&this.setSize(_,v)}return x===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=Qn,!0},this.hasRenderPass=function(){return x},this.end=function(S,E){S.toneMapping=m,A=!0;let _=o,v=a;for(let L=0;L<M.length;L++){let B=M[L];B.enabled!==!1&&(B.render(S,v,_,E),B.needsSwap!==!1&&(_=v,v=v===a?l:a))}if(p!==S.outputColorSpace||g!==S.toneMapping){p=S.outputColorSpace,g=S.toneMapping,u.defines={},lt.getTransfer(p)===Et&&(u.defines.SRGB_TRANSFER="");let L=zE[g];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(y),S.render(f,d),y=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var HA=new Ht,zA=new jn(1,1),VA=new aa(1),WA=new Yo,KA=new wr,qA=new oa,EA=[],vA=[],MA=new Float32Array(16),SA=new Float32Array(9),CA=new Float32Array(4);function ro(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=EA[i];if(r===void 0&&(r=new Float32Array(i),EA[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Xt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Yt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function kc(s,e){let t=vA[e];t===void 0&&(t=new Int32Array(e),vA[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function WE(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function KE(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2fv(this.addr,e),Yt(t,e)}}function qE(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;s.uniform3fv(this.addr,e),Yt(t,e)}}function XE(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4fv(this.addr,e),Yt(t,e)}}function YE(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;CA.set(n),s.uniformMatrix2fv(this.addr,!1,CA),Yt(t,n)}}function JE(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;SA.set(n),s.uniformMatrix3fv(this.addr,!1,SA),Yt(t,n)}}function ZE(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;MA.set(n),s.uniformMatrix4fv(this.addr,!1,MA),Yt(t,n)}}function $E(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function jE(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2iv(this.addr,e),Yt(t,e)}}function ev(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3iv(this.addr,e),Yt(t,e)}}function tv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4iv(this.addr,e),Yt(t,e)}}function nv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function iv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2uiv(this.addr,e),Yt(t,e)}}function sv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3uiv(this.addr,e),Yt(t,e)}}function rv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4uiv(this.addr,e),Yt(t,e)}}function Gc(s){return s.version===0&&(s.compareFunction=Ru,s.needsUpdate=!0),s}function ov(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Gc(zA):r=HA,t.setTexture2D(e||r,i)}function av(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||KA,i)}function lv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Gc(VA):r=qA,t.setTextureCube(e||r,i)}function cv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||WA,i)}function hv(s){switch(s){case 5126:return WE;case 35664:return KE;case 35665:return qE;case 35666:return XE;case 35674:return YE;case 35675:return JE;case 35676:return ZE;case 5124:case 35670:return $E;case 35667:case 35671:return jE;case 35668:case 35672:return ev;case 35669:case 35673:return tv;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}function uv(s,e){s.uniform1fv(this.addr,e)}function fv(s,e){let t=ro(e,this.size,2);s.uniform2fv(this.addr,t)}function dv(s,e){let t=ro(e,this.size,3);s.uniform3fv(this.addr,t)}function pv(s,e){let t=ro(e,this.size,4);s.uniform4fv(this.addr,t)}function Av(s,e){let t=ro(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function mv(s,e){let t=ro(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function gv(s,e){let t=ro(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function _v(s,e){s.uniform1iv(this.addr,e)}function xv(s,e){s.uniform2iv(this.addr,e)}function yv(s,e){s.uniform3iv(this.addr,e)}function Ev(s,e){s.uniform4iv(this.addr,e)}function vv(s,e){s.uniform1uiv(this.addr,e)}function Mv(s,e){s.uniform2uiv(this.addr,e)}function Sv(s,e){s.uniform3uiv(this.addr,e)}function Cv(s,e){s.uniform4uiv(this.addr,e)}function wv(s,e,t){let n=this.cache,i=e.length,r=kc(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Gc(zA):o=HA;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function bv(s,e,t){let n=this.cache,i=e.length,r=kc(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||KA,r[o])}function Iv(s,e,t){let n=this.cache,i=e.length,r=kc(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Gc(VA):o=qA;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function Tv(s,e,t){let n=this.cache,i=e.length,r=kc(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||WA,r[o])}function Rv(s){switch(s){case 5126:return uv;case 35664:return fv;case 35665:return dv;case 35666:return pv;case 35674:return Av;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return _v;case 35667:case 35671:return xv;case 35668:case 35672:return yv;case 35669:case 35673:return Ev;case 5125:return vv;case 36294:return Mv;case 36295:return Sv;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Tv}}var Xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hv(t.type)}},Yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rv(t.type)}},Ju=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Ku=/(\w+)(\])?(\[|\.)?/g;function wA(s,e){s.seq.push(e),s.map[e.id]=e}function Bv(s,e,t){let n=s.name,i=n.length;for(Ku.lastIndex=0;;){let r=Ku.exec(n),o=Ku.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){wA(t,c===void 0?new Xu(a,s,e):new Yu(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Ju(a),wA(t,u)),t=u}}}var no=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Bv(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function bA(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Dv=37297,Lv=0;function Fv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var IA=new st;function Pv(s){lt._getMatrix(IA,lt.workingColorSpace,s);let e=`mat3( ${IA.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(s)){case Er:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function TA(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Fv(s.getShaderSource(e),a)}else return r}function Nv(s,e){let t=Pv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Uv={[mu]:"Linear",[gu]:"Reinhard",[_u]:"Cineon",[xu]:"ACESFilmic",[Eu]:"AgX",[vu]:"Neutral",[yu]:"Custom"};function Ov(s,e){let t=Uv[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uc=new N;function kv(){lt.getLuminanceCoefficients(Uc);let s=Uc.x.toFixed(4),e=Uc.y.toFixed(4),t=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function Qv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Da(s){return s!==""}function RA(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function BA(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(s){return s.replace(zv,Vv)}function Vv(s,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zu(t)}var Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function DA(s){return s.replace(Wv,Kv)}function Kv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function LA(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var qv={[Fs]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function Xv(s){return qv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yv={[Hr]:"ENVMAP_MODE_REFRACTION"};function Jv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Yv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zv={[Au]:"ENVMAP_BLENDING_MULTIPLY",[qp]:"ENVMAP_BLENDING_MIX",[Xp]:"ENVMAP_BLENDING_ADD"};function $v(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Zv[s.combine]||"ENVMAP_BLENDING_NONE"}function jv(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Xv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Jv(t),u=$v(t),f=Gv(t),d=Qv(r),p=i.createProgram(),g,A,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Da).join(`
`),g.length>0&&(g+=`
`),A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Da).join(`
`),A.length>0&&(A+=`
`)):(g=[LA(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),A=[LA(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?ft.tonemapping_pars_fragment:"",t.toneMapping!==Qn?Ov("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,Nv("linearToOutputTexel",t.outputColorSpace),kv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),o=Zu(o),o=RA(o,t),o=BA(o,t),a=Zu(a),a=RA(a,t),a=BA(a,t),o=DA(o),a=DA(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,A=["#define varying in",t.glslVersion===Ra?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ra?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let y=m+g+o,M=m+A+a,x=bA(i,i.VERTEX_SHADER,y),S=bA(i,i.FRAGMENT_SHADER,M);i.attachShader(p,x),i.attachShader(p,S),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function E(B){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(p)||"",Q=i.getShaderInfoLog(x)||"",z=i.getShaderInfoLog(S)||"",I=F.trim(),P=Q.trim(),D=z.trim(),U=!0,H=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,x,S);else{let k=TA(i,x,"vertex"),K=TA(i,S,"fragment");nt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+I+`
`+k+`
`+K)}else I!==""?Ye("WebGLProgram: Program Info Log:",I):(P===""||D==="")&&(H=!1);H&&(B.diagnostics={runnable:U,programLog:I,vertexShader:{log:P,prefix:g},fragmentShader:{log:D,prefix:A}})}i.deleteShader(x),i.deleteShader(S),_=new no(i,p),v=Hv(i,p)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(p,Dv)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=S,this}var eM=0,$u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ju(e),t.set(e,n)),n}},ju=class{constructor(e){this.id=eM++,this.code=e,this.usedTimes=0}};function tM(s){return s===cn||s===Qs||s===Hs}function nM(s,e,t,n,i,r){let o=new Jo,a=new $u,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,v,L,B,F,Q){let z=B.fog,I=F.geometry,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?B.environment:null,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||P,D),H=f[_.type],k=n.precision;_.precision!==null&&(k=n.getMaxPrecision(_.precision),k!==_.precision&&Ye("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));let K=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,V=K!==void 0?K.length:0,ce=0;I.morphAttributes.position!==void 0&&(ce=1),I.morphAttributes.normal!==void 0&&(ce=2),I.morphAttributes.color!==void 0&&(ce=3);let ye,Y,J,ee;if(H){let De=fi[H];ye=De.vertexShader,Y=De.fragmentShader}else{ye=_.vertexShader,Y=_.fragmentShader;let De=a.getVertexShaderStage(_),xt=a.getFragmentShaderStage(_);a.update(_,De,xt),J=De.id,ee=xt.id}let xe=s.getRenderTarget(),de=s.state.buffers.depth.getReversed(),ue=F.isInstancedMesh===!0,Ge=F.isBatchedMesh===!0,q=!!_.map,re=!!_.matcap,me=!!U,X=me&&U.isPMREMTexture===!0,oe=!!_.aoMap,ne=!!_.lightMap,ie=!!_.bumpMap&&_.wireframe===!1,pe=!!_.normalMap,Re=!!_.displacementMap,Ne=!!_.emissiveMap,Je=!!_.metalnessMap,Ve=!!_.roughnessMap,ot=_.anisotropy>0,T=_.clearcoat>0,be=_.diffuseRoughness>0,Pe=_.dispersion>0,Ie=_.retroreflectivity>0,fe=_.iridescence>0,Xe=_.sheen>0,Ae=_.transmission>0,Se=ot&&!!_.anisotropyMap,b=T&&!!_.clearcoatMap,C=T&&!!_.clearcoatNormalMap,W=T&&!!_.clearcoatRoughnessMap,ge=be&&!!_.diffuseRoughnessMap,se=fe&&!!_.iridescenceMap,Me=fe&&!!_.iridescenceThicknessMap,Te=Xe&&!!_.sheenColorMap,ae=Xe&&!!_.sheenRoughnessMap,le=!!_.specularMap,we=!!_.specularColorMap,R=!!_.specularIntensityMap,O=Ae&&!!_.transmissionMap,$=Ae&&!!_.thicknessMap,_e=!!_.gradientMap,he=!!_.alphaMap,Ce=_.alphaTest>0,Ue=!!_.alphaHash,je=!!_.extensions,Ee=Qn;_.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Ee=s.toneMapping);let Qe=X?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,tt={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:ye,fragmentShader:Y,defines:_.defines,customVertexShaderID:J,customFragmentShaderID:ee,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:Ge,batchingColor:Ge&&F._colorsTexture!==null,instancing:ue,instancingColor:ue&&F.instanceColor!==null,instancingMorph:ue&&F.morphTexture!==null,outputColorSpace:xe===null?s.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:q,matcap:re,envMap:me,envMapMode:me&&U.mapping,envMapPMREM:X,envMapMaxLod:X?Qe.length-1:null,envMapSize:X?Qe[0].width:null,aoMap:oe,lightMap:ne,bumpMap:ie,normalMap:pe,displacementMap:Re,emissiveMap:Ne,normalMapObjectSpace:pe&&_.normalMapType===$p,normalMapTangentSpace:pe&&_.normalMapType===Fc,packedNormalMap:pe&&_.normalMapType===Fc&&tM(_.normalMap.format),metalnessMap:Je,roughnessMap:Ve,anisotropy:ot,anisotropyMap:Se,clearcoat:T,clearcoatMap:b,clearcoatNormalMap:C,clearcoatRoughnessMap:W,diffuseRoughness:be,diffuseRoughnessMap:ge,dispersion:Pe,retroreflection:Ie,iridescence:fe,iridescenceMap:se,iridescenceThicknessMap:Me,sheen:Xe,sheenColorMap:Te,sheenRoughnessMap:ae,specularMap:le,specularColorMap:we,specularIntensityMap:R,transmission:Ae,transmissionMap:O,thicknessMap:$,gradientMap:_e,opaque:_.transparent===!1&&_.blending===Qr&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:Ce,alphaHash:Ue,combine:_.combine,mapUv:q&&d(_.map.channel),aoMapUv:oe&&d(_.aoMap.channel),lightMapUv:ne&&d(_.lightMap.channel),bumpMapUv:ie&&d(_.bumpMap.channel),normalMapUv:pe&&d(_.normalMap.channel),displacementMapUv:Re&&d(_.displacementMap.channel),emissiveMapUv:Ne&&d(_.emissiveMap.channel),metalnessMapUv:Je&&d(_.metalnessMap.channel),roughnessMapUv:Ve&&d(_.roughnessMap.channel),anisotropyMapUv:Se&&d(_.anisotropyMap.channel),clearcoatMapUv:b&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:se&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ae&&d(_.sheenRoughnessMap.channel),specularMapUv:le&&d(_.specularMap.channel),specularColorMapUv:we&&d(_.specularColorMap.channel),specularIntensityMapUv:R&&d(_.specularIntensityMap.channel),transmissionMapUv:O&&d(_.transmissionMap.channel),thicknessMapUv:$&&d(_.thicknessMap.channel),alphaMapUv:he&&d(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(pe||ot),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!I.attributes.uv&&(q||he),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:ce,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:Q.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ee,decodeVideoTexture:q&&_.map.isVideoTexture===!0&&lt.getTransfer(_.map.colorSpace)===Et,decodeVideoTextureEmissive:Ne&&_.emissiveMap.isVideoTexture===!0&&lt.getTransfer(_.emissiveMap.colorSpace)===Et,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ln,flipSided:_.side===tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:je&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&_.extensions.multiDraw===!0||Ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function g(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)v.push(L),v.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(A(v,_),m(v,_),v.push(s.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function A(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapPMREM),_.push(v.envMapMaxLod),_.push(v.envMapSize),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.diffuseRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.numSunLights),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numSunLightShadows),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.numLightProbeGrids),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function m(_,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let v=f[_.type],L;if(v){let B=fi[v];L=pA.clone(B.uniforms)}else L=_.uniforms;return L}function M(_,v){let L=h.get(v);return L!==void 0?++L.usedTimes:(L=new jv(s,v,_,i),c.push(L),h.set(v,L)),L}function x(_){if(--_.usedTimes===0){let v=c.indexOf(_);c[v]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){a.remove(_)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:M,releaseProgram:x,releaseShaderCache:S,programs:c,dispose:E}}function iM(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function sM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function FA(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function PA(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,g,A,m){let y=s[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:A,group:m},s[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=g,y.renderOrder=f.renderOrder,y.z=A,y.group=m),e++,y}function l(f,d,p,g,A,m,y){y.reversedDepth===!0&&(A=-A);let M=a(f,d,p,g,A,m);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):t.push(M)}function c(f,d,p,g,A,m){let y=a(f,d,p,g,A,m);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||sM),n.length>1&&n.sort(d||FA),i.length>1&&i.sort(d||FA)}function u(){for(let f=e,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function rM(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new PA,s.set(n,[o])):i>=r.length?(o=new PA,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function oM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Be};break;case"SpotLight":t={position:new N,direction:new N,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function aM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var lM=0;function cM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function hM(s){let e=new oM,t=aM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let i=new N,r=new ze,o=new ze;function a(c){let h=0,u=0,f=0;for(let Q=0;Q<9;Q++)n.probe[Q].set(0,0,0);let d=0,p=0,g=0,A=0,m=0,y=0,M=0,x=0,S=0,E=0,_=0,v=0,L=0,B=0;c.sort(cM);for(let Q=0,z=c.length;Q<z;Q++){let I=c[Q],P=I.color,D=I.intensity,U=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===cn?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=P.r*D,u+=P.g*D,f+=P.b*D;else if(I.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(I.sh.coefficients[k],D);B++}else if(I.isSunLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,V=t.get(I);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=H;let ce=K.getViewportCount();for(let ye=0;ye<ce;ye++)n.sunShadowMatrix[g+ye]=K.getMatrix(ye),n.sunShadowCascade[g+ye]=K._cascadeData[ye];g+=ce,p++}n.sun[d]=k,d++}else if(I.isDirectionalLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,V=t.get(I);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.directionalShadow[A]=V,n.directionalShadowMap[A]=H,n.directionalShadowMatrix[A]=I.shadow.matrix,S++}n.directional[A]=k,A++}else if(I.isSpotLight){let k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(P).multiplyScalar(D),k.distance=U,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,n.spot[y]=k;let K=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,K.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[y]=K.matrix,I.castShadow){let V=t.get(I);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=H,_++}y++}else if(I.isRectAreaLight){let k=e.get(I);k.color.copy(P).multiplyScalar(D),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=k,M++}else if(I.isPointLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let K=I.shadow,V=t.get(I);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=I.shadow.matrix,E++}n.point[m]=k,m++}else if(I.isHemisphereLight){let k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(D),k.groundColor.copy(I.groundColor).multiplyScalar(D),n.hemi[x]=k,x++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let F=n.hash;(F.sunLength!==d||F.directionalLength!==A||F.pointLength!==m||F.spotLength!==y||F.rectAreaLength!==M||F.hemiLength!==x||F.numSunShadows!==p||F.numDirectionalShadows!==S||F.numPointShadows!==E||F.numSpotShadows!==_||F.numSpotMaps!==v||F.numLightProbes!==B)&&(n.sun.length=d,n.directional.length=A,n.spot.length=y,n.rectArea.length=M,n.point.length=m,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+v-L,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=B,F.sunLength=d,F.directionalLength=A,F.pointLength=m,F.spotLength=y,F.rectAreaLength=M,F.hemiLength=x,F.numSunShadows=p,F.numDirectionalShadows=S,F.numPointShadows=E,F.numSpotShadows=_,F.numSpotMaps=v,F.numLightProbes=B,n.version=lM++)}function l(c,h){let u=0,f=0,d=0,p=0,g=0,A=0,m=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let x=c[y];if(x.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(m),u++}else if(x.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),f++}else if(x.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let S=n.hemi[A];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(m),A++}}}return{setup:a,setupView:l,state:n}}function NA(s){let e=new hM(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function uM(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new NA(s),e.set(i,[a])):r>=o.length?(a=new NA(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var fM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dM=`uniform sampler2D shadow_pass;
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
}`,pM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],AM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],UA=new ze,Ba=new N,qu=new N;function mM(s,e,t){let n=new is,i=new ve,r=new ve,o=new ht,a=new Nr,l=new nc,c={},h=t.maxTextureSize,u={[Gn]:tn,[tn]:Gn,[ln]:ln},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:fM,fragmentShader:dM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new _t;p.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ze(p,f),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let m=this.type;this.render=function(E,_,v){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||E.length===0)return;this.type===Ip&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fs);let L=s.getRenderTarget(),B=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),Q=s.state;Q.setBlending(Pi),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let z=m!==this.type;z&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(P=>P.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,P=E.length;I<P;I++){let D=E[I],U=D.shadow;if(U===void 0){Ye("WebGLShadowMap:",D,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);let H=U.getFrameExtents();i.multiply(H),r.copy(U.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/H.x),i.x=r.x*H.x,U.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/H.y),i.y=r.y*H.y,U.mapSize.y=r.y));let k=s.state.buffers.depth.getReversed();if(U.camera._reversedDepth=k,U.map===null||z===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Gr){if(D.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Kt(i.x,i.y,{format:cn,type:Rt,minFilter:wt,magFilter:wt,generateMipmaps:!1}),U.map.texture.name=D.name+".shadowMap",U.map.depthTexture=new jn(i.x,i.y,qt),U.map.depthTexture.name=D.name+".shadowMapDepth",U.map.depthTexture.format=Si,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=St,U.map.depthTexture.magFilter=St}else D.isPointLight?(U.map=new io(i.x),U.map.depthTexture=new aa(i.x,Rn)):(U.map=new Kt(i.x,i.y),U.map.depthTexture=new jn(i.x,i.y,Rn)),U.map.depthTexture.name=D.name+".shadowMap",U.map.depthTexture.format=Si,this.type===Fs?(U.map.depthTexture.compareFunction=k?Tu:Iu,U.map.depthTexture.minFilter=wt,U.map.depthTexture.magFilter=wt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=St,U.map.depthTexture.magFilter=St);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==i.x||U.map.height!==i.y)&&U.map.setSize(i.x,i.y);let K=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();D.isPointLight!==!0&&U.updateMatrices(D,v);let V=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:v.layers;for(let ce=0;ce<K;ce++){let ye=U.getCamera(ce);if(D.isPointLight){let Y=U.camera,J=U.matrix,ee=D.distance||Y.far;ee!==Y.far&&(Y.far=ee,Y.updateProjectionMatrix()),Ba.setFromMatrixPosition(D.matrixWorld),Y.position.copy(Ba),qu.copy(Y.position),qu.add(pM[ce]),Y.up.copy(AM[ce]),Y.lookAt(qu),Y.updateMatrixWorld(),J.makeTranslation(-Ba.x,-Ba.y,-Ba.z),UA.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),U._frustum.setFromProjectionMatrix(UA,Y.coordinateSystem,Y.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)s.setRenderTarget(U.map,ce),s.clear();else{ce===0&&(s.setRenderTarget(U.map),s.clear());let Y=U.getViewport(ce);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),Q.viewport(o)}n=U.getFrustum(ce),x(_,v,ye,D,V,this.type)}U.isPointLightShadow!==!0&&this.type===Gr&&y(U,v),U.needsUpdate=!1}m=this.type,A.needsUpdate=!1,s.setRenderTarget(L,B,F)};function y(E,_){let v=e.update(g);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Kt(i.x,i.y,{format:cn,type:Rt}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(_,null,v,f,g,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(_,null,v,d,g,null)}function M(E,_,v,L){let B=null,F=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)B=F;else if(B=v.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let Q=B.uuid,z=_.uuid,I=c[Q];I===void 0&&(I={},c[Q]=I);let P=I[z];P===void 0&&(P=B.clone(),I[z]=P,_.addEventListener("dispose",S)),B=P}if(B.visible=_.visible,B.wireframe=_.wireframe,L===Gr?B.side=_.shadowSide!==null?_.shadowSide:_.side:B.side=_.shadowSide!==null?_.shadowSide:u[_.side],B.alphaMap=_.alphaMap,B.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,B.map=_.map,B.clipShadows=_.clipShadows,B.clippingPlanes=_.clippingPlanes,B.clipIntersection=_.clipIntersection,B.displacementMap=_.displacementMap,B.displacementScale=_.displacementScale,B.displacementBias=_.displacementBias,B.wireframeLinewidth=_.wireframeLinewidth,B.linewidth=_.linewidth,v.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let Q=s.properties.get(B);Q.light=v}return B}function x(E,_,v,L,B,F){if(E.visible===!1)return;if(E.layers.test(B)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===Gr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let I=e.update(E),P=E.material;if(Array.isArray(P)){let D=I.groups;for(let U=0,H=D.length;U<H;U++){let k=D[U],K=P[k.materialIndex];if(K&&K.visible){let V=M(E,K,L,F);E.onBeforeShadow(s,E,_,v,I,V,k),s.renderBufferDirect(v,null,I,V,E,k),E.onAfterShadow(s,E,_,v,I,V,k)}}}else if(P.visible){let D=M(E,P,L,F);E.onBeforeShadow(s,E,_,v,I,D,null),s.renderBufferDirect(v,null,I,D,E,null),E.onAfterShadow(s,E,_,v,I,D,null)}}let z=E.children;for(let I=0,P=z.length;I<P;I++)x(z[I],_,v,L,B,F)}function S(E){E.target.removeEventListener("dispose",S);for(let v in c){let L=c[v],B=E.target.uuid;B in L&&(L[B].dispose(),delete L[B])}}}function gM(s,e){function t(){let R=!1,O=new ht,$=null,_e=new ht(0,0,0,0);return{setMask:function(he){$!==he&&!R&&(s.colorMask(he,he,he,he),$=he)},setLocked:function(he){R=he},setClear:function(he,Ce,Ue,je,Ee){Ee===!0&&(he*=je,Ce*=je,Ue*=je),O.set(he,Ce,Ue,je),_e.equals(O)===!1&&(s.clearColor(he,Ce,Ue,je),_e.copy(O))},reset:function(){R=!1,$=null,_e.set(-1,0,0,0)}}}function n(){let R=!1,O=!1,$=null,_e=null,he=null;return{setReversed:function(Ce){if(O!==Ce){let Ue=e.get("EXT_clip_control");Ce?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),O=Ce;let je=he;he=null,this.setClear(je)}},getReversed:function(){return O},setTest:function(Ce){Ce?de(s.DEPTH_TEST):ue(s.DEPTH_TEST)},setMask:function(Ce){$!==Ce&&!R&&(s.depthMask(Ce),$=Ce)},setFunc:function(Ce){if(O&&(Ce=lA[Ce]),_e!==Ce){switch(Ce){case Ul:s.depthFunc(s.NEVER);break;case Ol:s.depthFunc(s.ALWAYS);break;case kl:s.depthFunc(s.LESS);break;case xr:s.depthFunc(s.LEQUAL);break;case Gl:s.depthFunc(s.EQUAL);break;case Ql:s.depthFunc(s.GEQUAL);break;case Hl:s.depthFunc(s.GREATER);break;case zl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_e=Ce}},setLocked:function(Ce){R=Ce},setClear:function(Ce){he!==Ce&&(he=Ce,O&&(Ce=1-Ce),s.clearDepth(Ce))},reset:function(){R=!1,$=null,_e=null,he=null,O=!1}}}function i(){let R=!1,O=null,$=null,_e=null,he=null,Ce=null,Ue=null,je=null,Ee=null;return{setTest:function(Qe){R||(Qe?de(s.STENCIL_TEST):ue(s.STENCIL_TEST))},setMask:function(Qe){O!==Qe&&!R&&(s.stencilMask(Qe),O=Qe)},setFunc:function(Qe,tt,De){($!==Qe||_e!==tt||he!==De)&&(s.stencilFunc(Qe,tt,De),$=Qe,_e=tt,he=De)},setOp:function(Qe,tt,De){(Ce!==Qe||Ue!==tt||je!==De)&&(s.stencilOp(Qe,tt,De),Ce=Qe,Ue=tt,je=De)},setLocked:function(Qe){R=Qe},setClear:function(Qe){Ee!==Qe&&(s.clearStencil(Qe),Ee=Qe)},reset:function(){R=!1,O=null,$=null,_e=null,he=null,Ce=null,Ue=null,je=null,Ee=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],g=null,A=!1,m=null,y=null,M=null,x=null,S=null,E=null,_=null,v=new Be(0,0,0),L=0,B=!1,F=null,Q=null,z=null,I=null,P=null,D=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,H=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=H>=1):k.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=H>=2);let K=null,V={},ce=s.getParameter(s.SCISSOR_BOX),ye=s.getParameter(s.VIEWPORT),Y=new ht().fromArray(ce),J=new ht().fromArray(ye);function ee(R,O,$,_e){let he=new Uint8Array(4),Ce=s.createTexture();s.bindTexture(R,Ce),s.texParameteri(R,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(R,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ue=0;Ue<$;Ue++)R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY?s.texImage3D(O,0,s.RGBA,1,1,_e,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(O+Ue,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return Ce}let xe={};xe[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),xe[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xe[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(s.DEPTH_TEST),o.setFunc(xr),ie(!1),pe(cu),de(s.CULL_FACE),oe(Pi);function de(R){h[R]!==!0&&(s.enable(R),h[R]=!0)}function ue(R){h[R]!==!1&&(s.disable(R),h[R]=!1)}function Ge(R,O){return f[R]!==O?(s.bindFramebuffer(R,O),f[R]=O,R===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=O),R===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=O),!0):!1}function q(R,O){let $=p,_e=!1;if(R){$=d.get(O),$===void 0&&($=[],d.set(O,$));let he=R.textures;if($.length!==he.length||$[0]!==s.COLOR_ATTACHMENT0){for(let Ce=0,Ue=he.length;Ce<Ue;Ce++)$[Ce]=s.COLOR_ATTACHMENT0+Ce;$.length=he.length,_e=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,_e=!0);_e&&s.drawBuffers($)}function re(R){return g!==R?(s.useProgram(R),g=R,!0):!1}let me={[Ps]:s.FUNC_ADD,[Rp]:s.FUNC_SUBTRACT,[Bp]:s.FUNC_REVERSE_SUBTRACT};me[Dp]=s.MIN,me[Lp]=s.MAX;let X={[Fp]:s.ZERO,[Pp]:s.ONE,[Np]:s.SRC_COLOR,[du]:s.SRC_ALPHA,[Hp]:s.SRC_ALPHA_SATURATE,[Gp]:s.DST_COLOR,[Op]:s.DST_ALPHA,[Up]:s.ONE_MINUS_SRC_COLOR,[pu]:s.ONE_MINUS_SRC_ALPHA,[Qp]:s.ONE_MINUS_DST_COLOR,[kp]:s.ONE_MINUS_DST_ALPHA,[zp]:s.CONSTANT_COLOR,[Vp]:s.ONE_MINUS_CONSTANT_COLOR,[Wp]:s.CONSTANT_ALPHA,[Kp]:s.ONE_MINUS_CONSTANT_ALPHA};function oe(R,O,$,_e,he,Ce,Ue,je,Ee,Qe){if(R===Pi){A===!0&&(ue(s.BLEND),A=!1);return}if(A===!1&&(de(s.BLEND),A=!0),R!==Tp){if(R!==m||Qe!==B){if((y!==Ps||S!==Ps)&&(s.blendEquation(s.FUNC_ADD),y=Ps,S=Ps),Qe)switch(R){case Qr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hu:s.blendFunc(s.ONE,s.ONE);break;case uu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:nt("WebGLState: Invalid blending: ",R);break}else switch(R){case Qr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case uu:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fu:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",R);break}M=null,x=null,E=null,_=null,v.set(0,0,0),L=0,m=R,B=Qe}return}he=he||O,Ce=Ce||$,Ue=Ue||_e,(O!==y||he!==S)&&(s.blendEquationSeparate(me[O],me[he]),y=O,S=he),($!==M||_e!==x||Ce!==E||Ue!==_)&&(s.blendFuncSeparate(X[$],X[_e],X[Ce],X[Ue]),M=$,x=_e,E=Ce,_=Ue),(je.equals(v)===!1||Ee!==L)&&(s.blendColor(je.r,je.g,je.b,Ee),v.copy(je),L=Ee),m=R,B=!1}function ne(R,O){R.side===ln?ue(s.CULL_FACE):de(s.CULL_FACE);let $=R.side===tn;O&&($=!$),ie($),R.blending===Qr&&R.transparent===!1?oe(Pi):oe(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let _e=R.stencilWrite;a.setTest(_e),_e&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Ne(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?de(s.SAMPLE_ALPHA_TO_COVERAGE):ue(s.SAMPLE_ALPHA_TO_COVERAGE)}function ie(R){F!==R&&(R?s.frontFace(s.CW):s.frontFace(s.CCW),F=R)}function pe(R){R!==wp?(de(s.CULL_FACE),R!==Q&&(R===cu?s.cullFace(s.BACK):R===bp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ue(s.CULL_FACE),Q=R}function Re(R){R!==z&&(U&&s.lineWidth(R),z=R)}function Ne(R,O,$){R?(de(s.POLYGON_OFFSET_FILL),(I!==O||P!==$)&&(I=O,P=$,o.getReversed()&&(O=-O,$=-$),s.polygonOffset(O,$))):ue(s.POLYGON_OFFSET_FILL)}function Je(R){R?de(s.SCISSOR_TEST):ue(s.SCISSOR_TEST)}function Ve(R){R===void 0&&(R=s.TEXTURE0+D-1),K!==R&&(s.activeTexture(R),K=R)}function ot(R,O,$){$===void 0&&(K===null?$=s.TEXTURE0+D-1:$=K);let _e=V[$];_e===void 0&&(_e={type:void 0,texture:void 0},V[$]=_e),(_e.type!==R||_e.texture!==O)&&(K!==$&&(s.activeTexture($),K=$),s.bindTexture(R,O||xe[R]),_e.type=R,_e.texture=O)}function T(){let R=V[K];R!==void 0&&R.type!==void 0&&(s.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function be(){try{s.compressedTexImage2D(...arguments)}catch(R){nt("WebGLState:",R)}}function Pe(){try{s.compressedTexImage3D(...arguments)}catch(R){nt("WebGLState:",R)}}function Ie(){try{s.texSubImage2D(...arguments)}catch(R){nt("WebGLState:",R)}}function fe(){try{s.texSubImage3D(...arguments)}catch(R){nt("WebGLState:",R)}}function Xe(){try{s.compressedTexSubImage2D(...arguments)}catch(R){nt("WebGLState:",R)}}function Ae(){try{s.compressedTexSubImage3D(...arguments)}catch(R){nt("WebGLState:",R)}}function Se(){try{s.texStorage2D(...arguments)}catch(R){nt("WebGLState:",R)}}function b(){try{s.texStorage3D(...arguments)}catch(R){nt("WebGLState:",R)}}function C(){try{s.texImage2D(...arguments)}catch(R){nt("WebGLState:",R)}}function W(){try{s.texImage3D(...arguments)}catch(R){nt("WebGLState:",R)}}function ge(R){return u[R]!==void 0?u[R]:s.getParameter(R)}function se(R,O){u[R]!==O&&(s.pixelStorei(R,O),u[R]=O)}function Me(R){Y.equals(R)===!1&&(s.scissor(R.x,R.y,R.z,R.w),Y.copy(R))}function Te(R){J.equals(R)===!1&&(s.viewport(R.x,R.y,R.z,R.w),J.copy(R))}function ae(R,O){let $=c.get(O);$===void 0&&($=new WeakMap,c.set(O,$));let _e=$.get(R);_e===void 0&&(_e=s.getUniformBlockIndex(O,R.name),s.uniformBlockBinding(O,_e,_e),$.set(R,_e))}function le(R,O,$){let he=c.get(O).get(R);l[he]!==$&&(s.bindBufferBase(s.UNIFORM_BUFFER,he,$),l[he]=$)}function we(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,V={},f={},l={},d=new WeakMap,p=[],g=null,A=!1,m=null,y=null,M=null,x=null,S=null,E=null,_=null,v=new Be(0,0,0),L=0,B=!1,F=null,Q=null,z=null,I=null,P=null,Y.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:ue,bindFramebuffer:Ge,drawBuffers:q,useProgram:re,setBlending:oe,setMaterial:ne,setFlipSided:ie,setCullFace:pe,setLineWidth:Re,setPolygonOffset:Ne,setScissorTest:Je,activeTexture:Ve,bindTexture:ot,unbindTexture:T,compressedTexImage2D:be,compressedTexImage3D:Pe,texImage2D:C,texImage3D:W,pixelStorei:se,getParameter:ge,updateUBOMapping:ae,uniformBlockBinding:le,texStorage2D:Se,texStorage3D:b,texSubImage2D:Ie,texSubImage3D:fe,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Ae,scissor:Me,viewport:Te,reset:we}}function _M(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,g=new FinalizationRegistry(b=>p.delete(b)),A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,C){return A?new OffscreenCanvas(b,C):Mr("canvas")}function y(b,C,W){let ge=1,se=Se(b);if((se.width>W||se.height>W)&&(ge=W/Math.max(se.width,se.height)),ge<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let Me=Math.floor(ge*se.width),Te=Math.floor(ge*se.height);f===void 0&&(f=m(Me,Te));let ae=C?m(Me,Te):f;return ae.width=Me,ae.height=Te,ae.getContext("2d").drawImage(b,0,0,Me,Te),Ye("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Me+"x"+Te+")."),ae}else return"data"in b&&Ye("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),b;return b}function M(b){return b.generateMipmaps}function x(b){s.generateMipmap(b)}function S(b){return b.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?s.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(b,C,W,ge,se,Me=!1){if(b!==null){if(s[b]!==void 0)return s[b];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Te;ge&&(Te=e.get("EXT_texture_norm16"),Te||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=C;if(C===s.RED&&(W===s.FLOAT&&(ae=s.R32F),W===s.HALF_FLOAT&&(ae=s.R16F),W===s.UNSIGNED_BYTE&&(ae=s.R8),W===s.UNSIGNED_SHORT&&Te&&(ae=Te.R16_EXT),W===s.SHORT&&Te&&(ae=Te.R16_SNORM_EXT)),C===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(ae=s.R8UI),W===s.UNSIGNED_SHORT&&(ae=s.R16UI),W===s.UNSIGNED_INT&&(ae=s.R32UI),W===s.BYTE&&(ae=s.R8I),W===s.SHORT&&(ae=s.R16I),W===s.INT&&(ae=s.R32I)),C===s.RG&&(W===s.FLOAT&&(ae=s.RG32F),W===s.HALF_FLOAT&&(ae=s.RG16F),W===s.UNSIGNED_BYTE&&(ae=s.RG8),W===s.UNSIGNED_SHORT&&Te&&(ae=Te.RG16_EXT),W===s.SHORT&&Te&&(ae=Te.RG16_SNORM_EXT)),C===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(ae=s.RG8UI),W===s.UNSIGNED_SHORT&&(ae=s.RG16UI),W===s.UNSIGNED_INT&&(ae=s.RG32UI),W===s.BYTE&&(ae=s.RG8I),W===s.SHORT&&(ae=s.RG16I),W===s.INT&&(ae=s.RG32I)),C===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(ae=s.RGB8UI),W===s.UNSIGNED_SHORT&&(ae=s.RGB16UI),W===s.UNSIGNED_INT&&(ae=s.RGB32UI),W===s.BYTE&&(ae=s.RGB8I),W===s.SHORT&&(ae=s.RGB16I),W===s.INT&&(ae=s.RGB32I)),C===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(ae=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(ae=s.RGBA16UI),W===s.UNSIGNED_INT&&(ae=s.RGBA32UI),W===s.BYTE&&(ae=s.RGBA8I),W===s.SHORT&&(ae=s.RGBA16I),W===s.INT&&(ae=s.RGBA32I)),C===s.RGB&&(W===s.UNSIGNED_SHORT&&Te&&(ae=Te.RGB16_EXT),W===s.SHORT&&Te&&(ae=Te.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(ae=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(ae=s.R11F_G11F_B10F)),C===s.RGBA){let le=Me?Er:lt.getTransfer(se);W===s.FLOAT&&(ae=s.RGBA32F),W===s.HALF_FLOAT&&(ae=s.RGBA16F),W===s.UNSIGNED_BYTE&&(ae=le===Et?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&Te&&(ae=Te.RGBA16_EXT),W===s.SHORT&&Te&&(ae=Te.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(ae=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(ae=s.RGB5_A1)}return(ae===s.R16F||ae===s.R32F||ae===s.RG16F||ae===s.RG32F||ae===s.RGBA16F||ae===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(b,C){let W;return b?C===null||C===Rn||C===Us?W=s.DEPTH24_STENCIL8:C===qt?W=s.DEPTH32F_STENCIL8:C===Ni&&(W=s.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Rn||C===Us?W=s.DEPTH_COMPONENT24:C===qt?W=s.DEPTH_COMPONENT32F:C===Ni&&(W=s.DEPTH_COMPONENT16),W}function v(b,C){return M(b)===!0||b.isFramebufferTexture&&b.minFilter!==St&&b.minFilter!==wt?Math.log2(Math.max(C.width,C.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?C.mipmaps.length:1}function L(b){let C=new WeakRef(b);n.get(b).__ref=C,p.add(C),g.register(b,C,C)}function B(b){let C=n.get(b).__ref;C!==void 0&&(p.delete(C),g.unregister(C))}function F(b){z(b.target)}function Q(b){I(b.target)}function z(b){b.removeEventListener("dispose",F),B(b),D(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&u.delete(b)}function I(b){b.removeEventListener("dispose",Q),B(b),H(b)}function P(){for(let b of p){let C=b.deref();C!==void 0&&(C.isRenderTarget===!0?I(C):z(C))}p.clear(),u.clear()}function D(b){let C=n.get(b);if(C.__webglInit===void 0)return;let W=b.source,ge=d.get(W);if(ge){let se=ge[C.__cacheKey];se.usedTimes--,se.usedTimes===0&&U(b),Object.keys(ge).length===0&&d.delete(W)}n.remove(b)}function U(b){let C=n.get(b);s.deleteTexture(C.__webglTexture);let W=b.source,ge=d.get(W);delete ge[C.__cacheKey],o.memory.textures--}function H(b){let C=n.get(b);C.__depthDisposeCallback&&C.__depthDisposeCallback();let W=b.depthTexture;if(W&&W.renderTarget===b&&z(W),b.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(C.__webglFramebuffer[se]))for(let Me=0;Me<C.__webglFramebuffer[se].length;Me++)s.deleteFramebuffer(C.__webglFramebuffer[se][Me]);else s.deleteFramebuffer(C.__webglFramebuffer[se]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[se])}else{if(Array.isArray(C.__webglFramebuffer))for(let se=0;se<C.__webglFramebuffer.length;se++)s.deleteFramebuffer(C.__webglFramebuffer[se]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let se=0;se<C.__webglColorRenderbuffer.length;se++)C.__webglColorRenderbuffer[se]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[se]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ge=b.textures;for(let se=0,Me=ge.length;se<Me;se++){let Te=n.get(ge[se]);Te.__webglTexture&&(s.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(ge[se])}n.remove(b)}let k=0;function K(){k=0}function V(){return k}function ce(b){k=b}function ye(){let b=k;return b>=i.maxTextures&&Ye("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+i.maxTextures),k+=1,b}function Y(b){let C=[];return C.push(b.wrapS),C.push(b.wrapT),C.push(b.wrapR||0),C.push(b.magFilter),C.push(b.minFilter),C.push(b.anisotropy),C.push(b.internalFormat),C.push(b.format),C.push(b.type),C.push(b.generateMipmaps),C.push(b.mipmapsAutoUpdate),C.push(b.premultiplyAlpha),C.push(b.flipY),C.push(b.unpackAlignment),C.push(b.colorSpace),C.join()}function J(b,C){let W=n.get(b);if(b.isVideoTexture&&Xe(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&W.__version!==b.version){let ge=b.image;if(ge===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(W,b,C);return}}else b.isExternalTexture&&(W.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+C)}function ee(b,C){let W=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&W.__version!==b.version){ne(W,b,C);return}else b.isExternalTexture&&(W.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+C)}function xe(b,C){let W=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&W.__version!==b.version){ne(W,b,C);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+C)}function de(b,C){let W=n.get(b);if(b.version>0&&W.__version!==b.version){ie(W,b,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+C)}let ue={[oi]:s.REPEAT,[en]:s.CLAMP_TO_EDGE,[yr]:s.MIRRORED_REPEAT},Ge={[St]:s.NEAREST,[zr]:s.NEAREST_MIPMAP_NEAREST,[Ns]:s.NEAREST_MIPMAP_LINEAR,[wt]:s.LINEAR,[Vr]:s.LINEAR_MIPMAP_NEAREST,[zt]:s.LINEAR_MIPMAP_LINEAR},q={[eA]:s.NEVER,[Ru]:s.ALWAYS,[tA]:s.LESS,[Iu]:s.LEQUAL,[nA]:s.EQUAL,[Tu]:s.GEQUAL,[iA]:s.GREATER,[sA]:s.NOTEQUAL};function re(b,C){if(C.type===qt&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===wt||C.magFilter===Vr||C.magFilter===Ns||C.magFilter===zt||C.minFilter===wt||C.minFilter===Vr||C.minFilter===Ns||C.minFilter===zt)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(b,s.TEXTURE_WRAP_S,ue[C.wrapS]),s.texParameteri(b,s.TEXTURE_WRAP_T,ue[C.wrapT]),(b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY)&&s.texParameteri(b,s.TEXTURE_WRAP_R,ue[C.wrapR]),s.texParameteri(b,s.TEXTURE_MAG_FILTER,Ge[C.magFilter]),s.texParameteri(b,s.TEXTURE_MIN_FILTER,Ge[C.minFilter]),C.compareFunction&&(s.texParameteri(b,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(b,s.TEXTURE_COMPARE_FUNC,q[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===St||C.minFilter!==Ns&&C.minFilter!==zt||C.type===qt&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(b,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function me(b,C){let W=!1;b.__webglInit===void 0&&(b.__webglInit=!0,C.addEventListener("dispose",F),L(C));let ge=C.source,se=d.get(ge);se===void 0&&(se={},d.set(ge,se));let Me=Y(C);if(Me!==b.__cacheKey){se[Me]===void 0&&(se[Me]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),se[Me].usedTimes++;let Te=se[b.__cacheKey];Te!==void 0&&(se[b.__cacheKey].usedTimes--,Te.usedTimes===0&&U(C)),b.__cacheKey=Me,b.__webglTexture=se[Me].texture}return W}function X(b,C,W){return Math.floor(Math.floor(b/W)/C)}function oe(b,C,W,ge){let Me=b.updateRanges;if(Me.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,W,ge,C.data);else{Me.sort((R,O)=>R.start-O.start);let Te=0;for(let R=1;R<Me.length;R++){let O=Me[Te],$=Me[R],_e=O.start+O.count,he=X($.start,C.width,4),Ce=X(O.start,C.width,4);$.start<=_e+1&&he===Ce&&X($.start+$.count-1,C.width,4)===he?O.count=Math.max(O.count,$.start+$.count-O.start):(++Te,Me[Te]=$)}Me.length=Te+1;let ae=t.getParameter(s.UNPACK_ROW_LENGTH),le=t.getParameter(s.UNPACK_SKIP_PIXELS),we=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let R=0,O=Me.length;R<O;R++){let $=Me[R],_e=Math.floor($.start/4),he=Math.ceil($.count/4),Ce=_e%C.width,Ue=Math.floor(_e/C.width),je=he,Ee=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(s.TEXTURE_2D,0,Ce,Ue,je,Ee,W,ge,C.data)}b.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ae),t.pixelStorei(s.UNPACK_SKIP_PIXELS,le),t.pixelStorei(s.UNPACK_SKIP_ROWS,we)}}function ne(b,C,W){let ge=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ge=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ge=s.TEXTURE_3D);let se=me(b,C),Me=C.source;t.bindTexture(ge,b.__webglTexture,s.TEXTURE0+W);let Te=n.get(Me);if(Me.version!==Te.__version||se===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Ee=lt.getPrimaries(lt.workingColorSpace),Qe=C.colorSpace===Mn?null:lt.getPrimaries(C.colorSpace),tt=C.colorSpace===Mn||Ee===Qe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment);let le=y(C.image,!1,i.maxTextureSize);le=Ae(C,le);let we=r.convert(C.format,C.colorSpace),R=r.convert(C.type),O=E(C.internalFormat,we,R,C.normalized,C.colorSpace,C.isVideoTexture);re(ge,C);let $,_e=C.mipmaps,he=C.isVideoTexture!==!0,Ce=Te.__version===void 0||se===!0,Ue=Me.dataReady,je=v(C,le);if(C.isDepthTexture)O=_(C.format===Oi,C.type),Ce&&(he?t.texStorage2D(s.TEXTURE_2D,1,O,le.width,le.height):t.texImage2D(s.TEXTURE_2D,0,O,le.width,le.height,0,we,R,null));else if(C.isDataTexture)if(_e.length>0){he&&Ce&&t.texStorage2D(s.TEXTURE_2D,je,O,_e[0].width,_e[0].height);for(let Ee=0,Qe=_e.length;Ee<Qe;Ee++)$=_e[Ee],he?Ue&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,$.width,$.height,we,R,$.data):t.texImage2D(s.TEXTURE_2D,Ee,O,$.width,$.height,0,we,R,$.data);C.generateMipmaps=!1}else he?(Ce&&t.texStorage2D(s.TEXTURE_2D,je,O,le.width,le.height),Ue&&oe(C,le,we,R)):t.texImage2D(s.TEXTURE_2D,0,O,le.width,le.height,0,we,R,le.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){he&&Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,je,O,_e[0].width,_e[0].height,le.depth);for(let Ee=0,Qe=_e.length;Ee<Qe;Ee++)if($=_e[Ee],C.format!==Bt)if(we!==null)if(he){if(Ue)if(C.layerUpdates.size>0){let tt=Gu($.width,$.height,C.format,C.type);for(let De of C.layerUpdates){let xt=$.data.subarray(De*tt/$.data.BYTES_PER_ELEMENT,(De+1)*tt/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,De,$.width,$.height,1,we,xt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,$.width,$.height,le.depth,we,$.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ee,O,$.width,$.height,le.depth,0,$.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Ue&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,$.width,$.height,le.depth,we,R,$.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Ee,O,$.width,$.height,le.depth,0,we,R,$.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{he&&Ce&&t.texStorage2D(s.TEXTURE_2D,je,O,_e[0].width,_e[0].height);for(let Ee=0,Qe=_e.length;Ee<Qe;Ee++)$=_e[Ee],C.format!==Bt?we!==null?he?Ue&&t.compressedTexSubImage2D(s.TEXTURE_2D,Ee,0,0,$.width,$.height,we,$.data):t.compressedTexImage2D(s.TEXTURE_2D,Ee,O,$.width,$.height,0,$.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Ue&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,$.width,$.height,we,R,$.data):t.texImage2D(s.TEXTURE_2D,Ee,O,$.width,$.height,0,we,R,$.data)}else if(C.isDataArrayTexture)if(he){if(Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,je,O,le.width,le.height,le.depth),Ue)if(C.layerUpdates.size>0){let Ee=Gu(le.width,le.height,C.format,C.type);for(let Qe of C.layerUpdates){let tt=le.data.subarray(Qe*Ee/le.data.BYTES_PER_ELEMENT,(Qe+1)*Ee/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Qe,le.width,le.height,1,we,R,tt)}C.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,we,R,le.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,O,le.width,le.height,le.depth,0,we,R,le.data);else if(C.isData3DTexture)he?(Ce&&t.texStorage3D(s.TEXTURE_3D,je,O,le.width,le.height,le.depth),Ue&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,we,R,le.data)):t.texImage3D(s.TEXTURE_3D,0,O,le.width,le.height,le.depth,0,we,R,le.data);else if(C.isFramebufferTexture){if(Ce)if(he)t.texStorage2D(s.TEXTURE_2D,je,O,le.width,le.height);else{let Ee=le.width,Qe=le.height;for(let tt=0;tt<je;tt++)t.texImage2D(s.TEXTURE_2D,tt,O,Ee,Qe,0,we,R,null),Ee>>=1,Qe>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in s){let Ee=s.canvas;if(Ee.hasAttribute("layoutsubtree")||Ee.setAttribute("layoutsubtree","true"),le.parentNode!==Ee){Ee.appendChild(le),u.add(C),Ee.onpaint=Qe=>{let tt=Qe.changedElements;for(let De of u)tt.includes(De.image)&&(De.needsUpdate=!0)},Ee.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,le);else{let tt=s.RGBA,De=s.RGBA,xt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,tt,De,xt,le)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(_e.length>0){if(he&&Ce){let Ee=Se(_e[0]);t.texStorage2D(s.TEXTURE_2D,je,O,Ee.width,Ee.height)}for(let Ee=0,Qe=_e.length;Ee<Qe;Ee++)$=_e[Ee],he?Ue&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,we,R,$):t.texImage2D(s.TEXTURE_2D,Ee,O,we,R,$);C.generateMipmaps=!1}else if(he){if(Ce){let Ee=Se(le);t.texStorage2D(s.TEXTURE_2D,je,O,Ee.width,Ee.height)}Ue&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we,R,le)}else t.texImage2D(s.TEXTURE_2D,0,O,we,R,le);M(C)&&C.mipmapsAutoUpdate===!0&&x(ge),Te.__version=Me.version,C.onUpdate&&C.onUpdate(C)}b.__version=C.version}function ie(b,C,W){if(C.image.length!==6)return;let ge=me(b,C),se=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,b.__webglTexture,s.TEXTURE0+W);let Me=n.get(se);if(se.version!==Me.__version||ge===!0){t.activeTexture(s.TEXTURE0+W);let Te=lt.getPrimaries(lt.workingColorSpace),ae=C.colorSpace===Mn?null:lt.getPrimaries(C.colorSpace),le=C.colorSpace===Mn||Te===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let we=C.isCompressedTexture||C.image[0].isCompressedTexture,R=C.image[0]&&C.image[0].isDataTexture,O=[];for(let De=0;De<6;De++)!we&&!R?O[De]=y(C.image[De],!0,i.maxCubemapSize):O[De]=R?C.image[De].image:C.image[De],O[De]=Ae(C,O[De]);let $=O[0],_e=r.convert(C.format,C.colorSpace),he=r.convert(C.type),Ce=E(C.internalFormat,_e,he,C.normalized,C.colorSpace),Ue=C.isVideoTexture!==!0,je=Me.__version===void 0||ge===!0,Ee=se.dataReady,Qe=v(C,$);re(s.TEXTURE_CUBE_MAP,C);let tt;if(C.isDepthTexture){if(Ce=_(C.format===Oi,C.type),je)if(Ue)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ce,$.width,$.height);else for(let De=0;De<6;De++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ce,$.width,$.height,0,_e,he,null)}else if(we){Ue&&je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Qe,Ce,$.width,$.height);for(let De=0;De<6;De++){tt=O[De].mipmaps;for(let xt=0;xt<tt.length;xt++){let Ot=tt[xt];C.format!==Bt?_e!==null?Ue?Ee&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,xt,0,0,Ot.width,Ot.height,_e,Ot.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,xt,Ce,Ot.width,Ot.height,0,Ot.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,xt,0,0,Ot.width,Ot.height,_e,he,Ot.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,xt,Ce,Ot.width,Ot.height,0,_e,he,Ot.data)}}}else{if(tt=C.mipmaps,Ue&&je){tt.length>0&&Qe++;let De=Se(O[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Qe,Ce,De.width,De.height)}for(let De=0;De<6;De++)if(R){Ue?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,O[De].width,O[De].height,_e,he,O[De].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ce,O[De].width,O[De].height,0,_e,he,O[De].data);for(let xt=0;xt<tt.length;xt++){let ni=tt[xt].image[De].image;Ue?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,xt+1,0,0,ni.width,ni.height,_e,he,ni.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,xt+1,Ce,ni.width,ni.height,0,_e,he,ni.data)}}else{Ue?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,_e,he,O[De]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ce,_e,he,O[De]);for(let xt=0;xt<tt.length;xt++){let Ot=tt[xt];Ue?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,xt+1,0,0,_e,he,Ot.image[De]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,xt+1,Ce,_e,he,Ot.image[De])}}}M(C)&&C.mipmapsAutoUpdate===!0&&x(s.TEXTURE_CUBE_MAP),Me.__version=se.version,C.onUpdate&&C.onUpdate(C)}b.__version=C.version}function pe(b,C,W,ge,se,Me){let Te=r.convert(W.format,W.colorSpace),ae=r.convert(W.type),le=E(W.internalFormat,Te,ae,W.normalized,W.colorSpace),we=n.get(C),R=n.get(W);if(R.__renderTarget=C,!we.__hasExternalTextures){let O=Math.max(1,C.width>>Me),$=Math.max(1,C.height>>Me);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,Me,le,O,$,C.depth,0,Te,ae,null):t.texImage2D(se,Me,le,O,$,0,Te,ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,b),fe(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,se,R.__webglTexture,0,Ie(C)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ge,se,R.__webglTexture,Me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Re(b,C,W){if(s.bindRenderbuffer(s.RENDERBUFFER,b),C.depthBuffer){let ge=C.depthTexture,se=ge&&ge.isDepthTexture?ge.type:null,Me=_(C.stencilBuffer,se),Te=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;fe(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie(C),Me,C.width,C.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie(C),Me,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Me,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Te,s.RENDERBUFFER,b)}else{let ge=C.textures;for(let se=0;se<ge.length;se++){let Me=ge[se],Te=r.convert(Me.format,Me.colorSpace),ae=r.convert(Me.type),le=E(Me.internalFormat,Te,ae,Me.normalized,Me.colorSpace);fe(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie(C),le,C.width,C.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie(C),le,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,le,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ne(b,C,W){let ge=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,b),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(C.depthTexture);se.__renderTarget=C;let Me=ge?C.depthTexture.image[0]:C.depthTexture.image;(!se.__webglTexture||Me.width!==C.width||Me.height!==C.height)&&(Me.width=C.width,Me.height=C.height,C.depthTexture.needsUpdate=!0),ge?de(C.depthTexture,0):J(C.depthTexture,0);let Te=se.__webglTexture,ae=Ie(C),le=ge?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,we=C.depthTexture.format===Oi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(C.depthTexture.format===Si)fe(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,le,Te,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,we,le,Te,0);else if(C.depthTexture.format===Oi)fe(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,le,Te,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,we,le,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(b){let C=n.get(b),W=b.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==b.depthTexture){let ge=b.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ge){let se=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ge.removeEventListener("dispose",se)};ge.addEventListener("dispose",se),C.__depthDisposeCallback=se}C.__boundDepthTexture=ge}if(b.depthTexture&&!C.__autoAllocateDepthBuffer)if(W)for(let ge=0;ge<6;ge++)Ne(C.__webglFramebuffer[ge],b,ge);else b.texture.mipmaps.length>0?Ne(C.__webglFramebuffer[0],b,0):Ne(C.__webglFramebuffer,b,0);else if(W){C.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[ge]),C.__webglDepthbuffer[ge]===void 0)C.__webglDepthbuffer[ge]=s.createRenderbuffer(),Re(C.__webglDepthbuffer[ge],b,!1);else{let se=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=C.__webglDepthbuffer[ge];s.bindRenderbuffer(s.RENDERBUFFER,Me),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,Me)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),Re(C.__webglDepthbuffer,b,!1);else{let se=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Me),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,Me)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ve(b,C,W){let ge=n.get(b);C!==void 0&&pe(ge.__webglFramebuffer,b,b.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Je(b)}function ot(b){let C=b.texture,W=n.get(b),ge=n.get(C);b.addEventListener("dispose",Q),L(b);let se=b.textures,Me=b.isWebGLCubeRenderTarget===!0,Te=se.length>1;if(Te||(ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture()),ge.__version=C.version,o.memory.textures++),Me){W.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(C.mipmaps.length>0){W.__webglFramebuffer[ae]=[];for(let le=0;le<C.mipmaps.length;le++)W.__webglFramebuffer[ae][le]=s.createFramebuffer()}else W.__webglFramebuffer[ae]=s.createFramebuffer()}else{if(C.mipmaps.length>0){W.__webglFramebuffer=[];for(let ae=0;ae<C.mipmaps.length;ae++)W.__webglFramebuffer[ae]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Te)for(let ae=0,le=se.length;ae<le;ae++){let we=n.get(se[ae]);we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture(),o.memory.textures++)}if(b.samples>0&&fe(b)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ae=0;ae<se.length;ae++){let le=se[ae];W.__webglColorRenderbuffer[ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[ae]);let we=r.convert(le.format,le.colorSpace),R=r.convert(le.type),O=E(le.internalFormat,we,R,le.normalized,le.colorSpace,b.isXRRenderTarget===!0),$=Ie(b);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,O,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,W.__webglColorRenderbuffer[ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),b.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Re(W.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Me){t.bindTexture(s.TEXTURE_CUBE_MAP,ge.__webglTexture),re(s.TEXTURE_CUBE_MAP,C);for(let ae=0;ae<6;ae++)if(C.mipmaps.length>0)for(let le=0;le<C.mipmaps.length;le++)pe(W.__webglFramebuffer[ae][le],b,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,le);else pe(W.__webglFramebuffer[ae],b,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);M(C)?x(s.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ae=0,le=se.length;ae<le;ae++){let we=se[ae],R=n.get(we),O=s.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(O=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(O,R.__webglTexture),re(O,we),pe(W.__webglFramebuffer,b,we,s.COLOR_ATTACHMENT0+ae,O,0),M(we)&&x(O)}t.unbindTexture()}else{let ae=s.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ae=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ae,ge.__webglTexture),re(ae,C),C.mipmaps.length>0)for(let le=0;le<C.mipmaps.length;le++)pe(W.__webglFramebuffer[le],b,C,s.COLOR_ATTACHMENT0,ae,le);else pe(W.__webglFramebuffer,b,C,s.COLOR_ATTACHMENT0,ae,0);M(C)?x(ae):C.mipmaps.length>0&&s.texParameteri(ae,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Je(b)}function T(b){let C=b.textures;for(let W=0,ge=C.length;W<ge;W++){let se=C[W];if(M(se)&&se.mipmapsAutoUpdate===!0){let Me=S(b),Te=n.get(se).__webglTexture;t.bindTexture(Me,Te),x(Me),t.unbindTexture()}}}let be=[];function Pe(b){if(b.samples>0){if(fe(b)===!1){let C=b.textures,W=b.width,ge=b.height,se=s.COLOR_BUFFER_BIT,Me=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=n.get(b),ae=C.length>1;if(ae)for(let we=0;we<C.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let we=0;we<C.length;we++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let R=n.get(C[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,R,0)}s.blitFramebuffer(0,0,W,ge,0,0,W,ge,se,s.NEAREST),l===!0&&(be.length=0,be.push(s.COLOR_ATTACHMENT0+we),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&be.push(Me),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ae)for(let we=0;we<C.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let R=n.get(C[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,R,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let C=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function Ie(b){return Math.min(i.maxSamples,b.samples)}function fe(b){let C=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Xe(b){let C=o.render.frame;h.get(b)!==C&&(h.set(b,C),b.update())}function Ae(b,C){let W=b.colorSpace,ge=b.format,se=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||W!==Wt&&W!==Mn&&(lt.getTransfer(W)===Et?(ge!==Bt||se!==et)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",W)),C}function Se(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=ye,this.resetTextureUnits=K,this.getTextureUnits=V,this.setTextureUnits=ce,this.setTexture2D=J,this.setTexture2DArray=ee,this.setTexture3D=xe,this.setTextureCube=de,this.rebindTextures=Ve,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=fe,this.dispose=P}function xM(s,e){function t(n,i=Mn){let r,o=lt.getTransfer(i);if(n===et)return s.UNSIGNED_BYTE;if(n===Ac)return s.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wr)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ui)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Su)return s.BYTE;if(n===Cu)return s.SHORT;if(n===Ni)return s.UNSIGNED_SHORT;if(n===pc)return s.INT;if(n===Rn)return s.UNSIGNED_INT;if(n===qt)return s.FLOAT;if(n===Rt)return s.HALF_FLOAT;if(n===wu)return s.ALPHA;if(n===ci)return s.RGB;if(n===Bt)return s.RGBA;if(n===Si)return s.DEPTH_COMPONENT;if(n===Oi)return s.DEPTH_STENCIL;if(n===hi)return s.RED;if(n===gc)return s.RED_INTEGER;if(n===cn)return s.RG;if(n===_c)return s.RG_INTEGER;if(n===xc)return s.RGBA_INTEGER;if(n===as||n===ki||n===Ia||n===Gi)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===as)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ki)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gi)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===as)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ki)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gi)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kr||n===yc||n===ls||n===Os)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ls)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Os)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qr||n===ks||n===Gs||n===Xr||n===Yr||n===Qs||n===Jr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qr||n===ks)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gs)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xr)return r.COMPRESSED_R11_EAC;if(n===Yr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qs)return r.COMPRESSED_RG11_EAC;if(n===Jr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qi||n===Ec||n===vc||n===Mc||n===cs||n===Sc||n===Cc||n===wc||n===bc||n===Ic||n===Tc||n===Rc||n===Bc||n===Dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qi)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ec)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cs)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hs||n===Lc||n===Zr)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hs)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$r||n===jr||n===Hs||n===eo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$r)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var yM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,EM=`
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

}`,ef=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new la(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mn({vertexShader:yM,fragmentShader:EM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tf=class extends ai{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,g=typeof XRWebGLBinding<"u",A=new ef,m={},y=t.getContextAttributes(),M=null,x=null,S=[],E=[],_=new ve,v=null,L=null,B=new kt;B.viewport=new ht;let F=new kt;F.viewport=new ht;let Q=[B,F],z=new hc,I=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=S[Y];return J===void 0&&(J=new br,S[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=S[Y];return J===void 0&&(J=new br,S[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=S[Y];return J===void 0&&(J=new br,S[Y]=J),J.getHandSpace()};function D(Y){let J=E.indexOf(Y.inputSource);if(J===-1)return;let ee=S[J];ee!==void 0&&(ee.update(Y.inputSource,Y.frame,c||o),ee.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",H);for(let Y=0;Y<S.length;Y++){let J=E[Y];J!==null&&(E[Y]=null,S[Y].disconnect(J))}I=null,P=null,A.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(M),d=null,f=null,u=null,i=null,x=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(_.width,_.height,!1),L!==null){let Y=L.camera;Y.fov=L.fov,Y.zoom=L.zoom,Y.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",U),i.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(_),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,xe=null,de=null;y.depth&&(de=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=y.stencil?Oi:Si,xe=y.stencil?Us:Rn);let ue={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ue),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Kt(f.textureWidth,f.textureHeight,{format:Bt,type:et,depthTexture:new jn(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ee={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Kt(d.framebufferWidth,d.framebufferHeight,{format:Bt,type:et,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ye.setContext(i),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function H(Y){for(let J=0;J<Y.removed.length;J++){let ee=Y.removed[J],xe=E.indexOf(ee);xe>=0&&(E[xe]=null,S[xe].disconnect(ee))}for(let J=0;J<Y.added.length;J++){let ee=Y.added[J],xe=E.indexOf(ee);if(xe===-1){for(let ue=0;ue<S.length;ue++)if(ue>=E.length){E.push(ee),xe=ue;break}else if(E[ue]===null){E[ue]=ee,xe=ue;break}if(xe===-1)break}let de=S[xe];de&&de.connect(ee)}}function k(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let J=Y.near,ee=Y.far;A.texture!==null&&(A.depthNear>0&&(J=A.depthNear),A.depthFar>0&&(ee=A.depthFar)),z.near=F.near=B.near=J,z.far=F.far=B.far=ee,(I!==z.near||P!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),I=z.near,P=z.far),z.layers.mask=Y.layers.mask|6,B.layers.mask=z.layers.mask&-5,F.layers.mask=z.layers.mask&-3;let xe=Y.parent,de=z.cameras;k(z,xe);for(let ue=0;ue<de.length;ue++)k(de[ue],xe);z.projectionMatrix.copy(B.projectionMatrix),z.projectionMatrixInverse.copy(B.projectionMatrixInverse),L===null&&Y.isPerspectiveCamera&&(L={camera:Y,fov:Y.fov,zoom:Y.zoom}),K(Y,z,xe)};function K(Y,J,ee){ee===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(ee.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Rs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(z)},this.getCameraTexture=function(Y){return m[Y]};let V=null;function ce(Y,J){if(h=J.getViewerPose(c||o),p=J,h!==null){let ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let xe=!1;ee.length!==z.cameras.length&&(z.cameras.length=0,xe=!0);for(let q=0;q<ee.length;q++){let re=ee[q],me=null;if(d!==null)me=d.getViewport(re);else{let oe=u.getViewSubImage(f,re);me=oe.viewport,q===0&&(e.setRenderTargetTextures(x,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(x))}let X=Q[q];X===void 0&&(X=new kt,X.layers.enable(q),X.viewport=new ht,Q[q]=X),X.matrix.fromArray(re.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(re.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(me.x,me.y,me.width,me.height),q===0&&(z.matrix.copy(X.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),xe===!0&&z.cameras.push(X)}let de=i.enabledFeatures;if(de&&de.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let q=u.getDepthInformation(ee[0]);q&&q.isValid&&q.texture&&A.init(q,i.renderState)}if(de&&de.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let q=0;q<ee.length;q++){let re=ee[q].camera;if(re){let me=m[re];me||(me=new la,m[re]=me);let X=u.getCameraImage(re);me.sourceTexture=X}}}}for(let ee=0;ee<S.length;ee++){let xe=E[ee],de=S[ee];xe!==null&&de!==void 0&&de.update(xe,J,c||o)}V&&V(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}let ye=new OA;ye.setAnimationLoop(ce),this.setAnimationLoop=function(Y){V=Y},this.dispose=function(){}}},vM=new ze,XA=new st;XA.set(-1,0,0,0,1,0,0,0,1);function MM(s,e){function t(A,m){A.matrixAutoUpdate===!0&&A.updateMatrix(),m.value.copy(A.matrix)}function n(A,m){m.color.getRGB(A.fogColor.value,Uu(s)),m.isFog?(A.fogNear.value=m.near,A.fogFar.value=m.far):m.isFogExp2&&(A.fogDensity.value=m.density)}function i(A,m,y,M,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(A,m):m.isMeshLambertMaterial?(r(A,m),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(A,m),u(A,m)):m.isMeshPhongMaterial?(r(A,m),h(A,m),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(A,m),f(A,m),m.isMeshPhysicalMaterial&&d(A,m,x)):m.isMeshMatcapMaterial?(r(A,m),p(A,m)):m.isMeshDepthMaterial?r(A,m):m.isMeshDistanceMaterial?(r(A,m),g(A,m)):m.isMeshNormalMaterial?r(A,m):m.isLineBasicMaterial?(o(A,m),m.isLineDashedMaterial&&a(A,m)):m.isPointsMaterial?l(A,m,y,M):m.isSpriteMaterial?c(A,m):m.isShadowMaterial?(A.color.value.copy(m.color),A.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(A,m){A.opacity.value=m.opacity,m.color&&A.diffuse.value.copy(m.color),m.emissive&&A.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(A.map.value=m.map,t(m.map,A.mapTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,t(m.alphaMap,A.alphaMapTransform)),m.bumpMap&&(A.bumpMap.value=m.bumpMap,t(m.bumpMap,A.bumpMapTransform),A.bumpScale.value=m.bumpScale,m.side===tn&&(A.bumpScale.value*=-1)),m.normalMap&&(A.normalMap.value=m.normalMap,t(m.normalMap,A.normalMapTransform),A.normalScale.value.copy(m.normalScale),m.side===tn&&A.normalScale.value.negate()),m.displacementMap&&(A.displacementMap.value=m.displacementMap,t(m.displacementMap,A.displacementMapTransform),A.displacementScale.value=m.displacementScale,A.displacementBias.value=m.displacementBias),m.emissiveMap&&(A.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,A.emissiveMapTransform)),m.specularMap&&(A.specularMap.value=m.specularMap,t(m.specularMap,A.specularMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest);let y=e.get(m),M=y.envMap,x=y.envMapRotation;M&&(A.envMap.value=M,A.envMapRotation.value.setFromMatrix4(vM.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&A.envMapRotation.value.premultiply(XA),A.reflectivity.value=m.reflectivity,A.ior.value=m.ior,A.refractionRatio.value=m.refractionRatio),m.lightMap&&(A.lightMap.value=m.lightMap,A.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,A.lightMapTransform)),m.aoMap&&(A.aoMap.value=m.aoMap,A.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,A.aoMapTransform))}function o(A,m){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,m.map&&(A.map.value=m.map,t(m.map,A.mapTransform))}function a(A,m){A.dashSize.value=m.dashSize,A.totalSize.value=m.dashSize+m.gapSize,A.scale.value=m.scale}function l(A,m,y,M){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,A.size.value=m.size*y,A.scale.value=M*.5,m.map&&(A.map.value=m.map,t(m.map,A.uvTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,t(m.alphaMap,A.alphaMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest)}function c(A,m){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,A.rotation.value=m.rotation,m.map&&(A.map.value=m.map,t(m.map,A.mapTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,t(m.alphaMap,A.alphaMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest)}function h(A,m){A.specular.value.copy(m.specular),A.shininess.value=Math.max(m.shininess,1e-4)}function u(A,m){m.gradientMap&&(A.gradientMap.value=m.gradientMap)}function f(A,m){A.metalness.value=m.metalness,m.metalnessMap&&(A.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,A.metalnessMapTransform)),A.roughness.value=m.roughness,m.roughnessMap&&(A.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,A.roughnessMapTransform)),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)}function d(A,m,y){A.ior.value=m.ior,m.diffuseRoughness>0&&(A.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(A.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,A.diffuseRoughnessMapTransform))),m.sheen>0&&(A.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),A.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(A.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,A.sheenColorMapTransform)),m.sheenRoughnessMap&&(A.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,A.sheenRoughnessMapTransform))),m.clearcoat>0&&(A.clearcoat.value=m.clearcoat,A.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(A.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,A.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(A.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&A.clearcoatNormalScale.value.negate())),m.dispersion>0&&(A.dispersion.value=m.dispersion),m.retroreflectivity>0&&(A.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(A.iridescence.value=m.iridescence,A.iridescenceIOR.value=m.iridescenceIOR,A.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,A.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(A.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,A.iridescenceMapTransform)),m.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),m.transmission>0&&(A.transmission.value=m.transmission,A.transmissionSamplerMap.value=y.texture,A.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(A.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,A.transmissionMapTransform)),A.thickness.value=m.thickness,m.thicknessMap&&(A.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=m.attenuationDistance,A.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(A.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(A.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=m.specularIntensity,A.specularColor.value.copy(m.specularColor),m.specularColorMap&&(A.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,A.specularColorMapTransform)),m.specularIntensityMap&&(A.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,A.specularIntensityMapTransform))}function p(A,m){m.matcap&&(A.matcap.value=m.matcap)}function g(A,m){let y=e.get(m).light;A.referencePosition.value.setFromMatrixPosition(y.matrixWorld),A.nearDistance.value=y.shadow.camera.near,A.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function SM(s,e,t,n){let i={},r={};function o(y,M){let x=M.program;n.uniformBlockBinding(y,x,i[y.id])}function a(y,M){let x=i[y.id];x===void 0&&(p(y),x=l(y),i[y.id]=x,y.addEventListener("dispose",A));let S=M.program;n.updateUBOMapping(y,S);let E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let M=s.createBuffer(),x=y.__size,S=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,x,S),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(y){let M=i[y.id],x=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let E=0,_=x.length;E<_;E++){let v=x[E];if(Array.isArray(v))for(let L=0,B=v.length;L<B;L++)h(v[L],E,L,S);else h(v,E,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,M,x,S){if(f(y,M,x,S)===!0){let E=y.__offset,_=y.value;if(Array.isArray(_)){let v=0;for(let L=0;L<_.length;L++){let B=_[L],F=g(B,!0);u(B,y.__data,v),v+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,y.__data)}}function u(y,M,x){typeof y=="number"||typeof y=="boolean"?M[x]=y:y.isMatrix3?(M[x]=y.elements[0],M[x+1]=y.elements[1],M[x+2]=y.elements[2],M[x+3]=0,M[x+4]=y.elements[3],M[x+5]=y.elements[4],M[x+6]=y.elements[5],M[x+7]=0,M[x+8]=y.elements[6],M[x+9]=y.elements[7],M[x+10]=y.elements[8],M[x+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-x),x):y.toArray(M,x)}function f(y,M,x,S){let E=y.value,_=M+"_"+x;if(Array.isArray(E)){S[_]===void 0&&(S[_]=[]);let v=S[_],L=!1;for(let B=0;B<E.length;B++)d(E[B],v,B)===!0&&(L=!0);return L}return d(E,S,_)}function d(y,M,x){if(M[x]===void 0)return typeof y=="number"||typeof y=="boolean"?M[x]=y:ArrayBuffer.isView(y)?M[x]=y.slice():M[x]=y.clone(),!0;{let S=M[x];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return M[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let M=y.uniforms,x=0,S=16;for(let _=0,v=M.length;_<v;_++){let L=Array.isArray(M[_])?M[_]:[M[_]];for(let B=0,F=L.length;B<F;B++){let Q=L[B],z=Array.isArray(Q.value)?Q.value:[Q.value],I=Array.isArray(M[_])||Array.isArray(Q.value),P=x;for(let U=0,H=z.length;U<H;U++){let k=z[U],K=g(k,I),V=x%S,ce=V%K.boundary,ye=V+ce;x+=ce,ye!==0&&S-ye<K.storage&&(x+=S-ye),U===0&&(P=x),x+=K.storage}let D=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new D((x-P)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=P}}let E=x%S;return E>0&&(x+=S-E),y.__size=x,y.__cache={},this}function g(y,M){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function A(y){let M=y.target;M.removeEventListener("dispose",A),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:m}}var CM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function wM(){return ui===null&&(ui=new $n(CM,16,16,cn,Rt),ui.name="DFG_LUT",ui.minFilter=wt,ui.magFilter=wt,ui.wrapS=en,ui.wrapT=en,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var Oc=class{constructor(e={}){let{canvas:t=rA(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=et}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=d,A=new Set([xc,_c,gc]),m=new Set([et,Rn,Ni,Us,Ac,mc]),y=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,E=null,_=[],v=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,F=!1,Q=null,z=null,I=null,P=null;this._outputColorSpace=mt;let D=0,U=0,H=null,k=-1,K=null,V=new ht,ce=new ht,ye=null,Y=new Be(0),J=0,ee=t.width,xe=t.height,de=1,ue=null,Ge=null,q=new ht(0,0,ee,xe),re=new ht(0,0,ee,xe),me=!1,X=new is,oe=new Kl,ne=!1,ie=!1,pe=new ze,Re=new N,Ne=new ht,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function ot(){return H===null?de:1}let T=n;function be(w,G){return t.getContext(w,G)}let Pe,Ie,fe,Xe,Ae,Se,b,C,W,ge,se,Me,Te,ae,le,we,R,O,$,_e,he,Ce,Ue;try{let w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",De,!1),T===null){let G="webgl2";if(T=be(G,w),T===null)throw be(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(w){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",De,!1),nt("WebGLRenderer: "+w.message),w}function je(){Pe=new UE(T),Pe.init(),he=new xM(T,Pe),Ie=new wE(T,Pe,e,he),fe=new gM(T,Pe),Ie.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),z=T.createFramebuffer(),I=T.createFramebuffer(),P=T.createFramebuffer(),Xe=new GE(T),Ae=new iM,Se=new _M(T,Pe,fe,Ae,Ie,he,Xe),b=new NE(B),C=new H_(T),Ce=new SE(T,C),W=new OE(T,C,Xe,Ce),ge=new HE(T,W,C,Ce,Xe),O=new QE(T,Ie,Se),le=new bE(Ae),se=new nM(B,b,Pe,Ie,Ce,le),Me=new MM(B,Ae),Te=new rM,ae=new uM(Pe),R=new ME(B,b,fe,ge,p,l),we=new mM(B,ge,Ie),Ue=new SM(T,Xe,Ie,fe),$=new CE(T,Pe,Xe),_e=new kE(T,Pe,Xe),Xe.programs=se.programs,B.capabilities=Ie,B.extensions=Pe,B.properties=Ae,B.renderLists=Te,B.shadowMap=we,B.state=fe,B.info=Xe}g!==et&&(L=new VE(g,t.width,t.height,a,i,r));let Ee=new tf(B,T);this.xr=Ee,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let w=Pe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Pe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(w){w!==void 0&&(de=w,this.setSize(ee,xe,!1))},this.getSize=function(w){return w.set(ee,xe)},this.setSize=function(w,G,te=!0){if(Ee.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=w,xe=G,t.width=Math.floor(w*de),t.height=Math.floor(G*de),te===!0&&(t.style.width=w+"px",t.style.height=G+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(ee*de,xe*de).floor()},this.setDrawingBufferSize=function(w,G,te){ee=w,xe=G,de=te,t.width=Math.floor(w*te),t.height=Math.floor(G*te),this.setViewport(0,0,w,G)},this.setEffects=function(w){if(g===et){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let G=0;G<w.length;G++)if(w[G].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(V)},this.getViewport=function(w){return w.copy(q)},this.setViewport=function(w,G,te,Z){w.isVector4?q.set(w.x,w.y,w.z,w.w):q.set(w,G,te,Z),fe.viewport(V.copy(q).multiplyScalar(ot()).round())},this.getScissor=function(w){return w.copy(re)},this.setScissor=function(w,G,te,Z){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,G,te,Z),fe.scissor(ce.copy(re).multiplyScalar(ot()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(w){fe.setScissorTest(me=w)},this.setOpaqueSort=function(w){ue=w},this.setTransparentSort=function(w){Ge=w},this.getClearColor=function(w){return w.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,te=!0){let Z=0;if(w){let j=!1;if(H!==null){let Le=H.texture.format;j=A.has(Le)}if(j){let Le=H.texture.type,He=m.has(Le),Fe=R.getClearColor(),Oe=R.getClearAlpha(),We=Fe.r,at=Fe.g,pt=Fe.b;He?(y[0]=We,y[1]=at,y[2]=pt,y[3]=Oe,T.clearBufferuiv(T.COLOR,0,y)):(M[0]=We,M[1]=at,M[2]=pt,M[3]=Oe,T.clearBufferiv(T.COLOR,0,M))}else Z|=T.COLOR_BUFFER_BIT}G&&(Z|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Z|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&T.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),Q=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",De,!1),R.dispose(),Te.dispose(),ae.dispose(),Se.dispose(),Ae.dispose(),b.dispose(),ge.dispose(),W.dispose(),Ce.dispose(),Ue.dispose(),se.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Va),Ee.removeEventListener("sessionend",Co),Vn.stop()};function Qe(w){w.preventDefault(),Xo("WebGLRenderer: Context Lost."),F=!0}function tt(){Xo("WebGLRenderer: Context Restored."),F=!1;let w=Xe.autoReset,G=we.enabled,te=we.autoUpdate,Z=we.needsUpdate,j=we.type;je(),Xe.autoReset=w,we.enabled=G,we.autoUpdate=te,we.needsUpdate=Z,we.type=j}function De(w){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function xt(w){let G=w.target;G.removeEventListener("dispose",xt),Ot(G)}function Ot(w){ni(w),Ae.remove(w)}function ni(w){let G=Ae.get(w).programs;G!==void 0&&(G.forEach(function(te){se.releaseProgram(te)}),w.isShaderMaterial&&se.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,te,Z,j,Le){G===null&&(G=Je);let He=j.isMesh&&j.matrixWorld.determinantAffine()<0,Fe=lh(w,G,te,Z,j);fe.setMaterial(Z,He);let Oe=te.index,We=1;if(Z.wireframe===!0){if(Oe=W.getWireframeAttribute(te),Oe===void 0)return;We=2}let at=te.drawRange,pt=te.attributes.position,Ke=at.start*We,At=(at.start+at.count)*We;Le!==null&&(Ke=Math.max(Ke,Le.start*We),At=Math.min(At,(Le.start+Le.count)*We)),Oe!==null?(Ke=Math.max(Ke,0),At=Math.min(At,Oe.count)):pt!=null&&(Ke=Math.max(Ke,0),At=Math.min(At,pt.count));let Gt=At-Ke;if(Gt<0||Gt===1/0)return;Ce.setup(j,Z,Fe,te,Oe);let Tt,bt=$;if(Oe!==null&&(Tt=C.get(Oe),bt=_e,bt.setIndex(Tt)),j.isMesh)Z.wireframe===!0?(fe.setLineWidth(Z.wireframeLinewidth*ot()),bt.setMode(T.LINES)):bt.setMode(T.TRIANGLES);else if(j.isLine){let nn=Z.linewidth;nn===void 0&&(nn=1),fe.setLineWidth(nn*ot()),j.isLineSegments?bt.setMode(T.LINES):j.isLineLoop?bt.setMode(T.LINE_LOOP):bt.setMode(T.LINE_STRIP)}else j.isPoints?bt.setMode(T.POINTS):j.isSprite&&bt.setMode(T.TRIANGLES);if(j.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))bt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let nn=j._multiDrawStarts,qe=j._multiDrawCounts,fn=j._multiDrawCount,yt=Oe?C.get(Oe).bytesPerElement:1,_s=Ae.get(Z).currentProgram.getUniforms();for(let sn=0;sn<fn;sn++)_s.setValue(T,"_gl_DrawID",sn),bt.render(nn[sn]/yt,qe[sn])}else if(j.isInstancedMesh)bt.renderInstances(Ke,Gt,j.count);else if(te.isInstancedBufferGeometry){let nn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,qe=Math.min(te.instanceCount,nn);bt.renderInstances(Ke,Gt,qe)}else bt.render(Ke,Gt)};function za(w,G,te,Z){Q!==null&&w.isNodeMaterial&&Q.setObject(Z,w),ne===!0&&le.setState(w,te,!1),w.transparent===!0&&w.side===ln&&w.forceSinglePass===!1?(w.side=tn,w.needsUpdate=!0,Wi(w,G,Z),w.side=Gn,w.needsUpdate=!0,Wi(w,G,Z),w.side=ln):Wi(w,G,Z)}this.compile=function(w,G,te=null){te===null&&(te=w),Q!==null&&Q.renderStart(w,G,te),E=ae.get(te),E.init(G),v.push(E),te.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),w!==te&&w.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),Q!==null&&Q.updateLights(E.state.lightsArray),ie=this.localClippingEnabled,ne=le.init(this.clippingPlanes,ie),ne===!0&&le.setGlobalState(this.clippingPlanes,G),Q!==null&&we.render(E.state.shadowsArray,te,G);let Z=new Set;return w.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Le=j.material;if(Le)if(Array.isArray(Le))for(let He=0;He<Le.length;He++){let Fe=Le[He];za(Fe,te,G,j),Z.add(Fe)}else za(Le,te,G,j),Z.add(Le)}),E=v.pop(),Q!==null&&Q.renderEnd(),Z},this.compileAsync=function(w,G,te=null){let Z=this.compile(w,G,te);return new Promise(j=>{function Le(){if(Z.forEach(function(He){let Oe=Ae.get(He).currentProgram;(Oe===void 0||Oe.isReady())&&Z.delete(He)}),Z.size===0){j(w);return}setTimeout(Le,10)}Pe.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Mo=null;function So(w){Mo&&Mo(w)}function Va(){Vn.stop()}function Co(){Vn.start()}let Vn=new OA;Vn.setAnimationLoop(So),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(w){Mo=w,Ee.setAnimationLoop(w),w===null?Vn.stop():Vn.start()},Ee.addEventListener("sessionstart",Va),Ee.addEventListener("sessionend",Co),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;Q!==null&&Q.renderStart(w,G);let te=Ee.enabled===!0&&Ee.isPresenting===!0,Z=L!==null&&(H===null||te)&&L.begin(B,H);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(G),G=Ee.getCamera()),w.isScene===!0&&w.onBeforeRender(B,w,G,H),E=ae.get(w,v.length),E.init(G),E.state.textureUnits=Se.getTextureUnits(),v.push(E),pe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?oe.setFromArrayCamera(G):X.setFromProjectionMatrix(pe,Un,G.reversedDepth),ie=this.localClippingEnabled,ne=le.init(this.clippingPlanes,ie),S=Te.get(w,_.length),S.init(),_.push(S),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let He=B.xr.getDepthSensingMesh();He!==null&&Zs(He,G,-1/0,B.sortObjects)}Zs(w,G,0,B.sortObjects),S.finish(),Q!==null&&Q.updateLights(E.state.lightsArray),B.sortObjects===!0&&S.sort(ue,Ge),Ve=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Ve&&R.addToRenderList(S,w),this.info.autoReset===!0&&this.info.reset(),ne===!0&&le.beginShadows();let j=E.state.shadowsArray;if(we.render(j,w,G),ne===!0&&le.endShadows(),(Z&&L.hasRenderPass())===!1){let He=S.opaque,Fe=S.transmissive;if(E.setupLights(),G.isArrayCamera){let Oe=G.cameras;if(Fe.length>0)for(let We=0,at=Oe.length;We<at;We++){let pt=Oe[We];Wa(He,Fe,w,pt)}Ve&&R.render(w);for(let We=0,at=Oe.length;We<at;We++){let pt=Oe[We];$s(S,w,pt,pt.viewport)}}else Fe.length>0&&Wa(He,Fe,w,G),Ve&&R.render(w),$s(S,w,G)}H!==null&&U===0&&(Se.updateMultisampleRenderTarget(H),Se.updateRenderTargetMipmap(H)),Z&&L.end(B),w.isScene===!0&&w.onAfterRender(B,w,G),Ce.resetDefaultState(),k=-1,K=null,v.pop(),v.length>0?(E=v[v.length-1],Se.setTextureUnits(E.state.textureUnits),ne===!0&&le.setGlobalState(B.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,Q!==null&&Q.renderEnd()};function Zs(w,G,te,Z){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)te=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let He=G.isArrayCamera?oe:X;if(!w.frustumCulled||w.intersectsFrustum(He)){Z&&Ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(pe);let Fe=ge.update(w),Oe=w.material;Oe.visible&&S.push(w,Fe,Oe,te,Ne.z,null,G)}}else if(w.isMesh||w.isLine||w.isPoints){let He=G.isArrayCamera?oe:X;if(!w.frustumCulled||w.intersectsFrustum(He)){let Fe=ge.update(w),Oe=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ne.copy(w.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ne.copy(Fe.boundingSphere.center)),Ne.applyMatrix4(w.matrixWorld).applyMatrix4(pe)),Array.isArray(Oe)){let We=Fe.groups;for(let at=0,pt=We.length;at<pt;at++){let Ke=We[at],At=Oe[Ke.materialIndex];At&&At.visible&&S.push(w,Fe,At,te,Ne.z,Ke,G)}}else Oe.visible&&S.push(w,Fe,Oe,te,Ne.z,null,G)}}}let Le=w.children;for(let He=0,Fe=Le.length;He<Fe;He++)Zs(Le[He],G,te,Z)}function $s(w,G,te,Z){let{opaque:j,transmissive:Le,transparent:He}=w;E.setupLightsView(te),ne===!0&&le.setGlobalState(B.clippingPlanes,te),Z&&fe.viewport(V.copy(Z)),j.length>0&&Wn(j,G,te),Le.length>0&&Wn(Le,G,te),He.length>0&&Wn(He,G,te),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Wa(w,G,te,Z){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Z.id]===void 0){let Ke=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Z.id]=new Kt(1,1,{generateMipmaps:!0,type:Ke?Rt:et,minFilter:zt,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let Le=E.state.transmissionRenderTarget[Z.id],He=Z.viewport||V;Le.setSize(He.z*B.transmissionResolutionScale,He.w*B.transmissionResolutionScale);let Fe=B.getRenderTarget(),Oe=B.getActiveCubeFace(),We=B.getActiveMipmapLevel();B.setRenderTarget(Le),B.getClearColor(Y),J=B.getClearAlpha(),J<1&&B.setClearColor(16777215,.5),B.clear(),Ve&&R.render(te);let at=B.toneMapping;B.toneMapping=Qn;let pt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),E.setupLightsView(Z),ne===!0&&le.setGlobalState(B.clippingPlanes,Z),Wn(w,te,Z),Se.updateMultisampleRenderTarget(Le),Se.updateRenderTargetMipmap(Le),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let At=0,Gt=G.length;At<Gt;At++){let Tt=G[At],{object:bt,geometry:nn,material:qe,group:fn}=Tt;if(qe.side===ln&&bt.layers.test(Z.layers)){let yt=qe.side;qe.side=tn,qe.needsUpdate=!0,ii(bt,te,Z,nn,qe,fn),qe.side=yt,qe.needsUpdate=!0,Ke=!0}}Ke===!0&&(Se.updateMultisampleRenderTarget(Le),Se.updateRenderTargetMipmap(Le))}B.setRenderTarget(Fe,Oe,We),B.setClearColor(Y,J),pt!==void 0&&(Z.viewport=pt),B.toneMapping=at}function Wn(w,G,te){let Z=G.isScene===!0?G.overrideMaterial:null;for(let j=0,Le=w.length;j<Le;j++){let He=w[j],{object:Fe,geometry:Oe,group:We}=He,at=He.material;at.allowOverride===!0&&Z!==null&&(at=Z),Fe.layers.test(te.layers)&&ii(Fe,G,te,Oe,at,We)}}function ii(w,G,te,Z,j,Le){Q!==null&&j.isNodeMaterial&&Q.setObject(w,j),w.onBeforeRender(B,G,te,Z,j,Le),w.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),j.onBeforeRender(B,G,te,Z,w,Le),j.transparent===!0&&j.side===ln&&j.forceSinglePass===!1?(j.side=tn,j.needsUpdate=!0,B.renderBufferDirect(te,G,Z,j,w,Le),j.side=Gn,j.needsUpdate=!0,B.renderBufferDirect(te,G,Z,j,w,Le),j.side=ln):B.renderBufferDirect(te,G,Z,j,w,Le),w.onAfterRender(B,G,te,Z,j,Le)}function Kn(w){let G=0;for(let te of w)te.texture!==null&&G++;return G}function Wi(w,G,te){G.isScene!==!0&&(G=Je);let Z=Ae.get(w),j=E.state.lights,Le=E.state.shadowsArray,He=j.state.version,Fe=se.getParameters(w,j.state,Le,G,te,E.state.lightProbeGridArray),Oe=se.getProgramCacheKey(Fe),We=Z.programs;Z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;let at=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Z.envMap=b.get(w.envMap||Z.environment,at),Z.envMapRotation=Z.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,We===void 0&&(w.addEventListener("dispose",xt),We=new Map,Z.programs=We,Z.programVariants=new Map);let pt=We.get(Oe);if(pt!==void 0){if(Z.currentProgram===pt&&Z.lightsStateVersion===He)return Ka(w,Fe),pt}else Fe.uniforms=se.getUniforms(w),Q!==null&&w.isNodeMaterial&&Q.build(w,te,Fe),w.onBeforeCompile(Fe,B),pt=se.acquireProgram(Fe,Oe),We.set(Oe,pt),Z.uniforms=Fe.uniforms;let Ke=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ke.clippingPlanes=le.uniform),Ka(w,Fe),Z.needsLights=qa(w),Z.lightsStateVersion=He,Z.needsLights&&(Ke.ambientLightColor.value=j.state.ambient,Ke.lightProbe.value=j.state.probe,Ke.sunLights.value=j.state.sun,Ke.sunLightShadows.value=j.state.sunShadow,Ke.directionalLights.value=j.state.directional,Ke.directionalLightShadows.value=j.state.directionalShadow,Ke.spotLights.value=j.state.spot,Ke.spotLightShadows.value=j.state.spotShadow,Ke.rectAreaLights.value=j.state.rectArea,Ke.ltc_1.value=j.state.rectAreaLTC1,Ke.ltc_2.value=j.state.rectAreaLTC2,Ke.pointLights.value=j.state.point,Ke.pointLightShadows.value=j.state.pointShadow,Ke.hemisphereLights.value=j.state.hemi,Ke.sunShadowMatrix.value=j.state.sunShadowMatrix,Ke.sunShadowCascade.value=j.state.sunShadowCascade,Ke.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ke.spotLightMatrix.value=j.state.spotLightMatrix,Ke.spotLightMap.value=j.state.spotLightMap,Ke.pointShadowMatrix.value=j.state.pointShadowMatrix),Z.numLightProbeGrids=Kn(E.state.lightProbeGridArray),Z.currentProgram=pt,Z.uniformsList=null,pt}function wo(w,G,te,Z,j){let Le=Ae.get(w),He=Le.currentProgram.id+","+Z+","+j,Fe=Le.programVariants.get(He);return Fe===void 0?(Fe=Wi(w,G,te),Le.programVariants.set(He,Fe)):(Le.currentProgram=Fe,Le.uniformsList=null,Le.outputColorSpace=Z,Le.toneMapping=j),Fe}function js(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=no.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function Ka(w,G){let te=Ae.get(w);te.outputColorSpace=G.outputColorSpace,te.batching=G.batching,te.batchingColor=G.batchingColor,te.instancing=G.instancing,te.instancingColor=G.instancingColor,te.instancingMorph=G.instancingMorph,te.skinning=G.skinning,te.morphTargets=G.morphTargets,te.morphNormals=G.morphNormals,te.morphColors=G.morphColors,te.morphTargetsCount=G.morphTargetsCount,te.numClippingPlanes=G.numClippingPlanes,te.numIntersection=G.numClipIntersection,te.vertexAlphas=G.vertexAlphas,te.vertexTangents=G.vertexTangents,te.toneMapping=G.toneMapping}function lh(w,G,te,Z,j){G.isScene!==!0&&(G=Je),Se.resetTextureUnits();let Le=G.fog,He=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,Fe=H===null?B.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:lt.workingColorSpace,Oe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,We=b.get(Z.envMap||He,Oe),at=Z.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pt=!!te.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ke=!!te.morphAttributes.position,At=!!te.morphAttributes.normal,Gt=!!te.morphAttributes.color,Tt=Qn;Z.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Tt=B.toneMapping);let bt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,nn=bt!==void 0?bt.length:0,qe=Ae.get(Z),fn=E.state.lights;if(ne===!0&&(ie===!0||w!==K)){let Dt=w===K&&Z.id===k;le.setState(Z,w,Dt)}let yt=!1,_s=!1;Z.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==fn.state.version||j.isBatchedMesh&&qe.batching===!1||!j.isBatchedMesh&&qe.batching===!0||j.isBatchedMesh&&qe.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&qe.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&qe.instancing===!1||!j.isInstancedMesh&&qe.instancing===!0||j.isSkinnedMesh&&qe.skinning===!1||!j.isSkinnedMesh&&qe.skinning===!0||j.isInstancedMesh&&qe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&qe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&qe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&qe.instancingMorph===!1&&j.morphTexture!==null||qe.envMap!==We||Z.fog===!0&&qe.fog!==Le||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==le.numPlanes||qe.numIntersection!==le.numIntersection)||qe.vertexAlphas!==at||qe.vertexTangents!==pt||qe.morphTargets!==Ke||qe.morphNormals!==At||qe.morphColors!==Gt||qe.morphTargetsCount!==nn||qe.numLightProbeGrids!==Kn(E.state.lightProbeGridArray)?yt=!0:(qe.outputColorSpace!==Fe||qe.toneMapping!==Tt)&&(_s=!0):(yt=!0,qe.__version=Z.version);let sn=qe.currentProgram;(yt===!0||_s===!0)&&(sn=_s===!0?wo(Z,G,j,Fe,Tt):Wi(Z,G,j),Q&&Z.isNodeMaterial&&Q.onUpdateProgram(Z,sn,qe));let Xa=!1,Ki=!1,xs=!1,gt=sn.getUniforms(),jt=qe.uniforms;if(fe.useProgram(sn.program)&&(Xa=!0,Ki=!0,xs=!0),Z.id!==k&&(k=Z.id,Ki=!0),Xa||K!==w){fe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),gt.setValue(T,"projectionMatrix",w.projectionMatrix),gt.setValue(T,"viewMatrix",w.matrixWorldInverse);let Zt=gt.map.cameraPosition;Zt!==void 0&&Zt.setValue(T,Re.setFromMatrixPosition(w.matrixWorld)),Ie.logarithmicDepthBuffer&&gt.setValue(T,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&gt.setValue(T,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,Ki=!0,xs=!0)}if(qe.needsLights&&(fn.state.sunShadowMap.length>0&&gt.setValue(T,"sunShadowMap",fn.state.sunShadowMap,Se),fn.state.directionalShadowMap.length>0&&gt.setValue(T,"directionalShadowMap",fn.state.directionalShadowMap,Se),fn.state.spotShadowMap.length>0&&gt.setValue(T,"spotShadowMap",fn.state.spotShadowMap,Se),fn.state.pointShadowMap.length>0&&gt.setValue(T,"pointShadowMap",fn.state.pointShadowMap,Se)),j.isSkinnedMesh){gt.setOptional(T,j,"bindMatrix"),gt.setOptional(T,j,"bindMatrixInverse");let Dt=j.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),gt.setValue(T,"boneTexture",Dt.boneTexture,Se))}j.isBatchedMesh&&(gt.setOptional(T,j,"batchingTexture"),gt.setValue(T,"batchingTexture",j._matricesTexture,Se),gt.setOptional(T,j,"batchingIdTexture"),gt.setValue(T,"batchingIdTexture",j._indirectTexture,Se),gt.setOptional(T,j,"batchingColorTexture"),j._colorsTexture!==null&&gt.setValue(T,"batchingColorTexture",j._colorsTexture,Se));let qn=te.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&O.update(j,te,sn),(Ki||qe.receiveShadow!==j.receiveShadow)&&(qe.receiveShadow=j.receiveShadow,gt.setValue(T,"receiveShadow",j.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&(jt.envMapIntensity.value=G.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=wM()),Ki){if(gt.setValue(T,"toneMappingExposure",B.toneMappingExposure),qe.needsLights&&bo(jt,xs),Le&&Z.fog===!0&&Me.refreshFogUniforms(jt,Le),Me.refreshMaterialUniforms(jt,Z,de,xe,E.state.transmissionRenderTarget[w.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Dt=x,Zt=0;for(let pi of E.state.lightProbeGridArray)pi.texture!==null&&(Dt.textures[Zt]=pi.texture,Dt.min[Zt]=pi.boundingBox.min,Dt.max[Zt]=pi.boundingBox.max,Dt.resolution[Zt]=pi.resolution,Zt++);for(let pi in Dt)Dt[pi].length=Zt;jt.probesSH.value=Dt.textures,jt.probesMin.value=Dt.min,jt.probesMax.value=Dt.max,jt.probesResolution.value=Dt.resolution}no.upload(T,js(qe),jt,Se)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(no.upload(T,js(qe),jt,Se),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&gt.setValue(T,"center",j.center),gt.setValue(T,"modelViewMatrix",j.modelViewMatrix),gt.setValue(T,"normalMatrix",j.normalMatrix),gt.setValue(T,"modelMatrix",j.matrixWorld),Z.uniformsGroups!==void 0){let Dt=Z.uniformsGroups;for(let Zt=0,pi=Dt.length;Zt<pi;Zt++){let cd=Dt[Zt];Ue.update(cd,sn),Ue.bind(cd,sn)}}return sn}function bo(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.sunLights.needsUpdate=G,w.sunLightShadows.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function qa(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(w,G,te){let Z=Ae.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ae.get(w.texture).__webglTexture=G,Ae.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:te,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){let te=Ae.get(w);te.__webglFramebuffer=G,te.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,te=0){H=w,D=G,U=te;let Z=null,j=!1,Le=!1;if(w){let Fe=Ae.get(w);if(Fe.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(T.FRAMEBUFFER,Fe.__webglFramebuffer),V.copy(w.viewport),ce.copy(w.scissor),ye=w.scissorTest,fe.viewport(V),fe.scissor(ce),fe.setScissorTest(ye),k=-1;return}else if(Fe.__webglFramebuffer===void 0)Se.setupRenderTarget(w);else if(Fe.__hasExternalTextures)Se.rebindTextures(w,Ae.get(w.texture).__webglTexture,Ae.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let at=w.depthTexture;if(Fe.__boundDepthTexture!==at){if(at!==null&&Ae.has(at)&&(w.width!==at.image.width||w.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(w)}}let Oe=w.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Le=!0);let We=Ae.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[G])?Z=We[G][te]:Z=We[G],j=!0):w.samples>0&&Se.useMultisampledRTT(w)===!1?Z=Ae.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?Z=We[te]:Z=We,V.copy(w.viewport),ce.copy(w.scissor),ye=w.scissorTest}else V.copy(q).multiplyScalar(de).floor(),ce.copy(re).multiplyScalar(de).floor(),ye=me;if(te!==0&&(Z=z),fe.bindFramebuffer(T.FRAMEBUFFER,Z)&&fe.drawBuffers(w,Z),fe.viewport(V),fe.scissor(ce),fe.setScissorTest(ye),j){let Fe=Ae.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+G,Fe.__webglTexture,te)}else if(Le){let Fe=G;for(let Oe=0;Oe<w.textures.length;Oe++){let We=Ae.get(w.textures[Oe]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Oe,We.__webglTexture,te,Fe)}}else if(w!==null&&te!==0){let Fe=Ae.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Fe.__webglTexture,te)}k=-1};function gs(w){let G=Ae.get(w);return(G.__readFormat!==w.format||G.__readType!==w.type)&&(G.__readFormat=w.format,G.__readType=w.type,G.__formatReadable=Ie.textureFormatReadable(w.format),G.__typeReadable=Ie.textureTypeReadable(w.type)),G}this.readRenderTargetPixels=function(w,G,te,Z,j,Le,He,Fe=0){if(!(w&&w.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&He!==void 0&&(Oe=Oe[He],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){fe.bindFramebuffer(T.FRAMEBUFFER,Oe);try{let We=w.textures[Fe],at=We.format,pt=We.type;w.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Fe);let Ke=gs(We);if(Ke.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-Z&&te>=0&&te<=w.height-j&&T.readPixels(G,te,Z,j,he.convert(at),he.convert(pt),Le)}finally{let We=H!==null?Ae.get(H).__webglFramebuffer:null;fe.bindFramebuffer(T.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(w,G,te,Z,j,Le,He,Fe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&He!==void 0&&(Oe=Oe[He],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(G>=0&&G<=w.width-Z&&te>=0&&te<=w.height-j){fe.bindFramebuffer(T.FRAMEBUFFER,Oe);let We=w.textures[Fe],at=We.format,pt=We.type;w.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Fe);let Ke=gs(We);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,At),T.bufferData(T.PIXEL_PACK_BUFFER,Le.byteLength,T.STREAM_READ),T.readPixels(G,te,Z,j,he.convert(at),he.convert(pt),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null);let Gt=H!==null?Ae.get(H).__webglFramebuffer:null;fe.bindFramebuffer(T.FRAMEBUFFER,Gt);let Tt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await aA(T,Tt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,At),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Le),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(At),T.deleteSync(Tt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,te=0){let Z=Math.pow(2,-te),j=Math.floor(w.image.width*Z),Le=Math.floor(w.image.height*Z),He=G!==null?G.x:0,Fe=G!==null?G.y:0;Se.setTexture2D(w,0),T.copyTexSubImage2D(T.TEXTURE_2D,te,0,0,He,Fe,j,Le),fe.unbindTexture()},this.copyTextureToTexture=function(w,G,te=null,Z=null,j=0,Le=0){let He,Fe,Oe,We,at,pt,Ke,At,Gt,Tt=w.isCompressedTexture?w.mipmaps[Le]:w.image;if(te!==null)He=te.max.x-te.min.x,Fe=te.max.y-te.min.y,Oe=te.isBox3?te.max.z-te.min.z:1,We=te.min.x,at=te.min.y,pt=te.isBox3?te.min.z:0;else{let gt=Math.pow(2,-j);He=Math.floor(Tt.width*gt),Fe=Math.floor(Tt.height*gt),w.isDataArrayTexture?Oe=Tt.depth:w.isData3DTexture?Oe=Math.floor(Tt.depth*gt):Oe=1,We=0,at=0,pt=0}Z!==null?(Ke=Z.x,At=Z.y,Gt=Z.z):(Ke=0,At=0,Gt=0);let bt=he.convert(G.format),nn=he.convert(G.type),qe;G.isData3DTexture?(Se.setTexture3D(G,0),qe=T.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Se.setTexture2DArray(G,0),qe=T.TEXTURE_2D_ARRAY):(Se.setTexture2D(G,0),qe=T.TEXTURE_2D),fe.activeTexture(T.TEXTURE0),fe.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,G.flipY),fe.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),fe.pixelStorei(T.UNPACK_ALIGNMENT,G.unpackAlignment);let fn=fe.getParameter(T.UNPACK_ROW_LENGTH),yt=fe.getParameter(T.UNPACK_IMAGE_HEIGHT),_s=fe.getParameter(T.UNPACK_SKIP_PIXELS),sn=fe.getParameter(T.UNPACK_SKIP_ROWS),Xa=fe.getParameter(T.UNPACK_SKIP_IMAGES);fe.pixelStorei(T.UNPACK_ROW_LENGTH,Tt.width),fe.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Tt.height),fe.pixelStorei(T.UNPACK_SKIP_PIXELS,We),fe.pixelStorei(T.UNPACK_SKIP_ROWS,at),fe.pixelStorei(T.UNPACK_SKIP_IMAGES,pt);let Ki=w.isDataArrayTexture||w.isData3DTexture,xs=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){let gt=Ae.get(w),jt=Ae.get(G),qn=Ae.get(gt.__renderTarget),Dt=Ae.get(jt.__renderTarget);fe.bindFramebuffer(T.READ_FRAMEBUFFER,qn.__webglFramebuffer),fe.bindFramebuffer(T.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Zt=0;Zt<Oe;Zt++)Ki&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ae.get(w).__webglTexture,j,pt+Zt),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ae.get(G).__webglTexture,Le,Gt+Zt)),T.blitFramebuffer(We,at,We+He,at+Fe,Ke,At,Ke+He,At+Fe,T.DEPTH_BUFFER_BIT,T.NEAREST);fe.bindFramebuffer(T.READ_FRAMEBUFFER,null),fe.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(j!==0||w.isRenderTargetTexture||Ae.has(w)){let gt=Ae.get(w),jt=Ae.get(G);fe.bindFramebuffer(T.READ_FRAMEBUFFER,I),fe.bindFramebuffer(T.DRAW_FRAMEBUFFER,P);for(let qn=0;qn<Oe;qn++)Ki?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,gt.__webglTexture,j,pt+qn):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,gt.__webglTexture,j),xs?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,jt.__webglTexture,Le,Gt+qn):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,jt.__webglTexture,Le),j!==0?T.blitFramebuffer(We,at,We+He,at+Fe,Ke,At,Ke+He,At+Fe,T.COLOR_BUFFER_BIT,T.NEAREST):xs?T.copyTexSubImage3D(qe,Le,Ke,At,Gt+qn,We,at,He,Fe):T.copyTexSubImage2D(qe,Le,Ke,At,We,at,He,Fe);fe.bindFramebuffer(T.READ_FRAMEBUFFER,null),fe.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else xs?w.isDataTexture||w.isData3DTexture?T.texSubImage3D(qe,Le,Ke,At,Gt,He,Fe,Oe,bt,nn,Tt.data):G.isCompressedArrayTexture?T.compressedTexSubImage3D(qe,Le,Ke,At,Gt,He,Fe,Oe,bt,Tt.data):T.texSubImage3D(qe,Le,Ke,At,Gt,He,Fe,Oe,bt,nn,Tt):w.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Le,Ke,At,He,Fe,bt,nn,Tt.data):w.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Le,Ke,At,Tt.width,Tt.height,bt,Tt.data):T.texSubImage2D(T.TEXTURE_2D,Le,Ke,At,He,Fe,bt,nn,Tt);fe.pixelStorei(T.UNPACK_ROW_LENGTH,fn),fe.pixelStorei(T.UNPACK_IMAGE_HEIGHT,yt),fe.pixelStorei(T.UNPACK_SKIP_PIXELS,_s),fe.pixelStorei(T.UNPACK_SKIP_ROWS,sn),fe.pixelStorei(T.UNPACK_SKIP_IMAGES,Xa),Le===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&T.generateMipmap(qe),fe.unbindTexture()},this.initRenderTarget=function(w){Ae.get(w).__webglFramebuffer===void 0&&Se.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Se.setTextureCube(w,0):w.isData3DTexture?Se.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Se.setTexture2DArray(w,0):Se.setTexture2D(w,0),fe.unbindTexture()},this.resetState=function(){D=0,U=0,H=null,fe.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};function oo(s,e,t){if(!s.userData.hrPatches){let i=s.userData.hrPatches=[];Object.hasOwn(s,"onBeforeCompile")&&i.push([s.customProgramCacheKey(),s.onBeforeCompile.bind(s)]),s.onBeforeCompile=(r,o)=>{for(let[,a]of i)a(r,o)},s.customProgramCacheKey=()=>i.map(r=>r[0]).join("|")}return s.userData.hrPatches.push([e,t]),s.needsUpdate=!0,s}function YA(s,e,t){if(!s.includes(e))throw new Error(`shader text not found: ${e.slice(0,60)}`);return s.replace(e,()=>t)}var Ws=(s,e,t)=>YA(s,e,`${e}
${t}`),JA=(s,e,t)=>YA(s,e,`${t}
${e}`);var bM=`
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
}`;function Fa(s,e=.8){return s.userData.age={value:e},oo(s,"aged",t=>{t.uniforms.uAge=s.userData.age,t.vertexShader=`varying vec3 vAgeP, vAgeN;
${Ws(t.vertexShader,"#include <begin_vertex>","vAgeP = position; vAgeN = normal;")}`;let n=`varying vec3 vAgeP, vAgeN; uniform float uAge;
${bM}
${t.fragmentShader}`;n=JA(n,"#include <lights_physical_fragment>",`	float agGap = 0.0;
	#ifdef USE_AOMAP
	agGap = 1.0 - smoothstep( 0.30, 0.78, texture2D( aoMap, vAoMapUv ).r );
	#endif
	float agCoat = agePaint( vAgeP, normalize( vAgeN ), agGap, uAge, diffuseColor.rgb, roughnessFactor, metalnessFactor );`),t.fragmentShader=Ws(n,"#include <lights_physical_fragment>",`#ifdef USE_CLEARCOAT
	material.clearcoat *= agCoat; material.clearcoatRoughness = clamp( material.clearcoatRoughness + 0.07 + 0.19 * uAge + 0.35 * ( 1.0 - agCoat ), 0.0, 1.0 );
#endif`)})}var IM={baseColor:"#6a2bd6",metallic:.62,roughness:.36,clearcoat:1,clearcoatRoughness:.03,flakeDensity:.62,flakeSize:62e-5,flakeStrength:.36,pearlIntensity:.22,pearlColor:null},un={metallic:{name:"Metallic",metallic:.62,roughness:.36,clearcoat:1,clearcoatRoughness:.03,flakeDensity:.62,flakeSize:62e-5,flakeStrength:.36,pearlIntensity:.22},pearl:{name:"Pearl",metallic:.48,roughness:.4,clearcoat:1,clearcoatRoughness:.025,flakeDensity:.5,flakeSize:5e-4,flakeStrength:.3,pearlIntensity:.62},candy:{name:"Candy",metallic:.88,roughness:.26,clearcoat:1,clearcoatRoughness:.015,flakeDensity:.74,flakeSize:78e-5,flakeStrength:.5,pearlIntensity:.12},satin:{name:"Satin",metallic:.55,roughness:.52,clearcoat:.35,clearcoatRoughness:.42,flakeDensity:.4,flakeSize:55e-5,flakeStrength:.22,pearlIntensity:.14},gloss:{name:"Gloss",metallic:.05,roughness:.46,clearcoat:1,clearcoatRoughness:.02,flakeDensity:0,flakeSize:6e-4,flakeStrength:0,pearlIntensity:.05}},ao={nightfallViolet:{...un.pearl,name:"Nightfall Violet",baseColor:"#5a1fc4",pearlColor:"#e0489a"},solarOrange:{...un.metallic,name:"Solar Orange",baseColor:"#ff5a08",pearlColor:"#ffc13a"},abyssBlue:{...un.candy,name:"Abyss Blue",baseColor:"#0f3fc0",pearlColor:"#24b6e8"},venomGreen:{...un.pearl,name:"Venom Green",baseColor:"#3fae1c",pearlColor:"#e8e04a"},emberRed:{...un.candy,name:"Ember Red",baseColor:"#b80d12",pearlColor:"#ff7a2e"},liquidSilver:{...un.metallic,name:"Liquid Silver",baseColor:"#a9b0b8",pearlColor:"#dfe9f5"},carbonBlack:{...un.metallic,name:"Carbon Black",baseColor:"#0b0d11",pearlColor:"#3a4a66"},glacierWhite:{...un.pearl,name:"Glacier White",baseColor:"#e9edf0",pearlColor:"#b9d4ff"}},TM=`
uniform float uFlakeDensity, uFlakeSize, uFlakeStrength, uPearl;
uniform vec3 uPearlColor;
uniform mat3 normalMatrix;
varying vec3 vPaintPos;
vec3 flakeHash(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx);
}
// tilt (xyz) and presence (w) of the flake at p, for flakes of the given size
vec4 flakeLayer(vec3 p, float size) {
  vec3 cell = floor(p / size);
  cell -= 4096.0 * floor(cell / 4096.0);
  vec3 h = flakeHash(cell), t = flakeHash(cell.zxy + 17.0);
  return vec4(t * 2.0 - 1.0, step(1.0 - uFlakeDensity, h.x) * (0.45 + 0.55 * h.y));
}`,RM=`
{
  vec3 paintN = normal;
  float ndv = saturate(dot(paintN, normalize(vViewPosition)));
  // pearl: a thin interference layer that shows towards the edges of the body
  float ink = 1.0;
  #ifdef USE_MAP
    ink = dot(sampledDiffuseColor.rgb, vec3(0.3333)); // printed stripes and dirt have no pearl
  #endif
  diffuseColor.rgb = mix(diffuseColor.rgb, uPearlColor, ink * uPearl * pow(1.0 - ndv, 2.2));
  if (uFlakeStrength > 0.0) {
    // flakes smaller than a pixel would shimmer: grow them to about a pixel and
    // fade them out, so the sparkle melts into plain metallic paint with distance
    float px = max(length(dFdx(vPaintPos)), length(dFdy(vPaintPos)));
    float lod = max(0.0, log2(px * 1.15 / uFlakeSize));
    float l0 = floor(lod);
    vec4 a = flakeLayer(vPaintPos, uFlakeSize * exp2(l0));
    vec4 b = flakeLayer(vPaintPos, uFlakeSize * exp2(l0 + 1.0));
    vec4 fl = mix(a, b, lod - l0);
    float amount = fl.w * uFlakeStrength * exp2(-0.85 * lod);
    normal = normalize(paintN + normalMatrix * fl.xyz * amount);
    // a flake is bare metal: more metallic, tighter highlight than the binder
    float metal = saturate(fl.w * uFlakeStrength * 1.6) * exp2(-0.70 * lod);
    metalnessFactor = mix(metalnessFactor, 1.0, metal * 0.55);
    roughnessFactor = mix(roughnessFactor, max(0.20, roughnessFactor * 0.62), metal);
    diffuseColor.rgb *= 1.0 + (fl.w - 0.35) * 0.30 * metal;
  }
}`,ZA=s=>new Be(s);function BM(s){let e=s.getHSL({}),t=new Be,n=e.h<.17||e.h>.85;return t.setHSL((e.h+(n?.055:-.07)+1)%1,Math.min(1,e.s*.9),Math.min(.72,e.l+.2))}var $A=.42;function Qc(s={},{map:e=null,aoMap:t=null,aoMapIntensity:n=.9,wear:i=null}={}){let r={...IM,...s},o=new Ct({map:e||i?.map||null,aoMap:t,aoMapIntensity:n,envMapIntensity:.68,...i?{roughnessMap:i.roughnessMap,clearcoatRoughnessMap:i.roughnessMap}:null});o.name="M_CarPaint";let a={uFlakeDensity:{value:0},uFlakeSize:{value:0},uFlakeStrength:{value:0},uPearl:{value:0},uPearlColor:{value:new Be}};return o.onBeforeCompile=l=>{Object.assign(l.uniforms,a),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPaintPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPaintPos = position;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
`+TM).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+RM)},o.customProgramCacheKey=()=>"car-paint-v2",o.userData.paint=r,o.userData.setPaint=l=>{Object.assign(r,l);let c=ZA(r.baseColor),h=1+.45*r.metallic;return e||o.color.setRGB(c.r**h,c.g**h,c.b**h),o.metalness=r.metallic,o.roughness=r.roughness,i&&(o.roughness/=$A),o.clearcoat=r.clearcoat,o.clearcoatRoughness=i?r.clearcoatRoughness/$A+.03:r.clearcoatRoughness,a.uFlakeDensity.value=r.flakeDensity,a.uFlakeSize.value=Math.max(1e-5,r.flakeSize),a.uFlakeStrength.value=r.flakeStrength,a.uPearl.value=r.pearlIntensity,a.uPearlColor.value.copy(r.pearlColor?ZA(r.pearlColor):BM(c)),o.userData.pearl=a.uPearlColor.value,o},o.userData.setPaint({}),Fa(o)}function Ks(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new _t;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=jA(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][f]);let p=jA(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function jA(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Mt(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let g=h.getComponent(f,p);a.setComponent(f+u,p,g)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function nf(s,e){if(e===bu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===to||e===Ta){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===to)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var lo=new Map;function Hc(s,e=s){let t=document.createElement("canvas");return t.width=s,t.height=e,t}function zc(s,{repeat:e=1,srgb:t=!0,aniso:n=8}={}){let i=new wi(s);return i.wrapS=i.wrapT=oi,i.repeat.set(e,e),i.anisotropy=n,i.colorSpace=t?mt:Mn,i.generateMipmaps=!0,i.minFilter=zt,i}function Hi(s="rgba(0,0,0,0.75)",e="rgba(0,0,0,0)",t=128){let n="radial"+s+e+t;if(lo.has(n))return lo.get(n);let i=Hc(t),r=i.getContext("2d"),o=r.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);o.addColorStop(0,s),o.addColorStop(1,e),r.fillStyle=o,r.fillRect(0,0,t,t);let a=zc(i);return a.wrapS=a.wrapT=en,lo.set(n,a),a}function em(){if(lo.has("carbon"))return lo.get("carbon");let s=Hc(64),e=s.getContext("2d");for(let n=0;n<8;n++)for(let i=0;i<8;i++){let r=e.createLinearGradient(i*8,n*8,i*8+8,n*8+8),o=(i+n)%2;r.addColorStop(0,o?"#2a2d31":"#16181b"),r.addColorStop(1,o?"#141619":"#25282c"),e.fillStyle=r,e.fillRect(i*8,n*8,8,8)}let t=zc(s,{repeat:8});return lo.set("carbon",t),t}function sf(s,e,t,n,{roundels:i=!0}={}){let a=Hc(1024,512),l=a.getContext("2d");l.fillStyle=s,l.fillRect(0,0,1024,512),l.fillStyle=e;let c=512*.5;l.fillRect(0,c-34,1024,22),l.fillRect(0,c+12,1024,22);let h=(p,g)=>{l.beginPath(),l.moveTo(1024*.12,p),l.lineTo(1024*.78,p),l.lineTo(1024*.9,p+g*46),l.lineTo(1024*.2,p+g*46),l.closePath(),l.fill()};h(512*.86,-1),h(512*.14,1);let u=(p,g,A)=>{l.save(),l.translate(1024*.47,p),l.scale(g?-1:1,A?-1:1),l.fillStyle="#f7f7f4",l.beginPath(),l.ellipse(0,0,70,58,0,0,Math.PI*2),l.fill(),l.lineWidth=6,l.strokeStyle=e,l.stroke(),l.fillStyle="#111418",l.font="900 84px Bahnschrift, Arial Narrow, Arial, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText(String(t),0,6,120),l.restore(),l.save(),l.translate(1024*.25,p),l.scale(g?-1:1,A?-1:1),l.fillStyle=e==="#ffffff"||e==="#e8ecef"?"#111418":"#ffffff",l.font="800 34px Bahnschrift, Arial Narrow, Arial, sans-serif",l.textAlign="center",l.textBaseline="middle",l.globalAlpha=.9,l.fillText("ORBIT FUEL",0,0,180),l.restore()};i&&(u(512*.72,!0,!1),u(512*.28,!1,!0));let f=l.createLinearGradient(0,0,1024*.25,0);f.addColorStop(0,"rgba(0,0,0,0.22)"),f.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=f,l.fillRect(0,0,1024*.25,512);let d=zc(a,{repeat:1});return d.wrapS=d.wrapT=en,d}function co(s,e){let t=Hc(256,256),n=t.getContext("2d");n.fillStyle="#f6f6f2",n.beginPath(),n.roundRect(10,22,236,212,36),n.fill(),n.lineWidth=10,n.strokeStyle=e,n.stroke(),n.fillStyle="#111418",n.font="900 150px Bahnschrift, Arial Narrow, Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(s),128,136,200);let i=zc(t,{repeat:1});return i.wrapS=i.wrapT=en,i}var ho="nightfall",DM=["horizon_supercar.glb","horizon_supercar_lod1.glb","horizon_supercar_lod2.glb"],LM=["FrontLeft","FrontRight","RearLeft","RearRight"],FM=new Set(["M_CarPaint","M_BrakeCaliper","M_Belt","M_Helmet","M_Suit","M_Headlight","M_Taillight","M_BrakeLight","M_Indicator","M_Number","M_Display"]),PM=new Set(["M_CarPaint","M_CarbonFiber","M_GlossBlack","M_TyreRubber","M_InteriorPlastic"]),NM={M_InteriorLeather:"M_InteriorPlastic",M_Alcantara:"M_InteriorPlastic",M_Display:"M_InteriorPlastic",M_Infotainment:"M_InteriorPlastic",M_HeadlightHousing:"M_InteriorPlastic",M_Glove:"M_InteriorPlastic",M_Visor:"M_InteriorPlastic",M_AlloyCut:"M_Alloy",M_Chrome:"M_Alloy",M_Exhaust:"M_Alloy",M_Mirror:"M_Alloy",M_Indicator:"M_BrakeLight"},tm=new Set(["M_Glass","M_Number","M_Mirror","M_Headlight","M_Taillight","M_BrakeLight","M_Indicator","M_Display","M_Infotainment"]),UM=new Nr;var Wc=null,rf=null,nm=s=>(s||"").replace(/\.\d+$/,"");function im(s,e){return rf||(rf=Promise.all(DM.map(t=>s.loadAsync(`${e}vehicles/${t}`))).then(t=>(Wc={lib:OM(t[0].scene),lods:t.map((i,r)=>kM(i.scene,r))},!0)).catch(t=>(console.warn("supercar not loaded:",t?.message||t),Wc=null,!1))),rf}var sm=()=>!!Wc;function OM(s){let e=new Map,t=null;s.traverse(i=>{if(!i.isMesh)return;let r=i.material,o=nm(r.name);r.aoMap&&(t=r.aoMap),e.has(o)||e.set(o,r)});for(let[i,r]of e){r.name=i,r.side=Gn;for(let o of[r.map,r.normalMap,r.roughnessMap])o&&(o.anisotropy=8);r.aoMap&&(r.aoMapIntensity=.9)}let n=(i,r)=>{let o=e.get(i);o&&r(o)};return n("M_Glass",i=>e.set("M_Glass",new Ct({name:"M_Glass",color:658962,metalness:0,roughness:.02,clearcoat:1,clearcoatRoughness:0,transparent:!0,opacity:.36,depthWrite:!1,envMapIntensity:1.7}))),n("M_CarbonFiber",i=>{i.normalScale.set(.55,.55),i.envMapIntensity=.5,i.clearcoat=.7,i.clearcoatRoughness=.12}),n("M_InteriorLeather",i=>{i.normalScale.set(.6,.6),i.envMapIntensity=.7}),n("M_TyreRubber",i=>{i.normalScale.set(1.4,1.4),i.envMapIntensity=.7}),n("M_Grille",i=>{i.normalScale.set(1.2,1.2)}),n("M_InteriorPlastic",i=>{i.envMapIntensity=.45}),n("M_Alloy",i=>{i.envMapIntensity=1.3}),n("M_Infotainment",i=>{i.emissiveIntensity=.8}),e.ao=t,e}function Vc(s,e,t=!1){let n=new Map;for(let r of s){let o=r.geometry.clone();o.applyMatrix4(new ze().multiplyMatrices(e,r.matrixWorld));let a=nm(r.material.name),l=t&&NM[a]||a;n.has(l)||n.set(l,[]),n.get(l).push(o)}let i=[];for(let[r,o]of n){let a=["position","normal","uv","uv1"].filter(c=>o.every(h=>h.attributes[c]));for(let c of o)for(let h of Object.keys(c.attributes))a.includes(h)||c.deleteAttribute(h);let l=o.length>1?Ks(o,!1):o[0];if(!l){console.warn("supercar: could not merge",r);continue}o.length>1&&o.forEach(c=>c.dispose()),l.computeBoundingSphere(),l.computeBoundingBox(),l.userData.shared=!0,i.push({name:r,geo:l})}return i}function kM(s,e){s.updateMatrixWorld(!0);let t=u=>s.getObjectByName(u),n=(u,f=[])=>{let d=[],p=g=>{f.includes(g)||(g.isMesh&&d.push(g),g.children.forEach(p))};return u&&p(u),d},i=u=>u.matrixWorld.clone().invert(),r=e>0,o=t("CarRoot")||s,a=e<2?{driver:t("Driver"),spoiler:t("Spoiler"),numbers:t("NumberPanels")}:{};e===0&&(a.steering=t("SteeringWheel"));let l={parts:{},wheels:[]},c=LM.map(u=>t(u+"Wheel"));l.body=Vc(n(o,[...c,...Object.values(a)].filter(Boolean)),i(o),r);for(let[u,f]of Object.entries(a))f&&(l.parts[u]={items:Vc(n(f),i(f),r),matrix:new ze().multiplyMatrices(i(o),f.matrixWorld)});for(let u of["FrontLeft","RearLeft"]){let f=t(u+"Wheel"),d=t(u+"Spin");l.wheels.push({spin:Vc(n(d),i(f),r),fixed:Vc(n(f,[d]),i(f),r)})}let h=new Ut;for(let u of l.body)h.union(u.geo.boundingBox);return l.bounds=h,l.triangles=[...l.body,...Object.values(l.parts).flatMap(u=>u.items),...l.wheels.flatMap(u=>[...u.spin,...u.spin,...u.fixed,...u.fixed])].reduce((u,f)=>u+(f.geo.index?f.geo.index.count:f.geo.attributes.position.count)/3,0),s.traverse(u=>{u.isMesh&&u.geometry.dispose()}),l}var of=class{constructor(){let e=this.canvas=document.createElement("canvas");e.width=512,e.height=176,this.ctx=e.getContext("2d"),this.tex=new wi(e),this.tex.colorSpace=mt,this.tex.flipY=!1,this.next=0,this.key=""}draw(e){let t=performance.now();if(t<this.next)return;this.next=t+90;let n=e.car?.engine||e.p?.engine||{},i=n.redline||8900,r=n.limiter||i,o=e.rpm||0,a=e.gear<0?"R":e.gear===0?"N":String(e.gear),l=Math.round((e.speed||0)*3.6),c=`${a}|${l}|${Math.round(o/150)}`;if(c===this.key)return;this.key=c;let h=this.ctx;h.fillStyle="#030509",h.fillRect(0,0,512,176);let u=40,f=Math.round(o/r*u),d=Math.round(i/r*u)-4;for(let p=0;p<u;p++){let g=p>=d,A=p>=d-5;h.fillStyle=p<f?g?"#ff4230":A?"#ffc43c":"#3cbeff":g?"#4a120c":"#0d2230";let m=14+14*(p/u)**2;h.fillRect(18+p*12,40-m,8,m)}h.textBaseline="middle",h.textAlign="center",h.fillStyle="#f0f5fa",h.font="700 96px Bahnschrift, Arial Narrow, Arial, sans-serif",h.fillText(a,256,108),h.font="700 60px Bahnschrift, Arial Narrow, Arial, sans-serif",h.fillText(String(l),104,100),h.fillStyle="#6d8096",h.font="600 16px Bahnschrift, Arial, sans-serif",h.fillText("km/h",104,142),h.fillText("rpm",408,142),h.fillStyle="#f0f5fa",h.font="700 38px Bahnschrift, Arial Narrow, Arial, sans-serif",h.fillText(String(Math.round(o/10)*10),408,100),this.tex.needsUpdate=!0}dispose(){this.tex.dispose()}};function rm(s,e,t,n={}){let{lib:i,lods:r}=Wc,o=[],a=new Map,l=(q,re)=>(a.set(q,re),o.push(re),re),c=ao[e.preset]||un[e.finish]||un.metallic,h=new Be(e.accent),u=h.getHSL({}).l<.12,f=l("M_CarPaint",Qc({...c,baseColor:e.body,...n.paint||{}},{aoMap:i.ao}));for(let q of FM)q!=="M_CarPaint"&&i.has(q)&&l(q,i.get(q).clone());let d=q=>a.get(q)||i.get(q);d("M_BrakeCaliper").color.copy(u?new Be("#d81e12"):h),d("M_Belt").color.copy(u?new Be("#a3120e"):h.clone().multiplyScalar(.8)),d("M_Helmet").color.copy(u?new Be("#e8ecef"):h),d("M_Suit").color.copy(new Be(e.body).lerp(new Be("#15171a"),.6));for(let[q,re]of[["M_Headlight",15660287],["M_Taillight",16711680],["M_BrakeLight",16711680],["M_Indicator",16747024]])d(q).emissive.setHex(re);d("M_Indicator").emissiveIntensity=.05;let p=co(t,e.accent);p.flipY=!1,Object.assign(d("M_Number"),{map:p,alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-2});let g=[0,1].map(()=>{let q=i.get("M_BrakeDisc").clone();return q.emissive=new Be(16724736),q.emissiveIntensity=0,o.push(q),q}),A=null;if(n.live){A=new of;let q=d("M_Display");q.emissiveMap=A.tex,q.emissiveIntensity=1.1,q.emissive.setHex(16777215)}let m=new $e,y=new $e,M=new $e;m.add(y),y.add(M);let x=s.cgHeight;y.position.y=x,M.position.y=-x;let S=[],E=[],_=[],v=[],L=s.wheelbase*(1-s.frontWeight),B=s.wheelbase*s.frontWeight,F=s.wheelRadius,Q=[[s.trackF/2,L,0],[-s.trackF/2,L,0],[s.trackR/2,-B,1],[-s.trackR/2,-B,1]].map(([q,re,me])=>{let X=new $e,oe=new $e;return X.position.set(q,F,re),q<0&&(X.scale.x=-1),X.add(oe),m.add(X),{pivot:X,spin:oe,axle:me,discMat:g[me],lods:[]}}),z=({name:q,geo:re},me,X=0)=>{let oe=new Ze(re,q==="M_BrakeDisc"?g[X]:d(q)||d("M_InteriorPlastic"));return oe.name=q,oe.castShadow=me<2&&PM.has(q),oe.castShadow&&(oe.customDepthMaterial=UM),oe.receiveShadow=!tm.has(q),q==="M_Glass"&&(oe.renderOrder=2),oe},I=(q,re)=>[1,-1].map((me,X)=>{let oe=q.attributes.position,ne=q.attributes.normal,ie=q.index,pe=[],Re=[],Ne=[],Je=[],Ve=new Ut,ot=new N;for(let Ae=0;Ae<ie.count;Ae+=3)Math.sign(oe.getX(ie.getX(Ae)))===me&&pe.push(ie.getX(Ae),ie.getX(Ae+1),ie.getX(Ae+2));for(let Ae of pe)Ve.expandByPoint(ot.fromBufferAttribute(oe,Ae));let T=Ve.getCenter(new N),be=Ve.getSize(new N),Pe=re[X].width/re[X].height,Ie=be.x/Pe;for(let Ae of pe)Re.push(oe.getX(Ae),oe.getY(Ae),oe.getZ(Ae)),Ne.push(ne.getX(Ae),ne.getY(Ae),ne.getZ(Ae)),Je.push(.5+(oe.getX(Ae)-T.x)/be.x,.5+(oe.getY(Ae)-T.y)/Ie);let fe=new _t;fe.setAttribute("position",new it(Re,3)),fe.setAttribute("normal",new it(Ne,3)),fe.setAttribute("uv",new it(Je,2)),P.push(fe);let Xe=new Ze(fe,n.mirrors.materials[X]);return Xe.name="mirror-view",D.push(T.clone().add(new N(0,0,-.03))),Xe}),P=[],D=[],U=r.map((q,re)=>{let me=new $e;me.name=`LOD${re}`,me.visible=re===0;for(let X of q.body){if(re===0&&X.name==="M_Mirror"&&n.mirrors){for(let ne of I(X.geo,n.mirrors.targets))me.add(ne);continue}let oe=z(X,re);X.name==="M_InteriorPlastic"&&(oe.castShadow=!1),me.add(oe)}for(let[X,oe]of Object.entries(q.parts)){let ne=new $e;oe.matrix.decompose(ne.position,ne.quaternion,ne.scale);let ie=ne;X==="steering"&&(ie=new $e,ne.add(ie),E.push(ie)),X==="spoiler"&&(ie=new $e,ne.add(ie),S.push(ie));for(let pe of oe.items){let Re=z(pe,re);(X==="steering"||X==="driver")&&(Re.castShadow=!1),ie.add(Re)}X==="numbers"&&_.push(ne),X==="driver"&&v.push(ne),me.add(ne)}return M.add(me),Q.forEach(X=>{let oe=q.wheels[X.axle],ne=new $e,ie=new $e;for(let pe of oe.spin)ne.add(z(pe,re,X.axle));for(let pe of oe.fixed){let Re=z(pe,re,X.axle);Re.castShadow=!1,ie.add(Re)}ne.visible=ie.visible=re===0,X.spin.add(ne),X.pivot.add(ie),X.lods.push([ne,ie])}),me}),{min:H,max:k}=r[0].bounds,K=k.z,V=H.z,ce=K-V,ye=((n.rearWing??6)-6)*.03;for(let q of S)q.rotation.x=ye;for(let q of _)q.visible=!n.showroom;for(let q of v)q.visible=!n.showroom;let Y=[1,-1].map(q=>{let re=new vt;return re.position.set(q*.105,.625,V-.02),M.add(re),re}),J=new An(s.dims.width*1.3,ce*1.12),ee=new Ze(J,new Ft({map:Hi("rgba(0,0,0,0.8)","rgba(0,0,0,0)",128),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));ee.rotation.x=-Math.PI/2,ee.position.set(0,.025,(K+V)/2),ee.renderOrder=1,o.push(ee.material),m.add(ee);let xe=null;n.headlight&&(xe=new kn(16054015,0,140,.45,.55,1.4),xe.position.set(0,.62,K-.3),xe.target.position.set(0,0,K+25),m.add(xe,xe.target));let de=d("M_Taillight"),ue=d("M_BrakeLight"),Ge=d("M_Headlight");return{root:m,body:y,shell:M,contact:ee,wheels:Q,exhaust:Y,headlight:xe,screen:A,wing:S[0],flap:S[0],steerNode:E[0],mats:{paint:f,tail:de,brake:ue,head:Ge,caliper:d("M_BrakeCaliper")},lights:{head:[],tail:[],rain:null},bounds:{zF:K,zR:V},detailed:!0,supercar:!0,triangles:r.map(q=>Math.round(q.triangles)),lod:0,worn:d,receives:q=>!tm.has(q),mirrorSpots:D.length?D:null,exhaustAt:[new N(0,.66,V-.18)],motionShapes(){let q=r[2],re=q.body.map(me=>({geo:me.geo,node:M}));return Q.forEach(me=>{for(let X of q.wheels[me.axle].spin)re.push({geo:X.geo,node:me.pivot,wheel:me})}),re},update(q,re={}){let me=re.view||q;y.rotation.x=me.susp.pitch,y.rotation.z=-me.susp.roll,y.position.y=x+me.susp.heave;for(let ie=0;ie<4;ie++){let pe=me.wheels[ie],Re=Q[ie];Re.pivot.rotation.y=pe.steer,Re.pivot.position.y=F+(pe.zRel||0),Re.spin.rotation.x=pe.rot,Re.angle=pe.rot,Re.omega=pe.omega||0}for(let ie=0;ie<2;ie++)g[ie].emissiveIntensity=Math.max(0,(q.brakeTemp[ie]-420)/320)*2.5;let X=(me.wheels[0].steer+me.wheels[1].steer)/2;for(let ie of E)ie.rotation.z=-X*6;let oe=q.controls.brake>.05;de.emissiveIntensity=oe?1.9:re.night?1:.7,ue.emissiveIntensity=oe?2.3:.03,Ge.emissiveIntensity=re.night||re.wet?6:1.6,xe&&(xe.intensity=re.night?260:re.wet?60:0);let ne=q.drsOpen?ye-.32:oe&&q.speed>30?ye+.3:ye;for(let ie of S)ie.rotation.x+=(ne-ie.rotation.x)*.2;A&&this.lod===0&&re.close&&A.draw(q)},setDetail(q){if(q!==this.lod){this.lod=q,U.forEach((re,me)=>{re.visible=me===q});for(let re of Q)re.lods.forEach((me,X)=>{for(let oe of me)oe.visible=X===q});ee.visible=q>=0,this.lean&&this.hang()}},trim(){this.lean=!0,this.hang()},hang(){U.forEach((q,re)=>{re===this.lod?q.parent||M.add(q):q.removeFromParent()});for(let q of Q)q.lods.forEach((re,me)=>{me===this.lod?re[0].parent||(q.spin.add(re[0]),q.pivot.add(re[1])):(re[0].removeFromParent(),re[1].removeFromParent())})},dispose(){for(let q of o)q.dispose();J.dispose(),p.dispose();for(let q of P)q.dispose();A&&A.dispose()}}}function om(s){let e=new Map,t=new Map,n=s.clone();return am(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function am(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)am(s.children[n],e.children[n],t)}var fo=class extends vn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new df(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new Kc(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Kc(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new bf(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Tn.extractUrlBase(e);o=Tn.resolveURL(c,this.path)}else o=Tn.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new In(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===fm){try{o[dt.KHR_BINARY_GLTF]=new If(e)}catch(u){i&&i(u);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Pf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case dt.KHR_MATERIALS_UNLIT:o[u]=new uf;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Tf(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[u]=new Rf;break;case dt.KHR_MESH_QUANTIZATION:o[u]=new Bf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function GM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Pt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},hf=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Be(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Wt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Fi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new wa(h),c.distance=u;break;case"spot":c=new kn(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),di(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},uf=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ft}extendParams(e,t,n){let i=[];e.color=new Be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Wt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,mt))}return Promise.all(i)}},ff=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},df=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(r,r)}return Promise.all(i)}},pf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Af=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},mf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},gf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Wt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,mt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},_f=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},xf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(r[0],r[1],r[2],Wt),Promise.all(i)}},yf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ef=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(r[0],r[1],r[2],Wt),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,mt)),Promise.all(i)}},vf=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Mf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Ct:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Sf=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Cf=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},wf=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Kc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},bf=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Hn.TRIANGLES&&c.mode!==Hn.TRIANGLE_STRIP&&c.mode!==Hn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let g=new ze,A=new N,m=new pn,y=new N(1,1,1),M=new ta(p.geometry,p.material,f);for(let S=0;S<f;S++)l.TRANSLATION&&A.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,S),l.SCALE&&y.fromBufferAttribute(l.SCALE,S),M.setMatrixAt(S,g.compose(A,m,y));let x=null;for(let S in l)if(S==="_COLOR_0"){let E=l[S];M.instanceColor=new Ci(E.array,E.itemSize,E.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(x===null){let _=M.geometry;x=new _t,x.name=_.name;for(let v in _.attributes)x.setAttribute(v,_.attributes[v]);for(let v in _.morphAttributes)x.morphAttributes[v]=_.morphAttributes[v];_.index!==null&&x.setIndex(_.index),x.morphTargetsRelative=_.morphTargetsRelative;for(let v of _.groups)x.addGroup(v.start,v.count,v.materialIndex);_.boundingBox!==null&&(x.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(x.boundingSphere=_.boundingSphere.clone()),x.drawRange.start=_.drawRange.start,x.drawRange.count=_.drawRange.count,x.userData=Object.assign({},_.userData),M.geometry=x}let E=l[S];x.setAttribute(S,new Ci(E.array,E.itemSize,E.normalized))}vt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},fm="glTF",Pa=12,lm={JSON:1313821514,BIN:5130562},If=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Pa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==fm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Pa,r=new DataView(e,Pa),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===lm.JSON){let c=new Uint8Array(e,Pa+o,a);this.content=n.decode(c)}else if(l===lm.BIN){let c=Pa+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Tf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Lf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Lf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=uo[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let p in d.attributes){let g=d.attributes[p],A=l[p];A!==void 0&&(g.normalized=A)}u(d)},a,c,Wt,f)})})}},Rf=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Bf=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},qc=class extends li{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,g=p-c,A=-2*d+3*f,m=d-f,y=1-A,M=m-f+u;for(let x=0;x!==a;x++){let S=o[g+x+a],E=o[g+x+l]*h,_=o[p+x+a],v=o[p+x]*h;r[x]=y*S+M*E+A*_+m*v}return r}},QM=new pn,Df=class extends qc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return QM.fromArray(r).normalize().toArray(r),r}},Hn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},uo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cm={9728:St,9729:wt,9984:zr,9985:Vr,9986:Ns,9987:zt},hm={33071:en,33648:yr,10497:oi},af={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},us={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},HM={CUBICSPLINE:void 0,LINEAR:Ts,STEP:Is},lf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function zM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),s.DefaultMaterial}function qs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function di(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function VM(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function WM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function KM(s){let e,t=s.extensions&&s.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cf(t.attributes):e=s.indices+":"+cf(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+cf(s.targets[n]);return e}function cf(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Ff(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var XM=new ze,Pf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new GM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new Sa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ba(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new In(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return qs(r,a,i),di(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Tn.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=af[i.type],a=uo[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Mt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=af[i.type],c=uo[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,g,A;if(d&&d!==u){let m=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,M=t.cache.get(y);M||(g=new c(a,m*d,i.count*d/h),M=new ts(g,d/h),t.cache.add(y,M)),A=new ns(M,l,f%d/h,p)}else a===null?g=new c(i.count*l):g=new c(a,f,i.count*l),A=new Mt(g,l,p);if(i.sparse!==void 0){let m=af.SCALAR,y=uo[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,S=new y(o[1],M,i.sparse.count*m),E=new c(o[2],x,i.sparse.count*l);a!==null&&(A=new Mt(A.array.slice(),A.itemSize,A.normalized)),A.normalized=!1;for(let _=0,v=S.length;_<v;_++){let L=S[_];if(A.setX(L,E[_*l]),l>=2&&A.setY(L,E[_*l+1]),l>=3&&A.setZ(L,E[_*l+2]),l>=4&&A.setW(L,E[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}A.normalized=p}return A})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=cm[f.magFilter]||wt,h.minFilter=cm[f.minFilter]||zt,h.wrapS=hm[f.wrapS]||oi,h.wrapT=hm[f.wrapT]||oi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==St&&h.minFilter!==wt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(A){let m=new Ht(A);m.needsUpdate=!0,d(m)}),t.load(Tn.resolveURL(f,r.path),g,void 0,p)})})}let u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),di(f,o),f.userData.mimeType=o.mimeType||qM(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Br,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Rr,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return rt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){let u=i[dt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Wt),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,mt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ln);let h=r.alphaMode||lf.OPAQUE;if(h===lf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===lf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ft&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ve(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ft&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ft){let u=r.emissiveFactor;a.emissive=new Be().setRGB(u[0],u[1],u[2],Wt)}return r.emissiveTexture!==void 0&&o!==Ft&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,mt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),di(u,r),t.associations.set(u,{materials:e}),r.extensions&&qs(i,u,r),u})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return um(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=KM(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=um(new _t,c,t),c.mode===Hn.TRIANGLE_STRIP?f=f.then(d=>nf(d,Ta)):c.mode===Hn.TRIANGLE_FAN&&(f=f.then(d=>nf(d,to))),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?zM(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let g=h[d],A=o[d],m,y=c[d];if(A.mode===Hn.TRIANGLES||A.mode===Hn.TRIANGLE_STRIP||A.mode===Hn.TRIANGLE_FAN||A.mode===void 0){let M=r.isSkinnedMesh===!0,x=g.hasAttribute("skinIndex")&&g.hasAttribute("skinWeight");M&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=M&&x?new jo(g,y):new Ze(g,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(A.mode===Hn.LINES)m=new na(g,y);else if(A.mode===Hn.LINE_STRIP)m=new Ds(g,y);else if(A.mode===Hn.LINE_LOOP)m=new ia(g,y);else if(A.mode===Hn.POINTS)m=new sa(g,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+A.mode);Object.keys(m.geometry.morphAttributes).length>0&&WM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),di(m,r),A.extensions&&qs(i,m,A),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&qs(i,u[0],r),u[0];let f=new $e;r.extensions&&qs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new kt(zs.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Li(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),di(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new ze;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ea(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],p=i.samplers[d.sampler],g=d.target,A=g.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;g.node!==void 0&&(o.push(this.getDependency("node",A)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],g=u[3],A=u[4],m=[];for(let M=0,x=f.length;M<x;M++){let S=f[M],E=d[M],_=p[M],v=g[M],L=A[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let B=n._createAnimationTracks(S,E,_,v,L);if(B)for(let F=0;F<B.length;F++)m.push(B[F])}let y=new Ma(r,void 0,m);return di(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,XM)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new N().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Tr:c.length>1?h=new $e:c.length===1?h=c[0]:h=new vt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),di(h,r),r.extensions&&qs(n,h,r),r.matrix!==void 0){let u=new ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new $e;n.name&&(r.name=i.createUniqueName(n.name)),di(r,n),n.extensions&&qs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(om(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof yn||f instanceof Ht)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}us[r.path]===us.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(us[r.path]){case us.weights:h=Ri;break;case us.rotation:h=Bi;break;case us.translation:case us.scale:h=rs;break;default:n.itemSize===1?h=Ri:h=rs;break}let u=i.interpolation!==void 0?HM[i.interpolation]:Ts,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let g=new h(l[d]+"."+us[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ff(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Bi?Df:qc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function YM(s,e,t){let n=e.attributes,i=new Ut;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let h=Ff(uo[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let g=Ff(uo[f.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new xn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function um(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Lf[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return lt.workingColorSpace!==Wt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),di(s,e),YM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?VM(s,e.targets,t):s})}var Nf=new WeakMap,JM=new URL("../libs/draco/draco_decoder.wasm",location.href).toString(),ZM=new URL("../libs/draco/draco_wasm_wrapper.js",location.href).toString(),$M=new URL("../libs/draco/draco_decoder.js",location.href).toString(),ab={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",location.href).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",location.href).toString()},po=class extends vn{constructor(e){super(e),this.decoderPaths={js:ZM,wasm:JM,dep_js:$M},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=Tn.resolveURL("draco_wasm_wrapper.js",e),t.wasm=Tn.resolveURL("draco_decoder.wasm",e),t.dep_js=Tn.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,i){let r=new In(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,o=>{this.parse(o,t,i)},n,i)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,mt,n).catch(n)}decodeDracoFile(e,t,n,i,r=Wt,o=()=>{}){let a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){let n=JSON.stringify(t);if(Nf.has(e)){let l=Nf.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i,r=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(r,o).then(l=>(i=l,new Promise((c,h)=>{i._callbacks[r]={resolve:c,reject:h},i.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return a.catch(()=>!0).then(()=>{i&&r&&this._releaseTask(i,r)}),Nf.set(e,{key:n,promise:a}),a}_createGeometry(e){let t=new _t;e.index&&t.setIndex(new Mt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:i,array:r,itemSize:o,stride:a,vertexColorSpace:l}=e.attributes[n],c;if(o===a)c=new Mt(r,o);else{let h=new ts(r,a);c=new ns(h,o,0)}i==="color"&&(this._assignVertexColorSpace(c,l),c.normalized=!(r instanceof Float32Array)),t.setAttribute(i,c)}return t}_assignVertexColorSpace(e,t){if(t!==mt)return;let n=new Be;for(let i=0,r=e.count;i<r;i++)n.fromBufferAttribute(e,i),lt.colorSpaceToWorking(n,mt),e.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new In(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((i,r)=>{n.load(e,i,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(i=>{let r=i[0];e||(this.decoderConfig.wasmBinary=i[1]);let o=jM.toString(),a=["/* draco decoder */",r,"","/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([a]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(r){let o=r.data;switch(o.type){case"decode":i._callbacks[o.id].resolve(o);break;case"error":i._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,r){return i._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function jM(){let s,e;onmessage=function(o){let a=o.data;switch(a.type){case"init":s=a.decoderConfig,e=new Promise(function(h){s.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(s)});break;case"decode":let l=a.buffer,c=a.taskConfig;e.then(h=>{let u=h.draco,f=new u.Decoder;try{let d=t(u,f,new Int8Array(l),c),p=d.attributes.map(g=>g.array.buffer);d.index&&p.push(d.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:d},p)}catch(d){console.error(d),self.postMessage({type:"error",id:a.id,error:d.message})}finally{u.destroy(f)}});break}};function t(o,a,l,c){let h=c.attributeIDs,u=c.attributeTypes,f,d,p=a.GetEncodedGeometryType(l);if(p===o.TRIANGULAR_MESH)f=new o.Mesh,d=a.DecodeArrayToMesh(l,l.byteLength,f);else if(p===o.POINT_CLOUD)f=new o.PointCloud,d=a.DecodeArrayToPointCloud(l,l.byteLength,f);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!d.ok()||f.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+d.error_msg());let g={index:null,attributes:[]};for(let A in h){let m=self[u[A]],y,M;if(c.useUniqueIDs)M=h[A],y=a.GetAttributeByUniqueId(f,M);else{if(M=a.GetAttributeId(f,o[h[A]]),M===-1)continue;y=a.GetAttribute(f,M)}let x=i(o,a,f,A,m,y);A==="color"&&(x.vertexColorSpace=c.vertexColorSpace),g.attributes.push(x)}return p===o.TRIANGULAR_MESH&&(g.index=n(o,a,f)),o.destroy(f),g}function n(o,a,l){let h=l.num_faces()*3,u=h*4,f=o._malloc(u);a.GetTrianglesUInt32Array(l,u,f);let d=new Uint32Array(o.HEAPF32.buffer,f,h).slice();return o._free(f),{array:d,itemSize:1}}function i(o,a,l,c,h,u){let f=l.num_points(),d=u.num_components(),p=r(o,h),g=d*h.BYTES_PER_ELEMENT,A=Math.ceil(g/4)*4,m=A/h.BYTES_PER_ELEMENT,y=f*g,M=f*A,x=o._malloc(y);a.GetAttributeDataArrayForAllPoints(l,u,p,y,x);let S=new h(o.HEAPF32.buffer,x,y/h.BYTES_PER_ELEMENT),E;if(g===A)E=S.slice();else{E=new h(M/h.BYTES_PER_ELEMENT);let _=0;for(let v=0;v<f;v++){for(let L=0;L<d;L++)E[_+L]=S[v*d+L];_+=m}}return o._free(x),{name:c,count:f,itemSize:d,array:E,stride:m}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}var eS=document.currentScript?.src||[...document.scripts].map(s=>s.src).find(s=>/\/dist\/[^/]+\.js/.test(s))||location.href,fs=()=>new URL("../assets/",eS.replace(/\/dist\/[^/]*$/,"/dist/x")).href,Na=null;function Uf(){if(Na)return Na;let s=new po;return s.setDecoderPath(`${fs()}draco/`),s.setDecoderConfig({type:"wasm"}),Na=new fo,Na.setDRACOLoader(s),Na}function Of(s,e=new Set,{minCount:t=2}={}){s.updateMatrixWorld(!0);let n=new ze().copy(s.matrixWorld).invert(),i=new Map,r=l=>{if(!e.has(l)){if(l!==s&&l.isMesh&&!l.isInstancedMesh&&!l.isSkinnedMesh&&!Array.isArray(l.material)&&l.visible&&l.geometry&&!l.morphTargetInfluences){let c=l.geometry,h=Object.keys(c.attributes).sort().join(","),u=`${l.material.uuid}|${l.castShadow}|${l.receiveShadow}|${l.renderOrder}|${h}`;i.has(u)||i.set(u,[]),i.get(u).push(l)}for(let c of l.children.slice())r(c)}};r(s);let o=0;for(let l of i.values()){if(l.length<t)continue;let c=l.map(d=>{let p=d.geometry.clone();if(!p.index){let g=p.attributes.position.count;p.setIndex(Array.from({length:g},(A,m)=>m))}for(let g of Object.keys(p.attributes))p.attributes[g].isInterleavedBufferAttribute&&p.setAttribute(g,p.attributes[g].clone());return p.applyMatrix4(new ze().multiplyMatrices(n,d.matrixWorld)),p.morphAttributes={},p}),h=Ks(c,!1);if(c.forEach(d=>d.dispose()),!h)continue;let u=l[0],f=new Ze(h,u.material);f.castShadow=u.castShadow,f.receiveShadow=u.receiveShadow,f.renderOrder=u.renderOrder,f.name="merged",s.add(f);for(let d of l)d.parent.remove(d);o+=l.length}let a=l=>{for(let c of l.children.slice())a(c),c.type==="Group"&&c.children.length===0&&!e.has(c)&&l.remove(c)};return a(s),o}var Xc=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:i,msg:r,transfer:o}=this.queue.shift();this.workersResolve[e]=i,this.workers[e].postMessage(r,o)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let i=this._getIdleWorker();i!==-1?(this._initWorker(i),this.workerStatus|=1<<i,this.workersResolve[i]=n,this.workers[i].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var Xs=class{constructor(e,t,n,i){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=i,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,i=0;for(;this._dataView.getUint8(this._offset)!==t&&i<e;)i++,this._offset++;return i<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,i)}},Ab=new Uint8Array([0]),gn=[171,75,84,88,32,50,48,187,13,10,26,10];function dm(s){return new TextDecoder().decode(s)}function pm(s){let e=new Uint8Array(s.buffer,s.byteOffset,gn.length);if(e[0]!==gn[0]||e[1]!==gn[1]||e[2]!==gn[2]||e[3]!==gn[3]||e[4]!==gn[4]||e[5]!==gn[5]||e[6]!==gn[6]||e[7]!==gn[7]||e[8]!==gn[8]||e[9]!==gn[9]||e[10]!==gn[10]||e[11]!==gn[11])throw new Error("Missing KTX 2.0 identifier.");let t={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},n=17*Uint32Array.BYTES_PER_ELEMENT,i=new Xs(s,gn.length,n,!0);t.vkFormat=i._nextUint32(),t.typeSize=i._nextUint32(),t.pixelWidth=i._nextUint32(),t.pixelHeight=i._nextUint32(),t.pixelDepth=i._nextUint32(),t.layerCount=i._nextUint32(),t.faceCount=i._nextUint32(),t.levelCount=i._nextUint32(),t.supercompressionScheme=i._nextUint32();let r=i._nextUint32(),o=i._nextUint32(),a=i._nextUint32(),l=i._nextUint32(),c=i._nextUint64(),h=i._nextUint64(),u=3*Math.max(t.levelCount,1)*8,f=new Xs(s,gn.length+n,u,!0);for(let V=0,ce=Math.max(t.levelCount,1);V<ce;V++)t.levels.push({levelData:new Uint8Array(s.buffer,s.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let d=new Xs(s,r,o,!0);d._skip(4);let p=d._nextUint16(),g=d._nextUint16(),A=d._nextUint16(),m=d._nextUint16(),y={vendorId:p,descriptorType:g,versionNumber:A,colorModel:d._nextUint8(),colorPrimaries:d._nextUint8(),transferFunction:d._nextUint8(),flags:d._nextUint8(),texelBlockDimension:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],bytesPlane:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],samples:[]},M=(m/4-6)/4;for(let V=0;V<M;V++){let ce={bitOffset:d._nextUint16(),bitLength:d._nextUint8(),channelType:d._nextUint8(),samplePosition:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&ce.channelType?(ce.sampleLower=d._nextInt32(),ce.sampleUpper=d._nextInt32()):(ce.sampleLower=d._nextUint32(),ce.sampleUpper=d._nextUint32()),y.samples[V]=ce}t.dataFormatDescriptor.length=0,t.dataFormatDescriptor.push(y);let x=new Xs(s,a,l,!0);for(;x._offset<l;){let V=x._nextUint32(),ce=x._scan(V),ye=dm(ce);if(t.keyValue[ye]=x._nextUint8Array(V-ce.byteLength-1),ye.match(/^ktx/i)){let Y=dm(t.keyValue[ye]);t.keyValue[ye]=Y.substring(0,Y.lastIndexOf("\0"))}x._skip(V%4?4-V%4:0)}if(h<=0)return t;let S=new Xs(s,c,h,!0),E=S._nextUint16(),_=S._nextUint16(),v=S._nextUint32(),L=S._nextUint32(),B=S._nextUint32(),F=S._nextUint32(),Q=[];for(let V=0,ce=Math.max(t.levelCount,1);V<ce;V++)Q.push({imageFlags:S._nextUint32(),rgbSliceByteOffset:S._nextUint32(),rgbSliceByteLength:S._nextUint32(),alphaSliceByteOffset:S._nextUint32(),alphaSliceByteLength:S._nextUint32()});let z=c+S._offset,I=z+v,P=I+L,D=P+B,U=new Uint8Array(s.buffer,s.byteOffset+z,v),H=new Uint8Array(s.buffer,s.byteOffset+I,L),k=new Uint8Array(s.buffer,s.byteOffset+P,B),K=new Uint8Array(s.buffer,s.byteOffset+D,F);return t.globalData={endpointCount:E,selectorCount:_,imageDescs:Q,endpointsData:U,selectorsData:H,tablesData:k,extendedData:K},t}var kf,zi,Qf,Gf={env:{emscripten_notify_memory_growth:function(s){Qf=new Uint8Array(zi.exports.memory.buffer)}}},Yc=class{init(){return kf||(kf=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Am).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Gf)).then(this._init):WebAssembly.instantiate(Buffer.from(Am,"base64"),Gf).then(this._init),kf)}_init(e){zi=e.instance,Gf.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!zi)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,i=zi.exports.malloc(n);Qf.set(e,i),t=t||Number(zi.exports.ZSTD_findDecompressedSize(i,n));let r=zi.exports.malloc(t),o=zi.exports.ZSTD_decompress(r,t,i,n),a=Qf.slice(r,r+o);return zi.exports.free(i),zi.exports.free(r),a}},Am="AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ";var mm="display-p3",gm="display-p3-linear";var xb={...lt.spaces[mt],outputColorSpaceConfig:{drawingBufferColorSpace:mt,toneMappingMode:"extended"}};var aS=new URL("../libs/basis/basis_transcoder.wasm",location.href).toString(),lS=new URL("../libs/basis/basis_transcoder.js",location.href).toString(),Hf=new WeakMap,zf=0,Vf,Vi=class s extends vn{constructor(e){super(e),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Xc,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await e.init(),this.detectSupport(e)}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:e.hasFeature("texture-compression-etc1"),etc2Supported:e.hasFeature("texture-compression-etc2"),dxtSupported:e.hasFeature("texture-compression-s3tc"),bptcSupported:e.hasFeature("texture-compression-bc"),pvrtcSupported:e.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:e.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:e.extensions.has("WEBGL_compressed_texture_astc")&&e.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:e.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:e.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:e.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:e.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:e.extensions.has("WEBGL_compressed_texture_pvrtc")||e.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let e=new In(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials);let t=new In(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials),t.setResponseType("arraybuffer");let n,i;this.transcoderPath===""?(n=e.loadAsync(lS),i=t.loadAsync(aS)):(e.setPath(this.transcoderPath),n=e.loadAsync("basis_transcoder.js"),t.setPath(this.transcoderPath),i=t.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([n,i]).then(([r,o])=>{let a=s.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(s.EngineFormat),"let _EngineType = "+JSON.stringify(s.EngineType),"let _TranscoderFormat = "+JSON.stringify(s.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(s.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{let c=new Worker(this.workerSourceURL),h=this.transcoderBinary.slice(0);return c.postMessage({type:"init",config:this.workerConfig,transcoderBinary:h},[h]),c})}),zf>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),zf++}return this.transcoderPending}load(e,t,n,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new In(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(e,o=>{this.parse(o,t,i)},n,i)}parse(e,t,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Hf.has(e))return Hf.get(e).promise.then(t).catch(n);this._createTexture(e).then(i=>t?t(i):null).catch(n)}_createTextureFrom(e,t){let{type:n,error:i,data:{faces:r,width:o,height:a,format:l,type:c,dfdFlags:h}}=e;if(n==="error")return Promise.reject(i);let u;if(t.faceCount===6)u=new Dr(r,l,c);else{let f=r[0].mipmaps;u=t.layerCount>1?new ra(f,o,a,t.layerCount,l,c):new ss(f,o,a,l,c)}return u.minFilter=r[0].mipmaps.length===1?wt:zt,u.magFilter=wt,u.generateMipmaps=!1,u.needsUpdate=!0,u.colorSpace=a0(t),u.premultiplyAlpha=!!(h&1),u}async _createTexture(e,t={}){let n=pm(new Uint8Array(e)),i=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||i&&!this.workerConfig.astcHDRSupported))return uS(n);let o=t,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:e,taskConfig:o},[e])).then(l=>this._createTextureFrom(l.data,n));return Hf.set(e,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),zf--}};Vi.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};Vi.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};Vi.EngineFormat={RGBAFormat:Bt,RGBA_ASTC_4x4_Format:Qi,RGB_BPTC_UNSIGNED_Format:Zr,RGBA_BPTC_Format:hs,RGBA_ETC2_EAC_Format:Gs,RGBA_PVRTC_4BPPV1_Format:ls,RGBA_S3TC_DXT5_Format:Gi,RGB_ETC1_Format:qr,RGB_ETC2_Format:ks,RGB_PVRTC_4BPPV1_Format:Kr,RGBA_S3TC_DXT1_Format:ki};Vi.EngineType={UnsignedByteType:et,HalfFloatType:Rt,FloatType:qt};Vi.BasisWorker=function(){let s,e,t,n=_EngineFormat,i=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(p){let g=p.data;switch(g.type){case"init":s=g.config,a(g.transcoderBinary);break;case"transcode":e.then(()=>{try{let{faces:A,buffers:m,width:y,height:M,hasAlpha:x,format:S,type:E,dfdFlags:_}=l(g.buffer);self.postMessage({type:"transcode",id:g.id,data:{faces:A,width:y,height:M,hasAlpha:x,format:S,type:E,dfdFlags:_}},m)}catch(A){console.error(A),self.postMessage({type:"error",id:g.id,error:A.message})}});break}});function a(p){e=new Promise(g=>{t={wasmBinary:p,onRuntimeInitialized:g},BASIS(t)}).then(()=>{t.initializeBasis(),t.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(p){let g=new t.KTX2File(new Uint8Array(p));function A(){g.close(),g.delete()}if(!g.isValid())throw A(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let m;if(g.isUASTC())m=o.UASTC;else if(g.isETC1S())m=o.ETC1S;else if(g.isHDR())m=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let y=g.getWidth(),M=g.getHeight(),x=g.getLayers()||1,S=g.getLevels(),E=g.getFaces(),_=g.getHasAlpha(),v=g.getDFDFlags(),{transcoderFormat:L,engineFormat:B,engineType:F}=u(m,y,M,_);if(!y||!M||!S)throw A(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw A(),new Error("THREE.KTX2Loader: .startTranscoding failed");let Q=[],z=[];for(let I=0;I<E;I++){let P=[];for(let D=0;D<S;D++){let U=[],H,k;for(let V=0;V<x;V++){let ce=g.getImageLevelInfo(D,V,I);I===0&&D===0&&V===0&&(ce.origWidth%4!==0||ce.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),S>1?(H=ce.origWidth,k=ce.origHeight):(H=ce.width,k=ce.height);let ye=new Uint8Array(g.getImageTranscodedSizeInBytes(D,V,0,L)),Y=g.transcodeImage(ye,D,V,I,L,0,-1,-1);if(F===i.HalfFloatType&&(ye=new Uint16Array(ye.buffer,ye.byteOffset,ye.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!Y)throw A(),new Error("THREE.KTX2Loader: .transcodeImage failed.");U.push(ye)}let K=d(U);P.push({data:K,width:H,height:k}),z.push(K.buffer)}Q.push({mipmaps:P,width:y,height:M,format:B,type:F})}return A(),{faces:Q,buffers:z,width:y,height:M,hasAlpha:_,dfdFlags:v,format:B,type:F}}let c=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[i.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[i.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[i.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[i.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[i.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[i.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[i.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[i.UnsignedByteType,i.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[i.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],h={[o.ETC1S]:c.filter(p=>p.basisFormat.includes(o.ETC1S)).sort((p,g)=>p.priorityETC1S-g.priorityETC1S),[o.UASTC]:c.filter(p=>p.basisFormat.includes(o.UASTC)).sort((p,g)=>p.priorityUASTC-g.priorityUASTC),[o.UASTC_HDR]:c.filter(p=>p.basisFormat.includes(o.UASTC_HDR)).sort((p,g)=>p.priorityHDR-g.priorityHDR)};function u(p,g,A,m){let y=h[p];for(let M=0;M<y.length;M++){let x=y[M];if(x.if&&!s[x.if]||!x.basisFormat.includes(p)||m&&x.transcoderFormat.length<2||x.needsPowerOfTwo&&!(f(g)&&f(A)))continue;let S=x.transcoderFormat[m?1:0],E=x.engineFormat[m?1:0],_=x.engineType[0];return{transcoderFormat:S,engineFormat:E,engineType:_}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function f(p){return p<=2?!0:(p&p-1)===0&&p!==0}function d(p){if(p.length===1)return p[0];let g=0;for(let y=0;y<p.length;y++){let M=p[y];g+=M.byteLength}let A=new Uint8Array(g),m=0;for(let y=0;y<p.length;y++){let M=p[y];A.set(M,m),m+=M.byteLength}return A}};var cS=new Set([Bt,ci,cn,hi]),hS=new Set([91]),Wf={109:Bt,103:cn,100:hi,97:Bt,83:cn,76:hi,91:Bt,43:Bt,37:Bt,22:cn,16:cn,15:hi,9:hi,123:ci,122:ci,152:Gs,148:ks,153:Xr,154:Yr,155:Qs,156:Jr,1000066e3:Qi,158:Qi,157:Qi,1000066004:cs,166:cs,165:cs,134:ki,133:ki,132:as,131:as,138:Gi,137:Gi,140:jr,139:$r,142:eo,141:Hs,146:hs,145:hs,1000054005:ls,1000054001:ls,1000054004:Os,1000054e3:Os},Ys={109:qt,103:qt,100:qt,97:Rt,83:Rt,76:Rt,91:Ni,43:et,37:et,22:et,16:et,15:et,9:et,123:Wr,122:Ui,152:et,148:et,153:et,154:et,155:et,156:et,1000066e3:Rt,158:et,157:et,1000066004:Rt,166:et,165:et,134:et,133:et,132:et,131:et,138:et,137:et,140:et,139:et,142:et,141:et,146:et,145:et,1000054005:et,1000054001:et,1000054004:et,1000054e3:et};async function uS(s){let{vkFormat:e}=s;if(Wf[e]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+e);Ys[e]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+e);let t;s.supercompressionScheme===2&&(Vf||(Vf=new Promise(async o=>{let a=new Yc;await a.init(),o(a)})),t=await Vf);let n=[];for(let o=0;o<s.levels.length;o++){let a=Math.max(1,s.pixelWidth>>o),l=Math.max(1,s.pixelHeight>>o),c=s.pixelDepth?Math.max(1,s.pixelDepth>>o):0,h=s.levels[o],u;if(s.supercompressionScheme===0)u=h.levelData;else if(s.supercompressionScheme===2)u=t.decode(h.levelData,h.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;Ys[e]===qt?f=new Float32Array(u.buffer,u.byteOffset,u.byteLength/Float32Array.BYTES_PER_ELEMENT):Ys[e]===Rt||Ys[e]===Ni?f=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/Uint16Array.BYTES_PER_ELEMENT):Ys[e]===Wr||Ys[e]===Ui?f=new Uint32Array(u.buffer,u.byteOffset,u.byteLength/Uint32Array.BYTES_PER_ELEMENT):f=u,n.push({data:f,width:a,height:l,depth:c})}let i=s.levelCount===0||n.length>1,r;if(cS.has(Wf[e]))r=s.pixelDepth===0?new $n(n[0].data,s.pixelWidth,s.pixelHeight):new wr(n[0].data,s.pixelWidth,s.pixelHeight,s.pixelDepth),r.mipmaps=n,r.minFilter=i?zr:St,r.magFilter=St,r.generateMipmaps=s.levelCount===0,r.normalized=hS.has(e);else{if(s.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(s.faceCount===6){let o=[];for(let a=0;a<6;a++){let l=[];for(let c of n){let h=c.data.length/6;l.push({data:c.data.subarray(a*h,(a+1)*h),width:c.width,height:c.height})}o.push({mipmaps:l,width:s.pixelWidth,height:s.pixelHeight})}r=new Dr(o)}else r=new ss(n,s.pixelWidth,s.pixelHeight);r.minFilter=i?zt:wt,r.magFilter=wt}return r.type=Ys[e],r.format=Wf[e],r.colorSpace=a0(s),r.needsUpdate=!0,r}function a0(s){let e=s.dataFormatDescriptor[0];return e.colorPrimaries===1?e.transferFunction===2?mt:Wt:e.colorPrimaries===10?e.transferFunction===2?mm:gm:e.colorPrimaries===0?Mn:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${e.colorPrimaries}"`),Mn)}function Xf(s){let e=new Ft({map:s.texture,color:15331058,fog:!1,toneMapped:!1});return e.name="M_MirrorView",e}var Nb=new N(0,0,1);var l0='Bahnschrift, "Arial Narrow", Arial, sans-serif',Jc=512,Yf=232,ka="0123456789RNDLP:.- ",Ao=8,Ua=128,c0=ka.length-1,Oa=(s,e,t,n,i)=>Array.from({length:s},(r,o)=>[e+(o-(s-1)/2)*i,t,n]),Jf=[[256,120,190],...Oa(3,90,104,104,44),...Oa(5,420,104,80,33),...Oa(3,46,211,48,20),...Oa(6,256,211,48,19),...Oa(3,470,211,48,20)],mo={gear:0,speed:1,rpm:4,lap:9,time:12,pos:18},Zc=class{constructor(e,{units:t,accent:n,night:i}){this.fresh=0,this.last="",this.mph=t==="mph",this.ev=e.engine.type==="ev",this.next=0,this.back=this.sheet(Jc,Yf,r=>{r.fillStyle="#04070b",r.fillRect(0,0,Jc,Yf),r.fillStyle=n,r.fillRect(12,182,Jc-24,4),r.textAlign="center",r.textBaseline="alphabetic",r.fillStyle="#9fb2c4",r.font=`700 32px ${l0}`,r.fillText(this.mph?"MPH":"KM/H",90,172),r.fillText("RPM",420,172)}),this.back.colorSpace=mt,this.font=this.sheet(Ao*Ua,Math.ceil(ka.length/Ao)*Ua,(r,o,a)=>{r.fillStyle="#000",r.fillRect(0,0,o,a),r.fillStyle="#fff",r.textAlign="center",r.textBaseline="middle",r.font=`700 104px ${l0}`,[...ka].forEach((l,c)=>r.fillText(l,(c%Ao+.5)*Ua,(Math.floor(c/Ao)+.54)*Ua,Ua*.9))}),this.chars=new Float32Array(Jf.length).fill(c0),this.uniforms={uFont:{value:this.font},uChar:{value:this.chars},uSlot:{value:Jf.map(r=>new N(...r))},uRevs:{value:new N}},this.mat=oo(new Ft({name:"ck_screen",map:this.back,fog:!1,color:new Be().setScalar(i?.42:1.15)}),"cockpit-display",r=>{Object.assign(r.uniforms,this.uniforms);let o=Jf.length,a=Math.ceil(ka.length/Ao);r.fragmentShader=`uniform sampler2D uFont; uniform float uChar[ ${o} ]; uniform vec3 uSlot[ ${o} ]; uniform vec3 uRevs;
`+Ws(r.fragmentShader,"#include <map_fragment>",`
	{ vec2 p = vMapUv * vec2( ${Jc}.0, ${Yf}.0 ), px = dFdx( p ), py = dFdy( p ), grid = vec2( ${Ao}.0, ${a}.0 ); float ink = 0.0;
	  diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.02, 0.05, 0.5 ), uRevs.y );
	  for ( int i = 0; i < ${o}; i ++ ) { vec3 s = uSlot[ i ]; vec2 q = ( p - s.xy ) / s.z + 0.5; if ( abs( q.x - 0.5 ) > 0.34 || abs( q.y - 0.5 ) > 0.5 ) continue;
	    float c = uChar[ i ]; vec2 k = vec2( mod( c, grid.x ), floor( c / grid.x ) ); ink = max( ink, textureGrad( uFont, ( k + q ) / grid, px / s.z / grid, py / s.z / grid ).r ); }
	  diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 1.0 ), ink );
	  float cell = ( p.x - 12.0 ) / 15.3, id = floor( cell ), w = fwidth( cell ) + 0.02; vec2 inside = vec2( smoothstep( 0.0, w, fract( cell ) ) * ( 1.0 - smoothstep( 0.8 - w, 0.8, fract( cell ) ) ), step( 8.0, p.y ) * step( p.y, 46.0 ) );
	  if ( id >= 0.0 && id < 32.0 ) diffuseColor.rgb = mix( diffuseColor.rgb, id < uRevs.x ? ( id > 27.5 ? vec3( 1.0, 0.04, 0.02 ) : id > 21.5 ? vec3( 1.0, 0.52, 0.03 ) : vec3( 0.04, 0.62, 0.18 ) ) : vec3( 0.007, 0.011, 0.016 ), inside.x * inside.y );
	  if ( uRevs.z > 0.5 && abs( p.x - 256.0 ) < 60.0 && abs( p.y - 52.0 ) < 3.0 ) diffuseColor.rgb = vec3( 0.04, 0.8, 0.2 ); }`)})}sheet(e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d",{alpha:!1}),e,t);let r=new wi(i);return r.flipY=!1,r.anisotropy=4,r.name="cockpit-display",r}put(e,t,n){for(let i=0;i<t;i++){let r=n.length-t+i;this.chars[e+i]=r<0?c0:ka.indexOf(n[r])}}draw(e,t){let n=performance.now(),i=e.p.engine,r=i.redline||9e3,o=i.limiter||r,a=this.uniforms.uRevs.value;if(a.x=Math.round(e.rpm/o*32),a.y=!this.ev&&e.rpm>r*.97&&n%160<80?1:0,a.z=e.drsOpen?1:0,this.put(mo.gear,1,e.gear<0?"R":e.gear===0?"N":this.ev?"D":String(e.gear)),this.fresh=0,n<this.next)return;this.next=n+110,this.put(mo.speed,3,String(Math.round(e.speed*(this.mph?2.23694:3.6)))),this.put(mo.rpm,5,String(Math.round(e.rpm/100)*100)),this.put(mo.lap,3,`L${t.lap||"-"}`),this.put(mo.pos,3,t.pos?`P${t.pos}`:"");let l=t.time,c=Math.floor(l/60),h=l-c*60;this.put(mo.time,6,l>=0&&c<10?`${c}:${h<10?"0":""}${(Math.floor(h*10)/10).toFixed(1)}`:"-:--.-");let u=this.chars.join();u!==this.last&&(this.last=u,this.fresh=1.18)}dispose(){this.back.dispose(),this.font.dispose(),this.mat.dispose()}};var h0=["low","medium","high","ultra"],$c=null;function go(){if($c)return $c;let s="Unknown graphics";try{let i=document.createElement("canvas").getContext("webgl2");if(i){let r=i.getExtension("WEBGL_debug_renderer_info");s=String(r?i.getParameter(r.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER)),i.getExtension("WEBGL_lose_context")?.loseContext()}else s="No WebGL 2"}catch{}let e=s.replace(/^ANGLE \([^,]*,\s*/,"");e=e.split(/ \(0x| Direct3D| OpenGL| Vulkan| Metal|, /)[0].replace(/\)$/,"").replace(/\s+/g," ").trim();let t="dedicated";/swiftshader|llvmpipe|software|basic render|no webgl/i.test(s)?t="software":/intel|uhd|iris|hd graphics|mali|adreno|powervr|videocore|apple gpu|radeon\(tm\) graphics|vega \d+ graphics/i.test(s)&&(t="integrated");let n=/rtx|radeon rx [6-9]\d{3}|apple m\d (pro|max|ultra)|arc a7/i.test(s);return $c={name:e,kind:t,highEnd:n},$c}var u0="horizon-run-gpu-speed",fS=1024,Js=null;function d0(){if(Js!==null)return Js;let s=go().name;try{let e=JSON.parse(localStorage.getItem(u0)||"null");if(e&&e.name===s&&e.ms>0)return Js=e.ms}catch{}if(go().kind==="software")return Js=1e3;Js=dS()||12;try{localStorage.setItem(u0,JSON.stringify({name:s,ms:Math.round(Js*100)/100}))}catch{}return Js}function dS(){try{let s=document.createElement("canvas");s.width=s.height=fS;let e=s.getContext("webgl2",{antialias:!1,powerPreference:"high-performance"});if(!e)return 0;let t=e.createProgram(),n=(l,c)=>{let h=e.createShader(l);e.shaderSource(h,c),e.compileShader(h),e.attachShader(t,h)};n(e.VERTEX_SHADER,`#version 300 es
void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`),n(e.FRAGMENT_SHADER,`#version 300 es
precision highp float; out vec4 o; uniform float t; void main(){ vec3 v = vec3(gl_FragCoord.xy * 0.01, t); for (int i = 0; i < 48; i++) v = fract(v.yzx * 1.31 + sin(v * 3.7) * 0.5) + 0.1; o = vec4(v, 1.0); }`),e.linkProgram(t),e.useProgram(t);let i=e.getUniformLocation(t,"t"),r=new Uint8Array(4),o=1e9,a=performance.now();for(let l=0;l<14&&performance.now()-a<260;l++){let c=performance.now();for(let h=0;h<2;h++)e.uniform1f(i,l+h*.1),e.drawArrays(e.TRIANGLES,0,3);e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,r),l>1&&(o=Math.min(o,(performance.now()-c)/2))}return e.getExtension("WEBGL_lose_context")?.loseContext(),o<1e9?o:0}catch{return 0}}var f0="horizon-run-auto-step";function pS(s=0){let e=null;try{e=JSON.parse(localStorage.getItem(f0)||"null")}catch{}let t=go().name,n=e&&e.name===t?e:{name:t,by:0,tried:0};if(s){n.by=Math.max(-2,Math.min(1,n.by+s)),s<0&&(n.tried=1);try{localStorage.setItem(f0,JSON.stringify(n))}catch{}}return n}var jc=[1,2.2,16];function p0(s,e="auto"){if(h0.includes(s))return s;if(e==="integrated")return"medium";if(e==="dedicated")return"ultra";let t=d0(),n=t<jc[0]?3:t<jc[1]?2:t<jc[2]?1:0;return h0[Math.max(0,Math.min(3,n+pS().by))]}var AS=(s="auto")=>s==="integrated"||s!=="dedicated"&&d0()>=jc[1],$f=(s="auto")=>s==="integrated"||go().kind!=="dedicated"&&AS(s);var jf=null,Ga=null,m0=()=>!!jf;var A0=["FL","FR","RL","RR"],mS=["head","drl","tail","brake","indL","indR","rain","spare"];function Zf(){if(Ga)return Ga;if(location.protocol==="file:")return Ga=Promise.resolve(!1);let s=document.createElement("canvas").getContext("webgl2"),e=r=>!!s.getExtension(r),t=new Vi().setTranscoderPath(`${fs()}basis/`).detectSupport({extensions:{has:e,get:r=>s.getExtension(r)}}),n=new po().setDecoderPath(`${fs()}draco/`);return Ga=new fo().setDRACOLoader(n).setKTX2Loader(t).loadAsync(`${fs()}models/car_gt_v2.glb`).then(r=>(jf=gS(r.scene),s.getExtension("WEBGL_lose_context")?.loseContext(),!0)).catch(r=>(console.warn("GT car not loaded:",r?.message||r),!1)),Ga}var ds=(s,e)=>{for(let t=s;t;t=t.parent)if(e.includes(t.name))return t.name;return null};function eh(s,e,t){let n=new Map;for(let i of s){let r=i.geometry.clone().applyMatrix4(new ze().multiplyMatrices(e,i.matrixWorld)),o=t(i),a=["position","normal","uv","uv1",...o.startsWith("GT_Trim")||o==="GT_Cabin"||o==="GT_Gloves"?["color"]:[]];for(let l of Object.keys(r.attributes))a.includes(l)||r.deleteAttribute(l);n.has(o)||n.set(o,[]),n.get(o).push(r)}return[...n].map(([i,r])=>{let o=r.length>1?Ks(r,!1):r[0];if(!o)throw new Error(`could not merge ${i}`);return o.computeBoundingSphere(),o.computeBoundingBox(),{name:i,geo:o}})}var _o=s=>s.material.name.replace(/\.\d+$/,"");function gS(s){s.updateMatrixWorld(!0);let e=new Map,t=f=>s.getObjectByName(f),n=f=>{let d=[];return f.traverse(p=>{p.isMesh&&d.push(p)}),d};s.traverse(f=>{if(f.isMesh&&f.material&&!ds(f,["car_gt_v2_COL"])){let d=f.material;e.has(_o(f))||e.set(_o(f),d);for(let p of[d.map,d.normalMap,d.roughnessMap,d.aoMap])p&&(p.anisotropy=$f(Pn().settings.gpu)?2:8)}});let i=[0,1,2].map(f=>{let d=t(`car_gt_v2_LOD${f}`),p=f?`_LOD${f}`:"",g=d.matrixWorld.clone().invert(),A=f?["WingFlap"+p]:["WingFlap","steering_column","Driver_Helmet","Driver_Body","Arm_Upper_L","Arm_Upper_R","Arm_Fore_L","Arm_Fore_R","Display_Dash","Mirror_C","Mirrors"],m=A0.map(E=>`wheel_${E}${p}`),y=["Interior","Driver","DoorCard_L","DoorCard_R","Cabin_LOD1"],M=["CanopyFrame","RoofPanel","Seals","SunStrip","HoodVents","Wiper"],x=E=>_o(E)!=="GT_Trim"?_o(E):ds(E,["Gloves"])?"GT_Gloves":!f&&ds(E,y)?"GT_Cabin":!f&&!A.some(_=>ds(E,[_]))&&!ds(E,M)?"GT_TrimOut":"GT_Trim",S={static:eh(n(d).filter(E=>!ds(E,A)&&!ds(E,m)),g,x),parts:{},wheels:[]};for(let E of A){let _=t(E),v=_.matrixWorld.clone().invert();S.parts[E.replace(p,"")]={items:eh(n(_),v,x),matrix:new ze().multiplyMatrices(g,_.matrixWorld)}}for(let E of A0){let _=t(`wheel_${E}${p}`),v=t(`spin_${E}${p}`),L=_.matrixWorld.clone().invert();S.wheels.push({spin:eh(n(v),L,_o),fixed:eh(n(_).filter(B=>!ds(B,[v.name])),L,_o)})}return S.tris=n(d).reduce((E,_)=>E+_.geometry.index.count/3,0),S}),r={};for(let f of["exhaust_L","exhaust_R","cam_cockpit","light_head_L","light_head_R","mirror_L","mirror_R","shoulder_L","shoulder_R"])r[f]=t(f).getWorldPosition(new N);r.wrist=t("wrist").position.clone();let o=(f,d,p,g,A)=>{let m=f.attributes.uv,y=new Float32Array(m.count*2);for(let M=0;M<m.count;M++)y[M*2]=(m.getX(M)*1024-d)/g,y[M*2+1]=(m.getY(M)*512-p)/A;f.setAttribute("uv",new Mt(y,2))};o(i[0].parts.Display_Dash.items[0].geo,0,0,512,272);for(let f of i)for(let d of f.static)d.name==="GT_Live"&&o(d.geo,522,8,488,332);for(let f of i.slice(1)){let d=f.static.find(E=>E.name==="GT_Live"),p=f.static.find(E=>E.name==="GT_Lights");if(!d||!p)continue;let g=d.geo.index,A=d.geo.attributes.uv,m=[],y=[];for(let E=0;E<g.count;E+=3)(A.getX(g.getX(E))<-.05?y:m).push(g.getX(E),g.getX(E+1),g.getX(E+2));if(!y.length)continue;let M=d.geo.clone();M.setIndex(y),M.setAttribute("uv",new Mt(new Float32Array(A.count*2).map((E,_)=>_&1?.5:7.5/8),2)),d.geo.setIndex(m);let x=p.geo.clone();for(let E of Object.keys(M.attributes))x.attributes[E]||M.deleteAttribute(E);for(let E of Object.keys(x.attributes))M.attributes[E]||x.deleteAttribute(E);let S=E=>{for(let _ of["position","normal","uv","uv1"])if(E.attributes[_]&&!(E.attributes[_].array instanceof Float32Array)){let v=E.attributes[_],L=new Float32Array(v.count*v.itemSize);for(let B=0;B<v.count;B++)for(let F=0;F<v.itemSize;F++)L[B*v.itemSize+F]=v.getComponent(B,F);E.setAttribute(_,new Mt(L,v.itemSize))}return E.index.array instanceof Uint32Array||E.setIndex(new Mt(new Uint32Array(E.index.array),1)),E};p.geo=Ks([S(x),S(M)],!1),p.geo.computeBoundingSphere(),p.geo.computeBoundingBox()}let a=new Ut;for(let f of i[0].static)a.union(f.geo.boundingBox);let l=e.get("GT_Paint"),c={GT_Paint:"M_CarPaint",GT_Glass:"M_Glass",GT_Live:"M_Number"},h=f=>({name:c[f.name]||f.name,geo:f.geo});e.ao=l.aoMap,e.wear={map:l.map,roughnessMap:l.roughnessMap};let u={lib:e,lods:i.map(f=>({four:!0,body:f.static.map(h),parts:{spoiler:{items:f.parts.WingFlap.items.map(h),matrix:f.parts.WingFlap.matrix}},wheels:f.wheels}))};return{lib:e,levels:i,at:r,box:a,fleet:u}}var _S=s=>{let e=new $n(new Uint8Array(s.flat()),s.length,1);return e.needsUpdate=!0,e};function g0(s,e,t,n={}){let{lib:i,levels:r,at:o,box:a}=jf,l=[],c=T=>(l.push(T),T),h={},u=ao[e.preset]||un[e.finish]||un.metallic,f=i.get("GT_Paint"),d=c(Qc({...u,baseColor:e.body,...n.paint||{}},{aoMap:f.aoMap,wear:i.wear}));h.GT_Paint=d,h.GT_Trim=c(i.get("GT_Trim").clone()),h.GT_Trim.vertexColors=!0,h.GT_TrimOut=h.GT_Trim,h.GT_Trim.envMapIntensity=.8;let p={value:new Be(.02,.02,.02)};if(h.GT_Cabin=c(i.get("GT_Trim").clone()),Object.assign(h.GT_Cabin,{vertexColors:!0,envMapIntensity:.28,name:"GT_Cabin"}),h.GT_Gloves=h.GT_Cabin,oo(h.GT_Cabin,"gt-cabin",T=>{T.uniforms.uCabinFill=p,T.fragmentShader=`uniform vec3 uCabinFill;
`+Ws(T.fragmentShader,"#include <emissivemap_fragment>","totalEmissiveRadiance += diffuseColor.rgb * uCabinFill;")}),$f(Pn().settings.gpu))for(let T of[h.GT_Trim,h.GT_Cabin])T.normalMap=T.metalnessMap=null,T.metalness=0;h.GT_Glass=c(new Ct({name:"M_Glass",color:658960,roughness:.02,clearcoat:1,clearcoatRoughness:0,transparent:!0,opacity:.24,depthWrite:!1,envMapIntensity:1.3}));let g=_S(mS.map(()=>[0,0,0,255]));h.GT_Lights=c(i.get("GT_Lights").clone()),Object.assign(h.GT_Lights,{emissiveMap:g,emissiveIntensity:6,vertexColors:!1}),l.push(g);let A="",m=co(t,e.accent);m.flipY=!1,h.GT_Live=c(new rt({name:"M_Number",map:m,alphaTest:.5,roughness:.4}));let y=new $n(new Uint8Array([0,0,0,255,0,0,0,255,0,0,0,255,0,0,0,255,255,255,255,255,0,0,0,255,0,0,0,255,0,0,0,255]),4,2);y.needsUpdate=!0,l.push(y);let M=[0,1].map(()=>{let T=c(i.get("GT_Wheel").clone());return T.vertexColors=!1,T.emissive=new Be(16724736),T.emissiveMap=y,T.emissiveIntensity=0,T}),x=n.live?new Zc(s,{units:Pn().settings.units,accent:"#ff9a1e",night:!1}):null;x&&l.push(x);let S=c(new rt({color:329224,roughness:.2})),E=new $e,_=new $e,v=new $e,L=s.cgHeight,B=s.wheelRadius;E.add(_),_.add(v),_.position.y=L,v.position.y=-L;let F=s.wheelbase*(1-s.frontWeight),Q=s.wheelbase*s.frontWeight,z=[[s.trackF/2,F,0],[-s.trackF/2,F,0],[s.trackR/2,-Q,1],[-s.trackR/2,-Q,1]].map(([T,be,Pe])=>{let Ie=new $e,fe=new $e;return Ie.position.set(T,B,be),Ie.add(fe),E.add(Ie),{pivot:Ie,spin:fe,axle:Pe,lods:[]}}),I=(T,be,Pe=h[T.name])=>{let Ie=new Ze(T.geo,Pe);return Ie.name=T.name,Ie.castShadow=be<2&&(T.name==="GT_Paint"||T.name.startsWith("GT_Trim")||T.name==="GT_Wheel"),Ie.receiveShadow=!["GT_Glass","GT_Lights","GT_Live"].includes(T.name),T.name==="GT_Glass"&&(Ie.renderOrder=2),Ie},P=[],D=[],U=(T,be,Pe,Ie)=>{let fe=T.attributes.position,Xe=T.attributes.normal,Ae=T.index,Se=[],b=[],C=[],W=new Ut,ge=new N,se=[];for(let R=0;R<Ae.count;R+=3)(!be||Math.sign(fe.getX(Ae.getX(R)))===be)&&se.push(Ae.getX(R),Ae.getX(R+1),Ae.getX(R+2));for(let R of se)W.expandByPoint(ge.fromBufferAttribute(fe,R));let Me=W.getCenter(new N),Te=W.getSize(new N),ae=Te.x/Ie;for(let R of se)Se.push(fe.getX(R),fe.getY(R),fe.getZ(R)),b.push(Xe.getX(R),Xe.getY(R),Xe.getZ(R)),C.push(.5+(fe.getX(R)-Me.x)/Te.x,.5+(fe.getY(R)-Me.y)/ae);let le=new _t;for(let[R,O,$]of[["position",Se,3],["normal",b,3],["uv",C,2]])le.setAttribute(R,new it(O,$));D.push(le);let we=new Ze(le,Pe);return we.name="mirror-view",we.userData.mid=Me,we},H=c(new rt({color:10134701,metalness:1,roughness:.08})),k={},K=r.map((T,be)=>{let Pe=new $e;Pe.name=`LOD${be}`,Pe.visible=be===0;for(let Ie of T.static)Pe.add(I(Ie,be));for(let[Ie,fe]of Object.entries(T.parts)){let Xe=new $e;Xe.name=Ie,fe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale);let Ae=new $e;Xe.add(Ae),Pe.add(Xe),(k[Ie]||(k[Ie]=[])).push(Ae);for(let Se of fe.items){if(Ie==="Display_Dash"){let W=I(Se,2,x?x.mat:S);W.name="gt-display",Ae.add(W),k.face=W;continue}if(Se.name==="GT_Live"){if(Ie==="Mirrors")for(let[W,ge]of[1,-1].entries()){let se=U(Se.geo,ge,n.mirrors?n.mirrors.materials[W]:H,2.2857142857142856);P.push(se.userData.mid.clone().add(new N(0,0,-.03))),Ae.add(se)}else Ae.add(U(Se.geo,0,n.mirrors?c(Xf(n.mirrors.targets[0])):H,16/7));continue}let b=Ie!=="WingFlap"&&Ie!=="Mirrors",C=I(b&&Se.name==="GT_Trim"?{...Se,name:"GT_Cabin"}:Se,be);b&&(C.castShadow=!1),Ae.add(C)}}return v.add(Pe),z.forEach((Ie,fe)=>{let Xe=new $e,Ae=new $e;for(let Se of T.wheels[fe].spin)Xe.add(I(Se,be,M[Ie.axle]));for(let Se of T.wheels[fe].fixed)Ae.add(I(Se,be,M[Ie.axle]));Xe.visible=Ae.visible=be===0,Ie.spin.add(Xe),Ie.pivot.add(Ae),Ie.lods.push([Xe,Ae])}),Pe}),V=new Ze(new An(s.dims.width*1.3,(a.max.z-a.min.z)*1.1),c(new Ft({map:Hi("rgba(0,0,0,0.8)","rgba(0,0,0,0)",128),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})));V.rotation.x=-Math.PI/2,V.position.set(0,.025,(a.max.z+a.min.z)/2),V.renderOrder=1,E.add(V);let ce=["exhaust_L","exhaust_R"].map(T=>{let be=new vt;return be.position.copy(o[T]),v.add(be),be}),ye=null;n.headlight&&(ye=new kn(16054015,0,140,.45,.55,1.4),ye.position.set(0,o.light_head_L.y,o.light_head_L.z),ye.target.position.set(0,0,a.max.z+25),E.add(ye,ye.target));let Y=((n.rearWing??6)-6)*.03,J=k.steering_column[0],ee=J.parent,xe=new N(0,0,1),de=new N,ue=new N,Ge=new N,q=new N,re=.29,me=.255,X={inside:!1},oe=1.45,ne={head:{emissiveIntensity:1},tail:{emissiveIntensity:.7},brake:{emissiveIntensity:.05},rain:{emissiveIntensity:0}};z.forEach(T=>{T.discMat=M[T.axle]});function ie(T){J.rotation.z=-oe*Math.tanh(T*4.4/oe),J.updateMatrix(),ee.updateMatrix();for(let[be,Pe]of[["L",1],["R",-1]]){let Ie=o[`shoulder_${be}`],fe=de.set(Pe*o.wrist.x,o.wrist.y,o.wrist.z).applyMatrix4(J.matrix).applyMatrix4(ee.matrix),Xe=ue.subVectors(fe,Ie),Ae=Xe.length();Xe.divideScalar(Ae);let Se=Math.max(0,Ae-(re+me)*.985);Ae-=Se;let b=k[`Arm_Upper_${be}`][0].parent,C=k[`Arm_Fore_${be}`][0].parent;b.position.copy(Ie).addScaledVector(Xe,Se);let W=(re*re-me*me+Ae*Ae)/(2*Ae),ge=Math.sqrt(Math.max(0,re*re-W*W)),se=Ge.set(Pe*.55,-1,-.15);se.addScaledVector(Xe,-se.dot(Xe)).normalize();let Me=q.copy(b.position).addScaledVector(Xe,W).addScaledVector(se,ge);C.position.copy(Me),b.quaternion.setFromUnitVectors(xe,se.subVectors(Me,b.position).normalize()),C.quaternion.setFromUnitVectors(xe,se.subVectors(fe,Me).normalize())}}let pe=k.Driver_Helmet[0],Re=new N((o.shoulder_L.x+o.shoulder_R.x)/2,.83,-.33),Ne=new On(0,0,0,"YXZ");pe.parent.updateMatrix(),Re.applyMatrix4(pe.parent.matrix.clone().invert());let Je={yaw:0,roll:0,nod:0};function Ve(T,be,Pe){let Ie=(Xe,Ae,Se)=>{Je[Xe]+=(Ae-Je[Xe])*Se},fe=(Xe,Ae)=>Ae*Math.tanh(Xe/Ae);Ie("yaw",fe(T*1.6,.34),.1),Ie("roll",fe(-be*.055,.13),.12),Ie("nod",fe(-Pe*.045,.1),.14),Ne.set(Je.nod,Je.yaw,Je.roll),pe.quaternion.setFromEuler(Ne),pe.position.copy(Re).applyQuaternion(pe.quaternion).negate().add(Re)}let ot={root:E,body:_,shell:v,contact:V,wheels:z,exhaust:ce,headlight:ye,wing:k.WingFlap[0],flap:k.WingFlap[0],steerNode:J,gt:!0,supercar:!0,detailed:!0,lod:0,mats:{paint:d,tail:ne.tail,brake:ne.brake,head:ne.head,rain:ne.rain,caliper:M[0]},worn:T=>({M_CarPaint:d,M_Number:h.GT_Live,M_Glass:h.GT_Glass,GT_Wheel:M[0]})[T]||h[T]||H,receives:T=>!["M_Glass","M_Number","GT_Lights"].includes(T),lights:{head:[],tail:[],rain:null},bounds:{zF:a.max.z,zR:a.min.z},triangles:r.map(T=>T.tris),mirrorSpots:P.length&&n.mirrors?P:null,exhaustAt:[new N(0,o.exhaust_L.y,o.exhaust_L.z-.15)],eye:o.cam_cockpit.clone(),motionShapes(){let T=r[2],be=T.static.map(Pe=>({geo:Pe.geo,node:v}));return z.forEach((Pe,Ie)=>{for(let fe of T.wheels[Ie].spin)be.push({geo:fe.geo,node:Pe.pivot,wheel:Pe})}),be},update(T,be={}){let Pe=be.view||T;_.rotation.x=Pe.susp.pitch,_.rotation.z=-Pe.susp.roll,_.position.y=L+Pe.susp.heave;for(let Se=0;Se<4;Se++){let b=Pe.wheels[Se],C=z[Se];C.pivot.rotation.y=b.steer,C.pivot.position.y=B+(b.zRel||0),C.spin.rotation.x=b.rot,C.angle=b.rot,C.omega=b.omega||0}for(let Se=0;Se<2;Se++)M[Se].emissiveIntensity=Math.max(0,(T.brakeTemp[Se]-420)/320)*2.5;if(this.lod===0){let Se=(Pe.wheels[0].steer+Pe.wheels[1].steer)/2;ie(Se),Ve(Se,T.gLat||0,T.gLong||0)}let Ie=T.controls.brake>.05,fe=be.night||be.wet,Xe=`${Ie}${!!fe}${!!be.wet}${!!be.night}`;if(Xe!==A){A=Xe;let Se=g.image.data,b=(ge,se,Me,Te)=>{Se[ge*4]=se,Se[ge*4+1]=Me,Se[ge*4+2]=Te},C=fe?255:40;b(0,C,C*.97,C*.93),b(1,110,114,122),b(2,fe?48:30,0,0),b(3,Ie?74:2,0,0),b(6,be.wet?120:1,0,0),g.needsUpdate=!0;for(let[ge,se]of[["head",0],["tail",2],["brake",3],["rain",6]])ne[ge].emissiveIntensity=Se[se*4]/255*6;x&&x.mat.color.setScalar(be.night?.42:1.15)}x&&(this.night=!!be.night),ye&&(ye.intensity=be.night?260:be.wet?60:0);let Ae=T.drsOpen?Y+.36:Ie&&T.speed>30?Y-.3:Y;for(let Se of k.WingFlap)Se.rotation.x+=(Ae-Se.rotation.x)*.2;x&&this.lod===0&&be.close&&!X.inside&&x.draw(T,this.info||{lap:1,pos:0,time:0})},setDetail(T){if(T!==this.lod){this.lod=T,K.forEach((be,Pe)=>{be.visible=Pe===T});for(let be of z)be.lods.forEach((Pe,Ie)=>{Pe[0].visible=Pe[1].visible=Ie===T&&!(X.inside&&Ie===0)});V.visible=T>=0,this.lean&&this.hang()}},trim(){this.lean=!0,this.hang()},hang(){K.forEach((T,be)=>{be===this.lod?T.parent||v.add(T):T.removeFromParent()});for(let T of z)T.lods.forEach((be,Pe)=>{Pe===this.lod?be[0].parent||(T.spin.add(be[0]),T.pivot.add(be[1])):(be[0].removeFromParent(),be[1].removeFromParent())})},dispose(){for(let T of l)T.dispose();V.geometry.dispose(),m.dispose();for(let T of D)T.dispose()}};if(n.showroom){K[0].traverse(T=>{(T.name==="GT_Gloves"||T.name==="GT_Live")&&(T.visible=!1)});for(let T of["Driver_Helmet","Driver_Body","Arm_Upper_L","Arm_Upper_R","Arm_Fore_L","Arm_Fore_R"])k[T][0].visible=!1}if(n.live){k.face.geometry.computeBoundingBox();let T=k.face.geometry.boundingBox,be=K[0].children.filter(Ae=>["GT_Glass","GT_TrimOut","GT_Lights","GT_Live"].includes(Ae.name)).concat(k.WingFlap[0],...z.map(Ae=>Ae.lods[0]).flat()),Pe=k.Driver_Helmet[0],Ie=new Be,fe=new Be(.1,.11,.145),Xe=new $e;ot.cockpit={on:!1,eye:o.cam_cockpit.clone(),shell:v,group:Xe,wheel:J,display:x,face:{root:k.face,mid:T.getCenter(new N),half:T.getSize(new N).multiplyScalar(.5).addScalar(.004)},show(Ae){this.on=X.inside=Ae,Pe.visible=!Ae;for(let Se of be)Se.visible=!Ae},update(Ae,Se,b){let C=ot.inLight.value,W=E.parent?.fog?.color;ot.night?Ie.copy(fe):W?Ie.copy(W).multiplyScalar(.62):Ie.setScalar(.2),ot.info=b,p.value.copy(Ie).multiplyScalar(C.x*1.1),p.value.r+=C.y*.1,p.value.g+=C.z*.1,p.value.b+=C.w*.1,this.on&&x.draw(Se,b)},dispose(){}}}return ot}var xS=new Set(["interior","suit","glove","grille","chrome","caliper"]),yS=new Set(["paint","carbon","black","dark"]),_0={gt:[[0,.86,.34,.74,.76,.8,0,0],[.04,.95,.22,.84,.87,.85,0,0],[.15,1,.13,.9,.93,.86,0,0],[.3,.99,.12,.9,.99,.62,0,0],[.4,.97,.12,.85,1.14,.55,1,0],[.52,.96,.12,.8,1.19,.55,1,1],[.6,.96,.12,.78,1.16,.56,1,1],[.73,.97,.12,.74,.86,.66,1,0],[.84,.98,.13,.7,.73,.8,0,0],[.95,.93,.15,.58,.6,.8,0,0],[1,.78,.2,.44,.46,.7,0,0]],proto:[[0,.9,.3,.8,.82,.85,0,0],[.05,.98,.16,.84,.86,.9,0,0],[.2,1,.1,.8,.84,.72,0,0],[.33,.88,.08,.66,.86,.34,0,0],[.44,.84,.08,.62,1,.3,1,0],[.54,.84,.08,.6,1.05,.32,1,1],[.63,.88,.08,.6,.99,.33,1,0],[.73,.96,.08,.62,.72,.36,1,0],[.84,1,.08,.64,.66,.82,0,0],[.95,.95,.1,.42,.44,.85,0,0],[1,.85,.12,.26,.27,.8,0,0]],super:[[0,.9,.3,.72,.74,.85,0,0],[.08,.98,.18,.82,.86,.88,0,0],[.22,1,.12,.84,.88,.84,0,0],[.35,.98,.12,.82,1,.58,1,0],[.47,.96,.12,.78,1.13,.54,1,1],[.58,.96,.12,.74,1.12,.55,1,1],[.7,.97,.12,.7,.82,.64,1,0],[.82,.98,.12,.64,.66,.8,0,0],[.93,.93,.13,.5,.52,.82,0,0],[1,.8,.16,.36,.37,.75,0,0]],rally:[[0,.92,.3,.9,.94,.85,0,0],[.04,.98,.22,.98,1.2,.8,1,0],[.12,1,.16,1,1.38,.78,1,1],[.5,1,.16,.98,1.4,.78,1,1],[.62,1,.16,.96,1.32,.78,1,0],[.73,1,.16,.93,.98,.8,1,0],[.86,1,.18,.9,.92,.84,0,0],[.96,.96,.2,.78,.8,.85,0,0],[1,.86,.24,.66,.68,.8,0,0]],ev:[[0,.9,.3,.86,.88,.85,0,0],[.06,.98,.2,.94,.98,.84,0,0],[.18,1,.16,.96,1.06,.74,1,0],[.38,1,.16,.92,1.25,.66,1,1],[.55,1,.16,.88,1.27,.66,1,1],[.66,1,.16,.85,1.18,.68,1,0],[.77,1,.16,.82,.86,.76,1,0],[.88,.99,.17,.78,.8,.84,0,0],[1,.86,.22,.58,.6,.78,0,0]]};function ES(s,e){let t=0;for(;t<s.length-2&&s[t+1][0]<e;)t++;let n=s[t],i=s[t+1],r=Math.min(1,Math.max(0,(e-n[0])/(i[0]-n[0]))),o=r*r*(3-2*r),a=l=>n[l]+(i[l]-n[l])*o;return{w:a(1),ybC:a(2),belt:a(3),roof:a(4),cw:a(5),glass:n[6]&&i[6]&&r<1?1:r<.5?n[6]:i[6],roofPaint:r<.5?n[7]:i[7]}}function vS(s,e,t,n,i){let r=i*i,o=r*i;return[0,1].map(a=>.5*(2*e[a]+(-s[a]+t[a])*i+(2*s[a]-5*e[a]+4*t[a]-n[a])*r+(-s[a]+3*e[a]-3*t[a]+n[a])*o))}var td=3;function MS(s,e){let t=s.w*e/2,n=t*.56,i=Math.max(s.ybO,s.ybC+.005),r=Math.max(i+.08,s.ybO+(s.belt-s.ybO)*.5),o=[[0,s.ybC],[n,s.ybC],[n,i],[t*.965,i]],a=[[t,i+.05],[t,r],[t*.975,s.belt-.04],[t*.9,s.belt],[s.cw*e/2,s.belt+(s.roof-s.belt)*.45],[s.cw*e/2*.78,s.roof-.015],[0,s.roof]],l=o.slice();for(let c=0;c<a.length-1;c++){let h=a[Math.max(0,c-1)],u=a[c],f=a[c+1],d=a[Math.min(a.length-1,c+2)];for(let p=0;p<td;p++)l.push(vS(h,u,f,d,p/td))}return l.push(a[a.length-1]),l}function SS(s,e,t){if(s<=2)return 2;if(s===3)return 0;let n=Math.floor((s-4)/td),i=e.glass&&t.glass;return n>=3&&i?n===5&&e.roofPaint&&t.roofPaint?0:1:0}function CS(s,e){let t=_0[s.style]||_0.gt,n=s.dims.length,i=s.dims.width,r=s.dims.height,o=Math.max(...t.map(I=>I[4])),a=r/o,l=s.wheelbase*(1-s.frontWeight),c=s.wheelbase*s.frontWeight,h=(n-s.wheelbase)*.47,u=l+h,f=u-n,d=s.wheelRadius,p=d+.075,g=84,A=[];for(let I=0;I<=g;I++){let P=I/g,D=ES(t,P);D.ybC*=1,D.belt*=a,D.roof*=a,D.z=f+P*n;let U=0;for(let H of[l,-c]){let k=D.z-H;Math.abs(k)<p&&(U=Math.max(U,d+Math.sqrt(p*p-k*k)))}D.ybO=Math.max(D.ybC,U),D.belt<D.ybO+.12&&(D.belt=D.ybO+.12),D.roof<D.belt+.015&&(D.roof=D.belt+.015),D.t=P,A.push(D)}let m=A.map(I=>MS(I,i)),y=m[0].length,M=y*2-1,x=[],S=[];for(let I=0;I<=g;I++){let P=m[I],D=A[I].z;for(let U=0;U<M;U++){let H=U<y?P[U]:P[M-1-U],k=U<y?H[0]:-H[0];x.push(k,H[1],D),S.push(A[I].t,U/(M-1))}}let E=[[],[],[]];for(let I=0;I<g;I++)for(let P=0;P<M-1;P++){let D=P<y-1?P:M-2-P,U=SS(D,A[I],A[I+1]),H=I*M+P,k=H+1,K=H+M,V=K+1;E[U].push(H,k,K,k,V,K)}let _=I=>{let P=A[I];return x.push(0,(P.ybC+P.roof)/2,P.z),S.push(P.t,.5),x.length/3-1},v=_(0),L=_(g);for(let I=0;I<M-1;I++){E[0].push(v,I+1,I);let P=g*M;E[0].push(L,P+I,P+I+1)}let B=new _t;B.setAttribute("position",new it(x,3)),B.setAttribute("uv",new it(S,2));let F=[],Q=0;E.forEach((I,P)=>{F.push(...I),B.addGroup(Q,I.length,P),Q+=I.length}),B.setIndex(F),B.computeVertexNormals();let z=new Ze(B,[e.paint,e.glass,e.dark]);return z.castShadow=!0,z.receiveShadow=!0,{mesh:z,sections:A,zF:u,zR:f,a:l,b:c,ys:a,sampleAt:I=>A[Math.round(Math.min(1,Math.max(0,I))*g)]}}function zn(s,e,t,n,i,r,o,a,l=0){let c=new Ze(new wn(s,e,t),n);return c.position.set(i,r,o),c.rotation.x=l,c.castShadow=!0,c.receiveShadow=!0,a.add(c),c}function ed(s,e,t,n){let i=new Fr;i.moveTo(0,0),i.bezierCurveTo(e*.1,t*1.2,e*.45,t*1.1,e,t*.15),i.lineTo(e,0),i.bezierCurveTo(e*.5,-t*.15,e*.15,-t*.5,0,0);let r=new ga(i,{depth:s,bevelEnabled:!1,curveSegments:10});r.translate(-e*.5,0,-s/2),r.rotateY(-Math.PI/2),r.rotateY(Math.PI);let o=new Ze(r,n);return o.castShadow=!0,o}function wS(s,e,t,n,i){let r=new $e,o=new $e;r.add(o);let a=s*.68,l=e/2,c=[],h=.05;c.push(new ve(a,-l*.92));for(let _=0;_<=6;_++){let v=-Math.PI/2+_/6*(Math.PI/2);c.push(new ve(s-h+Math.cos(v)*h,-l+h+Math.sin(v)*h))}for(let _=0;_<=6;_++){let v=_/6*(Math.PI/2);c.push(new ve(s-h+Math.cos(v)*h,l-h+Math.sin(v)*h))}c.push(new ve(a,l*.92));let u=new _a(c,48);u.rotateZ(Math.PI/2);let f=new Ze(u,n.tyre);f.castShadow=!0,f.receiveShadow=!0,o.add(f);let d=new Ze(new Ii(a,a,e*.88,36,1,!0),n.rimInner);d.rotation.z=Math.PI/2,o.add(d);let p=t*l*.62,g=new $e;for(let _=0;_<10;_++){let v=new Ze(new wn(.03,a*.92,.045),n.rim),L=_/10*Math.PI*2+(_%2?.12:-.12);v.position.set(p,Math.cos(L)*a*.48,Math.sin(L)*a*.48),v.rotation.x=-L,v.castShadow=!0,g.add(v)}o.add(g);let A=new Ze(new Ea(a*.97,.018,8,40),n.rim);A.rotation.y=Math.PI/2,A.position.x=p+t*.02,o.add(A);let m=new Ze(new Ii(a*.18,a*.2,.08,6),n.hub);m.rotation.z=Math.PI/2,m.position.x=p+t*.02,o.add(m);let y=new rt({map:Hi("rgba(120,124,130,0.9)","rgba(60,62,66,0.95)",64),transparent:!0,opacity:0,roughness:.4,metalness:.8,depthWrite:!1}),M=new Ze(new bi(a*.97,32),y);M.rotation.y=t*Math.PI/2,M.position.x=p+t*.035,r.add(M);let x=new rt({color:5593180,metalness:.9,roughness:.35,emissive:new Be(16724736),emissiveIntensity:0}),S=new Ze(new Ii(a*.82,a*.82,.032,32),x);S.rotation.z=Math.PI/2,S.position.x=-t*.02,o.add(S);let E=new Ze(new wn(.07,.16,.12),n.caliper);return E.position.set(t*.03,a*.62,-a*.25),E.rotation.x=.4,r.add(E),{pivot:r,spin:o,spokes:g,blur:M,discMat:x,tyre:f}}function bS(s,e,t,n={}){let i=new $e,r=new $e,o=new $e;i.add(r),r.add(o);let a=s.cgHeight;r.position.y=a,o.position.y=-a;let l=sf(e.body,e.accent,t,s.style),c={paint:Fa(new Ct({map:l,metalness:.45,roughness:.3,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1})),glass:new Ct({color:658962,metalness:.2,roughness:.03,clearcoat:1,envMapIntensity:1.8}),dark:new rt({color:921618,roughness:.75,metalness:.15}),carbon:new Ct({map:em(),roughness:.35,metalness:.35,clearcoat:.9,clearcoatRoughness:.1}),tyre:new rt({color:1381911,roughness:.92,metalness:0}),rim:new rt({color:s.style==="rally"?15263976:2763824,metalness:1,roughness:.28}),rimInner:new rt({color:1710877,metalness:.8,roughness:.5,side:ln}),hub:new rt({color:13214247,metalness:1,roughness:.3}),caliper:new rt({color:new Be(e.accent).getHex()===1119256?16765503:e.accent,metalness:.3,roughness:.4}),head:new rt({color:16777215,emissive:15397631,emissiveIntensity:.6,roughness:.1}),tail:new rt({color:4194304,emissive:16718349,emissiveIntensity:1.2,roughness:.3}),rain:new rt({color:3145728,emissive:16722448,emissiveIntensity:0,roughness:.3}),chrome:new rt({color:12567753,metalness:1,roughness:.15})},h=CS(s,c);o.add(h.mesh);let u=s.dims.width,f=D=>h.sampleAt(D);zn(u*.62,.02,s.dims.length*.86,c.dark,0,.09,(h.zF+h.zR)/2,o);let d=f(.985);zn(u*.86,.025,.32,c.carbon,0,.075,h.zF-.14,o);for(let D of[-.45,-.15,.15,.45])zn(.012,.16,.5,c.carbon,D*u*.9,.16,h.zR+.26,o,-.25);let p=f(.7);for(let D of[1,-1])zn(.03,.03,.12,c.dark,D*(p.w*u/2+.02),p.belt+.05,p.z,o),zn(.16,.07,.1,c.paint,D*(p.w*u/2+.11),p.belt+.09,p.z-.02,o);let g=n.mirrors?M0(o,n.mirrors,[p.w*u/2+.11,p.belt+.09,p.z-.09,.074,.032],c.dark):null,A=f(s.style==="proto"?.94:.92),m={head:[],tail:[],rain:null};for(let D of[1,-1]){let U=zn(s.style==="proto"?.2:.32,s.style==="proto"?.045:.06,.2,c.head,D*A.w*u/2*.66,A.belt-.02,A.z,o);U.rotation.x=-.35,U.castShadow=!1,m.head.push(U)}let y=f(.02),M=zn(y.w*u*.92,.05,.04,c.tail,0,y.belt-.06,h.zR+.035,o);if(M.castShadow=!1,m.tail.push(M),s.style==="ev"){let D=zn(A.w*u*.8,.025,.04,c.head,0,A.belt+.02,A.z+.08,o);D.castShadow=!1,m.head.push(D)}(s.style==="gt"||s.style==="proto")&&(m.rain=zn(.08,.08,.03,c.rain,0,.32,h.zR+.02,o));let x=null,S=null,E=.05+(n.rearWing??6)*.022;if(s.style==="gt"||s.style==="proto"){let D=s.style==="proto"?u*.96:u*.86,U=s.style==="proto"?1.02:1.24,H=h.zR+(s.style==="proto"?.32:.28);x=new $e,x.position.set(0,U,H);let k=ed(D,.34,.05,c.carbon);k.rotation.x=E,x.add(k),S=new $e,S.position.set(0,.06,-.16);let K=ed(D,.16,.025,c.carbon);S.add(K),S.rotation.x=E+.35,x.add(S);for(let V of[1,-1]){let ce=new Ze(new wn(.012,.34,.5),c.paint);ce.position.set(V*D/2,-.02,-.02),ce.castShadow=!0,x.add(ce);let ye=new Ze(new wn(.02,U-f(.08).belt,.12),c.carbon);ye.position.set(V*D*.22,-(U-f(.08).belt)/2,.06),ye.castShadow=!0,x.add(ye)}if(o.add(x),s.style==="proto"){let V=new Ze(new wn(.02,.3,1.5),c.paint);V.position.set(0,f(.25).roof+.1,h.zR+1.15),V.castShadow=!0,o.add(V)}}else if(s.style==="super"){x=new $e;let D=f(.06);x.position.set(0,D.belt+.05,D.z);let U=ed(u*.78,.26,.03,c.carbon);U.rotation.x=E*.6,x.add(U),o.add(x),S=x}else if(s.style==="rally"){let D=f(.06);zn(u*.8,.04,.34,c.paint,0,D.roof+.05,D.z+.08,o,-.15);for(let U of[1,-1])for(let H of[h.a-.5,-h.b-.5])zn(.3,.22,.01,c.dark,U*(s.trackR/2),.17,H,o)}else if(s.style==="ev"){let D=f(.03);zn(u*.8,.02,.1,c.carbon,0,D.belt+.03,D.z+.06,o,-.2)}let _=[];if(s.engine.type!=="ev")for(let D of s.engine.cylinders>6?[1,-1]:[0]){let U=new Ze(new Ii(.045,.05,.2,14,1,!0),c.chrome);U.rotation.x=Math.PI/2,U.position.set(D*.24,.3,h.zR+.02),o.add(U);let H=new vt;H.position.set(D*.24,.3,h.zR-.08),o.add(H),_.push(H)}let v=[],L=h.a,B=h.b,F=s.wheelRadius,Q=[[s.trackF/2,L,!0],[-s.trackF/2,L,!0],[s.trackR/2,-B,!1],[-s.trackR/2,-B,!1]];for(let[D,U,H]of Q){let K=wS(F,H?.29:.33,Math.sign(D),c,H);K.pivot.position.set(D,F,U),i.add(K.pivot),v.push(K)}let z=new Ze(new An(u*1.35,s.dims.length*1.18),new Ft({map:Hi("rgba(0,0,0,0.78)","rgba(0,0,0,0)",128),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));z.rotation.x=-Math.PI/2,z.position.y=.025,z.position.z=(h.zF+h.zR)/2,z.renderOrder=1,i.add(z);let I=null;n.headlight&&(I=new kn(16054015,0,140,.45,.55,1.4),I.position.set(0,.7,h.zF-.3),I.target.position.set(0,0,h.zF+25),i.add(I,I.target)),Of(o,new Set([S].filter(Boolean)));for(let D of v)Of(D.spokes);return{root:i,body:r,wheels:v,mats:c,lights:m,exhaust:_,wing:x,flap:S,headlight:I,bounds:{zF:h.zF,zR:h.zR},wingAngle:E,mirrorSpots:g,update(D,U={}){let H=U.view||D;r.rotation.x=H.susp.pitch,r.rotation.z=-H.susp.roll,r.position.y=a+H.susp.heave;for(let K=0;K<4;K++){let V=H.wheels[K],ce=v[K];ce.pivot.rotation.y=V.steer,ce.pivot.position.y=F+(V.zRel||0),ce.spin.rotation.x=ce.angle=V.rot,ce.omega=V.omega||0;let ye=Math.abs(V.omega),Y=Math.min(1,Math.max(0,(ye-25)/40));ce.blur.material.opacity=Y*.85,ce.spokes.visible=this.lod===0&&Y<.95;let J=D.brakeTemp[K<2?0:1];ce.discMat.emissiveIntensity=Math.max(0,(J-420)/320)*2.5}let k=D.controls.brake>.05;c.tail.emissiveIntensity=k?7:U.night?2.2:1.1,c.head.emissiveIntensity=U.night||U.wet?5:.5,m.rain&&(c.rain.emissiveIntensity=U.wet?Math.sin(performance.now()*.025)>0?8:.2:0),I&&(I.intensity=U.night?260:U.wet?60:0),S&&S!==x&&(S.rotation.x+=((D.drsOpen?E-.05:E+.35)-S.rotation.x)*.25)},lod:0,setDetail(D){if(D!==this.lod){this.lod=D;for(let U of v){for(let H of U.spin.children)H!==U.tyre&&(H.visible=D===0);U.blur.visible=D===0,U.pivot.traverse(H=>{H.isMesh&&(H.castShadow=D<2&&H===U.tyre)})}o.traverse(U=>{U.isMesh&&(U.castShadow=D<2)})}},dispose(){i.traverse(D=>{D.geometry&&D.geometry.dispose()}),l.dispose()}}}var ps=new Map;function y0(s){if(location.protocol==="file:")return Promise.resolve(!1);let e=fs(),t=Uf(),n=[...new Set(s)].filter(i=>!ps.has(i)).map(i=>{let o=(i===ho?Zf().then(a=>a||im(t,e)):Promise.resolve(!1)).then(a=>a?null:t.loadAsync(`${e}cars/${i}.glb`)).then(a=>{if(!a)return ps.set(i,{body:!0}),!0;let l={};a.scene.traverse(c=>{c.isMesh&&(c.geometry.userData.shared=!0)});for(let c of a.scene.children)l[c.name]=c;return ps.set(i,l),!0}).catch(a=>(console.warn("car model",i,"not loaded:",a?.message||a),ps.set(i,null),!1));return ps.set(i,o),o});return Promise.all([...n,...[...new Set(s)].map(i=>ps.get(i)).filter(i=>i&&i.then)]).then(()=>!0)}var E0=s=>{let e=ps.get(s);return!!(e&&!e.then&&e.body)};function v0(s,e,t,n={}){let i=ps.get(s.id);return s.id===ho&&m0()?g0(s,e,t,n):s.id===ho&&sm()?rm(s,e,t,n):i&&!i.then&&i.body?IS(s,i,e,t,n):bS(s,e,t,n)}var x0=null;function M0(s,e,[t,n,i,r,o],a){let l=[];return[1,-1].forEach((c,h)=>{let u=new Ze(new Ii(1,.96,.05,28).rotateX(-Math.PI/2),a);u.scale.set(r,o,1),u.position.set(c*t,n,i+.024),s.add(u);let f=new bi(1,28).rotateY(Math.PI),d=f.attributes.position,p=f.attributes.uv,g=e?e.targets[h]:{width:16,height:7},A=o/r*g.width/g.height;for(let y=0;y<d.count;y++)p.setXY(y,.5+d.getX(y)*.5,.5+d.getY(y)*.5*A);let m=new Ze(f,e?e.materials[h]:x0??(x0=new rt({name:"plain-mirror",color:10134701,metalness:1,roughness:.12})));m.scale.set(r*.88,o*.86,1),m.position.set(c*t,n,i-.004),m.name="mirror-view",s.add(m),l.push(new N(c*t,n,i-.03))}),l}function th(s){let e=[];return s.traverse(t=>{t.isMesh&&e.push(t)}),e}function IS(s,e,t,n,i){let r=new $e,o=new $e,a=new $e;r.add(o),o.add(a);let l=s.cgHeight;o.position.y=l,a.position.y=-l;let c=s.style==="formula",h=new Ut().setFromObject(e.body),u=h.max.z,f=h.min.z,d=u-f,p=c?.38:s.dims.height*.46,g=sf(t.body,t.accent,n,s.style,{roundels:!1}),A=new Be(t.accent).getHex(),m=new Be(t.body).multiplyScalar(.8),y={paint:Fa(new Ct({map:g,metalness:.4,roughness:.28,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1})),glass:new Ct({color:725272,metalness:.1,roughness:.02,clearcoat:1,envMapIntensity:2,transparent:!0,opacity:.55,depthWrite:!1}),dark:new rt({color:789775,roughness:.8,metalness:.1}),black:new rt({color:1513756,roughness:.5,metalness:.2}),interior:new rt({color:1316120,roughness:.9}),grille:new rt({color:723982,roughness:.55,metalness:.5}),carbon:new Ct({color:1316377,roughness:.5,metalness:.15,clearcoat:.45,clearcoatRoughness:.2,envMapIntensity:.55}),tyre:new rt({color:1579290,roughness:.9,metalness:0}),tyreband:new rt({color:15909424,roughness:.55}),rim:new rt({color:s.style==="rally"?14211805:2303530,metalness:1,roughness:.3}),caliper:new rt({color:A===1119256?16765503:A,metalness:.3,roughness:.4}),chrome:new rt({color:12896461,metalness:1,roughness:.14}),steel:new rt({color:7172471,metalness:1,roughness:.35}),suit:new rt({color:m,roughness:.75}),helmet:new Ct({color:A,metalness:.2,roughness:.2,clearcoat:1,clearcoatRoughness:.03}),visor:new rt({color:723984,metalness:.9,roughness:.06,envMapIntensity:1.6}),glove:new rt({color:1776671,roughness:.8}),head:new rt({color:16777215,emissive:15397631,emissiveIntensity:.6,roughness:.1}),tail:new rt({color:4194304,emissive:16718349,emissiveIntensity:1.2,roughness:.3}),rain:new rt({color:3145728,emissive:16722448,emissiveIntensity:0,roughness:.3}),number:new rt({map:co(n,t.accent),roughness:.45,polygonOffset:!0,polygonOffsetFactor:-2})};y.accent=y.paint,y.disc=new rt({color:5922145,metalness:.85,roughness:.4,emissive:new Be(16724736),emissiveIntensity:0});let M=[g,y.number.map],x=J=>{if(J.userData.paintUV)return J.userData.paintUV;let ee=J.clone(),xe=ee.attributes.position,de=new Float32Array(xe.count*2);for(let ue=0;ue<xe.count;ue++){let Ge=xe.getX(ue),q=xe.getY(ue),re=xe.getZ(ue);de[ue*2]=(re-f)/d,de[ue*2+1]=.5+Math.atan2(-Ge,q-p)/(Math.PI*2)}return ee.setAttribute("uv",new Mt(de,2)),ee.userData.shared=!0,J.userData.paintUV=ee,ee},S=J=>{if(J.userData.fixedUV)return J.userData.fixedUV;let ee=J.clone(),xe=ee.attributes.normal,de=ee.attributes.uv;for(let ue=0;ue<de.count;ue++)(xe.getX(ue)>.5||xe.getY(ue)>.5)&&de.setX(ue,1-de.getX(ue)),de.setY(ue,1-de.getY(ue));return ee.userData.shared=!0,J.userData.fixedUV=ee,ee},E=(J,ee,{shadow:xe=!0}={})=>{let de=new $e;de.name=J.name,de.position.copy(J.position),de.quaternion.copy(J.quaternion),de.scale.copy(J.scale);for(let ue of th(J)){let Ge=(ue.material.name||"").replace(/\.\d+$/,""),q=y[Ge]||y.black,re=Ge==="paint"?x(ue.geometry):Ge==="number"?S(ue.geometry):ue.geometry,me=new Ze(re,q);ue!==J&&(me.position.copy(ue.position),me.quaternion.copy(ue.quaternion),me.scale.copy(ue.scale)),me.name=Ge;let X=Ge==="head"||Ge==="tail"||Ge==="number"||Ge==="glass";me.castShadow=xe&&!X,me.receiveShadow=!X,Ge==="glass"&&(me.renderOrder=2),de.add(me)}return ee.add(de),de};E(e.body,a),e.glass&&E(e.glass,a);let _={head:[],tail:[],rain:null};e.lights_head&&_.head.push(E(e.lights_head,a,{shadow:!1})),e.lights_tail&&_.tail.push(E(e.lights_tail,a,{shadow:!1})),e.number&&E(e.number,a,{shadow:!1});let v=null;if(c){let J=new Ut;e.body.updateWorldMatrix(!0,!0);for(let ee of th(e.body))/^helmet/.test(ee.material.name||"")&&J.expandByObject(ee);J.isEmpty()||(v=J.getCenter(new N).add(new N(0,.06,(J.max.z-J.min.z)/2+.1)))}let L=null;if(i.live){let J=c?[.46,.67,s.wheelbase*(1-s.frontWeight)-1.15,.08,.035,.05]:null;if(!J){let ee=0,xe=0,de=0,ue=new N,Ge=s.dims.width/2+.07;e.body.updateWorldMatrix(!0,!0);for(let q of th(e.body)){let re=q.geometry.attributes.position;for(let me=0;me<re.count;me++)ue.fromBufferAttribute(re,me).applyMatrix4(q.matrixWorld),ue.x>Ge&&ue.y>.5&&(ee++,xe+=ue.y,de+=ue.z)}ee&&(J=[s.dims.width/2+.06,xe/ee,de/ee,.1,.05,.07])}J&&(L=M0(a,i.mirrors,[J[0],J[1],J[2]-J[5]*.95,J[3]*.94,J[4]*.96],y.black))}let B=e.steer?E(e.steer,a):null,F=e.flap?E(e.flap,a):null,Q=.05+(i.rearWing??6)*.022,z=((i.rearWing??6)-6)*.03;F&&(F.rotation.x=z);let I=[];if(s.engine.type!=="ev")for(let J of s.engine.cylinders>6&&!c?[1,-1]:[0]){let ee=new vt;ee.position.set(J*.24,c?.42:.3,f+.03),a.add(ee),I.push(ee)}let P=[],D=s.wheelbase*(1-s.frontWeight),U=s.wheelbase*s.frontWeight,H=s.wheelRadius,k=[[s.trackF/2,D,!0],[-s.trackF/2,D,!0],[s.trackR/2,-U,!1],[-s.trackR/2,-U,!1]];for(let[J,ee,xe]of k){let de=Math.sign(J),ue=new $e,Ge=new $e;ue.add(Ge),ue.position.set(J,H,ee),de<0&&(ue.scale.x=-1);let q=y.disc.clone();M.push(q);let re=null,me=new $e;for(let ie of th(e[xe?"wheel_F":"wheel_R"])){let pe=(ie.material.name||"").replace(/\.\d+$/,""),Re=new Ze(ie.geometry,pe==="disc"?q:y[pe]||y.rim);Re.castShadow=pe==="tyre",Re.receiveShadow=!0,pe==="tyre"&&(re=Re),pe==="rim"&&(me=Re),Ge.add(Re)}e[xe?"caliper_F":"caliper_R"]&&E(e[xe?"caliper_F":"caliper_R"],ue,{shadow:!1});let X=H*(c?.72:.7),oe=new rt({map:Hi("rgba(120,124,130,0.9)","rgba(50,52,56,0.95)",64),transparent:!0,opacity:0,roughness:.4,metalness:.8,depthWrite:!1}),ne=new Ze(new bi(X*.97,32),oe);ne.rotation.y=Math.PI/2,ne.position.x=(xe?.3:c?.4:.33)*.5*.55+.06,ue.add(ne),r.add(ue),P.push({pivot:ue,spin:Ge,spokes:me,blur:ne,discMat:q,tyre:re||Ge})}let K=s.dims.width,V=new Ze(new An(K*1.3,d*1.12),new Ft({map:Hi("rgba(0,0,0,0.8)","rgba(0,0,0,0)",128),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));V.rotation.x=-Math.PI/2,V.position.y=.025,V.position.z=(u+f)/2,V.renderOrder=1,r.add(V);let ce=null;i.headlight&&(ce=new kn(16054015,0,140,.45,.55,1.4),ce.position.set(0,.7,u-.3),ce.target.position.set(0,0,u+25),r.add(ce,ce.target));let ye=c?4.2:6;return{root:r,body:o,wheels:P,mats:y,lights:_,exhaust:I,wing:F,flap:F,headlight:ce,bounds:{zF:u,zR:f},wingAngle:Q,steerNode:B,detailed:!0,mirrorSpots:L,eye:v,update(J,ee={}){let xe=ee.view||J;o.rotation.x=xe.susp.pitch,o.rotation.z=-xe.susp.roll,o.position.y=l+xe.susp.heave;for(let ue=0;ue<4;ue++){let Ge=xe.wheels[ue],q=P[ue];q.pivot.rotation.y=Ge.steer,q.pivot.position.y=H+(Ge.zRel||0),q.spin.rotation.x=q.angle=Ge.rot,q.omega=Ge.omega||0;let re=Math.min(1,Math.max(0,(Math.abs(Ge.omega||0)-25)/40));q.blur.material.opacity=re*.85,q.spokes.visible=this.lod===0&&re<.95;let me=J.brakeTemp[ue<2?0:1];q.discMat.emissiveIntensity=Math.max(0,(me-420)/320)*2.5}if(B){let ue=(xe.wheels[0].steer+xe.wheels[1].steer)/2;B.rotation.z=-ue*ye}let de=J.controls.brake>.05;y.tail.emissiveIntensity=de?7:ee.night?2.2:1.1,y.head.emissiveIntensity=ee.night||ee.wet?5:.6,ce&&(ce.intensity=ee.night?260:ee.wet?60:0),F&&(F.rotation.x+=((J.drsOpen?z-.5:z)-F.rotation.x)*.25)},lod:0,setDetail(J){if(J!==this.lod){this.lod=J;for(let ee of P){for(let xe of ee.spin.children)xe!==ee.tyre&&(xe.visible=J===0);ee.blur.visible=J===0,ee.tyre.castShadow=J<2}B&&(B.visible=J<2),r.traverse(ee=>{ee.isMesh&&(ee.userData.cast0===void 0&&(ee.userData.cast0=ee.castShadow),xS.has(ee.name)?ee.visible=J===0:(ee.name==="helmet"||ee.name==="visor")&&(ee.visible=J<2),!(ee.parent&&ee.parent.parent===r&&P.some(xe=>xe.pivot===ee.parent))&&(ee.castShadow=ee.userData.cast0&&(J===0||J===1&&yS.has(ee.name)||J===1&&P.some(xe=>xe.tyre===ee))))})}},dispose(){r.traverse(J=>{J.geometry&&!J.geometry.userData.shared&&J.geometry.dispose()});for(let J of M)J.dispose();for(let J of Object.values(y))J.dispose()}}}var TS=new Li(-1,1,1,-1,0,1),nd=class extends _t{constructor(){super(),this.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new it([0,2,0,0,2,0],2))}},RS=new nd,nh=class{constructor(e){this._mesh=new Ze(RS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,TS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var S0="out vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",xo=`
uniform highp sampler2D tDepth; uniform vec4 uCam; uniform mat4 uView2World;
float linZ(float d){ return uCam.x * uCam.y / (uCam.y - (uCam.y - uCam.x) * d); }
float depthAt(vec2 uv){ return linZ(textureLod(tDepth, uv, 0.0).r); }
vec3 viewPos(vec2 uv, float z){ return vec3((uv * 2.0 - 1.0) * uCam.zw * z, -z); }
`,As=`
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
`,Bn=`precision highp float; in vec2 vUv; layout(location = 0) out highp vec4 outColor;
`,C0=Bn+xo+As+`
uniform vec2 uPx; uniform float uRadius, uTick;
vec3 P(vec2 uv){ return viewPos(uv, depthAt(uv)); }
void main(){
  float d = textureLod(tDepth, vUv, 0.0).r;
  float z = linZ(d);
  if (d > 0.99999 || z > 180.0) { outColor = vec4(1.0, z, 0.0, 1.0); return; }
  vec3 p = viewPos(vUv, z);
  // the flatter side of each axis gives a clean normal at silhouettes
  vec3 r = P(vUv + vec2(uPx.x, 0.0)) - p, l = p - P(vUv - vec2(uPx.x, 0.0));
  vec3 u = P(vUv + vec2(0.0, uPx.y)) - p, b = p - P(vUv - vec2(0.0, uPx.y));
  vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(b.z) ? u : b));
  float rad = uRadius * (1.0 + z * 0.02); vec2 sr = min(vec2(rad) / (z * uCam.zw * 2.0), vec2(0.16));
  float a = ign(gl_FragCoord.xy + uTick * 5.588238) * 6.2831853, occ = 0.0;
  for (int i = 0; i < SAMPLES; i++) {
    float f = (float(i) + 0.5) / float(SAMPLES), t = a + float(i) * 2.399963;
    vec2 q = vUv + vec2(cos(t), sin(t)) * sr * sqrt(f);
    vec3 v = P(q) - p; float vv = dot(v, v), vn = dot(v, n) - 0.012 * z * 0.2 - 0.008;
    occ += max(0.0, vn) / (vv + 0.02) * max(0.0, 1.0 - vv / (rad * rad)) * rad;
  }
  outColor = vec4(clamp(1.0 - occ * 1.35 / float(SAMPLES), 0.0, 1.0), z, 0.0, 1.0);
}`,w0=Bn+xo+As+`
uniform sampler2D tColor;
#ifdef USE_AO
uniform sampler2D tAO; uniform vec2 uAOPx; uniform float uAOAmount;
#endif
#ifdef USE_MIST
uniform vec4 uMist;      // density at the ground, falloff per metre, ground height, time
uniform vec3 uMistColor, uSunColor, uSunDir, uCamPos;
#endif
void main(){
  vec3 c = textureLod(tColor, vUv, 0.0).rgb;
  float d = textureLod(tDepth, vUv, 0.0).r, z = linZ(d);
#ifdef USE_AO
  float sum = 0.0, w = 0.0;
  for (int j = -1; j <= 2; j++) for (int i = -1; i <= 2; i++) {
    vec2 a = textureLod(tAO, vUv + (vec2(i, j) - 0.5) * uAOPx, 0.0).rg;
    float k = 1.0 / (0.02 + abs(a.g - z) / (0.02 * z + 0.02)); sum += a.r * k; w += k;
  }
  c *= mix(1.0, sum / w, uAOAmount * (1.0 - smoothstep(90.0, 180.0, z)));
#endif
#ifdef USE_MIST
  if (uMist.x > 0.0) {
    vec3 ray = mat3(uView2World) * viewPos(vUv, 1.0); float len = length(ray); ray /= len;
    float t = min(z * len, 900.0), h = uCamPos.y - uMist.z;
    // drifting banks: density varies slowly over the land
    vec2 q = (uCamPos.xz + ray.xz * min(t, 160.0) * 0.6) * 0.012 + uMist.w * vec2(0.012, 0.007);
    float bank = 0.62 + 0.38 * sin(q.x + 1.7 * sin(q.y * 0.8)) * sin(q.y * 1.3 + q.x * 0.6);
    float ry = abs(ray.y) < 1e-3 ? 1e-3 : ray.y;
    float amt = uMist.x * bank * exp(-uMist.y * max(h, 0.0)) * (1.0 - exp(-t * ry * uMist.y)) / (ry * uMist.y);
    amt = (1.0 - exp(-max(amt, 0.0))) * smoothstep(4.0, 45.0, t);
    float s = pow(max(dot(ray, uSunDir), 0.0), 6.0);
    c = mix(c, uMistColor + uSunColor * s, min(amt, 0.85));
  }
#endif
  outColor = vec4(c, 1.0);
}`,b0=Bn+`
uniform sampler2D tColor; uniform vec2 uPx; uniform vec2 uKnee; // threshold, knee
vec3 pick(vec2 uv){ vec3 c = textureLod(tColor, uv, 0.0).rgb; float m = max(max(c.r, c.g), c.b); if (!(m < 6.0e4)) return vec3(0.0); return m > 24.0 ? c * 24.0 / m : c; }
void main(){
  // weighting by brightness stops single hot pixels from flickering
  vec3 s = vec3(0.0); float w = 0.0;
  for (int i = 0; i < 4; i++) { vec3 c = pick(vUv + (vec2(i & 1, i >> 1) * 2.0 - 1.0) * uPx); float k = 1.0 / (1.0 + max(max(c.r, c.g), c.b)); s += c * k; w += k; }
  s /= w;
  float m = max(max(s.r, s.g), s.b), soft = clamp(m - uKnee.x + uKnee.y, 0.0, 2.0 * uKnee.y);
  soft = soft * soft / (4.0 * uKnee.y + 1e-4);
  outColor = vec4(s * max(soft, m - uKnee.x) / max(m, 1e-4), 1.0);
}`,I0=Bn+`
uniform sampler2D tColor; uniform vec2 uPx;
void main(){ vec3 s = textureLod(tColor, vUv, 0.0).rgb * 4.0;
  s += textureLod(tColor, vUv + uPx, 0.0).rgb + textureLod(tColor, vUv - uPx, 0.0).rgb + textureLod(tColor, vUv + vec2(uPx.x, -uPx.y), 0.0).rgb + textureLod(tColor, vUv - vec2(uPx.x, -uPx.y), 0.0).rgb;
  outColor = vec4(s / 8.0, 1.0); }`,T0=Bn+`
uniform sampler2D tColor, tHigh; uniform vec2 uPx; uniform float uSpread;
void main(){ vec2 h = uPx * 0.5; vec3 s = textureLod(tColor, vUv + vec2(-uPx.x, 0.0), 0.0).rgb + textureLod(tColor, vUv + vec2(uPx.x, 0.0), 0.0).rgb + textureLod(tColor, vUv + vec2(0.0, -uPx.y), 0.0).rgb + textureLod(tColor, vUv + vec2(0.0, uPx.y), 0.0).rgb;
  s += 2.0 * (textureLod(tColor, vUv + h, 0.0).rgb + textureLod(tColor, vUv - h, 0.0).rgb + textureLod(tColor, vUv + vec2(h.x, -h.y), 0.0).rgb + textureLod(tColor, vUv - vec2(h.x, -h.y), 0.0).rgb);
  outColor = vec4(mix(textureLod(tHigh, vUv, 0.0).rgb, s / 12.0, uSpread), 1.0); }`,R0=Bn+xo+`
uniform sampler2D tColor; uniform vec4 uSun; // uv, aspect, strength
void main(){
  float d = textureLod(tDepth, vUv, 0.0).r, sky = step(0.99999, d);
  vec2 v = (vUv - uSun.xy) * vec2(uSun.z, 1.0); float r = length(v);
  vec3 c = min(textureLod(tColor, vUv, 0.0).rgb, vec3(3.0));
  outColor = vec4(c * sky * (exp(-r * r * 9.0) + 0.12 * exp(-r * 2.6)), 1.0);
}`,B0=Bn+As+`
uniform sampler2D tColor; uniform vec4 uSun; uniform float uLen, uJitter;
void main(){
  vec2 v = (uSun.xy - vUv) * uLen / 10.0; float j = mix(0.5, ign(gl_FragCoord.xy), uJitter); vec3 s = vec3(0.0); float w = 0.0, k = 1.0;
  for (int i = 0; i < 10; i++) { s += textureLod(tColor, clamp(vUv + v * (float(i) + j), 0.001, 0.999), 0.0).rgb * k; w += k; k *= 0.94; }
  outColor = vec4(s / w, 1.0);
}`,id=`
uniform vec4 uDof; // focus distance, aperture strength, max radius (px of this buffer), near-field weight
// signed circle of confusion, -1..1: negative in front of the focus
float cocOf(float z){ float c = (z - uDof.x) / max(z, 0.1) * uDof.y; return clamp(c < 0.0 ? c * uDof.w : c, -1.0, 1.0); }
`,D0=Bn+xo+id+`
uniform sampler2D tColor; uniform vec2 uPx;
void main(){ vec3 c = vec3(0.0); float far = 0.0, near = 0.0;
  for (int i = 0; i < 4; i++) { vec2 q = vUv + (vec2(i & 1, i >> 1) - 0.5) * uPx; c += min(textureLod(tColor, q, 0.0).rgb, vec3(12.0)); float k = cocOf(depthAt(q)); far = max(far, k); near = min(near, k); }
  outColor = vec4(c * 0.25, -near > far ? near : far); }`,L0=Bn+id+As+`
uniform sampler2D tColor; uniform vec2 uPx;
void main(){
  vec4 c0 = textureLod(tColor, vUv, 0.0); float a = ign(gl_FragCoord.xy) * 6.2831853;
  vec3 s = c0.rgb; float w = 1.0, near = max(-c0.a, 0.0);
  for (int i = 1; i <= TAPS; i++) {
    float r = sqrt(float(i) / float(TAPS)), t = a + float(i) * 2.399963;
    vec4 c = textureLod(tColor, vUv + vec2(cos(t), sin(t)) * r * uDof.z * uPx, 0.0);
    // a sample reaches this pixel if its own disc is big enough; sharp things
    // behind the focus never smear over what is in front of them
    float reach = c.a < 0.0 ? -c.a : min(c.a, max(c0.a, 0.0) + 0.12), k = smoothstep(r - 0.12, r + 0.04, reach);
    k *= 1.0 + 1.6 * max(dot(c.rgb, vec3(0.299, 0.587, 0.114)) - 1.0, 0.0); // highlights become bokeh discs
    s += c.rgb * k; w += k; if (c.a < 0.0) near = max(near, -c.a * smoothstep(r - 0.12, r + 0.04, -c.a));
  }
  outColor = vec4(s / w, max(max(c0.a, 0.0), near));
}`,F0=Bn+xo+As+`
uniform sampler2D tColor, tVel; uniform vec2 uPx, uShutter; // pixel of the full picture; strength, longest streak (uv)
#ifdef CAMERA
uniform mat4 uWorld2Prev; uniform vec3 uCamPos;
#endif
vec2 streak(vec2 v, float wheel){ v *= uShutter.x; return v * min(1.0, uShutter.y * (1.0 + 3.0 * wheel) / max(length(v), 1e-6)); }
void main(){
  vec4 v = textureLod(tVel, vUv, 0.0); bool own = v.z > 0.5; vec2 vel = v.xy;
#ifdef CAMERA
  if (!own) { float d = textureLod(tDepth, vUv, 0.0).r; if (d < 0.99999) { vec3 w = mat3(uView2World) * viewPos(vUv, linZ(d)) + uCamPos; vec4 p = uWorld2Prev * vec4(w, 1.0); vel = (vUv - (p.xy / p.w * 0.5 + 0.5)) * 0.6; } }
#else
  if (!own) { outColor = vec4(0.0); return; }
#endif
  vel = streak(vel, v.w); float k = smoothstep(1.2, 3.0, length(vel / uPx)); // half size would only soften a short streak
  if (k <= 0.0) { outColor = vec4(0.0); return; }
  float j = ign(gl_FragCoord.xy); vec3 s = textureLod(tColor, vUv, 0.0).rgb; float n = 1.0;
  for (int side = -1; side <= 1; side += 2) {
    vec2 q = vUv, u = vel;
    for (int i = 0; i < 4; i++) {
      q += u * float(side) * (i == 0 ? (side < 0 ? j : 1.0 - j) + 0.01 : 1.0) / 8.0; if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0) break;
      // wheels, bodies and scenery keep to themselves: clean outlines
      vec4 o = textureLod(tVel, q, 0.0); if (abs(o.z - v.z) + abs(o.w - v.w) > 0.25) break; if (own) u = streak(o.xy, o.w);
      s += textureLod(tColor, q, 0.0).rgb; n += 1.0;
    }
  }
  outColor = vec4(s / n * k, k);
}`,P0=Bn+xo+As+id+`
uniform sampler2D tColor; uniform vec2 uPx; uniform float uTime;
#ifdef USE_HAZE
uniform sampler2D tHaze; uniform vec3 uHot; // hot-road strength, road height, camera height
#endif
#ifdef USE_DOF
uniform sampler2D tDof;
#endif
#ifdef USE_VELOCITY
uniform sampler2D tMotion;
#endif
float wave(vec2 p){ return sin(p.x * 1.7 + 1.3 * sin(p.y * 1.1)) * sin(p.y * 2.3 + 1.7 * sin(p.x * 0.7)); }
void main(){
  vec2 uv = vUv; float d = textureLod(tDepth, uv, 0.0).r, z = linZ(d);
#ifdef USE_HAZE
  vec4 hz = textureLod(tHaze, uv, 0.0); // offset, strength, distance of the source
  vec2 off = hz.xy;
  if (uHot.x > 0.0) {
    // air over hot asphalt: a thin layer, seen only at a grazing angle far away
    vec3 w = mat3(uView2World) * viewPos(uv, z); float h = uHot.z + w.y - uHot.y;
    float m = smoothstep(55.0, 170.0, z) * (1.0 - smoothstep(420.0, 900.0, z)) * smoothstep(-1.5, 0.0, h) * (1.0 - smoothstep(0.6, 2.4, h)) * uHot.x;
    if (m > 0.0) { vec2 q = vec2(uv.x * 90.0, uv.y * 420.0 - uTime * 7.0); off += vec2(wave(q), wave(q.yx * 0.83 + 4.0)) * m * vec2(0.0009, 0.0016); }
  }
  if (abs(off.x) + abs(off.y) > 1e-5) {
    vec2 q = clamp(uv + off, 0.001, 0.999);
    // never drag something nearer than the heat into the shimmer
    if (hz.z < 0.01 || depthAt(q) > hz.w - 0.6) { uv = q; }
  }
#endif
  vec3 c = textureLod(tColor, uv, 0.0).rgb;
#ifdef USE_DOF
  { vec2 e = uPx * 1.5; vec4 b = (textureLod(tDof, uv, 0.0) * 2.0 + textureLod(tDof, uv + e, 0.0) + textureLod(tDof, uv - e, 0.0) + textureLod(tDof, uv + vec2(e.x, -e.y), 0.0) + textureLod(tDof, uv + vec2(-e.x, e.y), 0.0)) / 6.0; float k = max(abs(cocOf(z)), b.a); c = mix(c, b.rgb, smoothstep(0.06, 0.34, k)); }
#endif
#ifdef USE_VELOCITY
  { vec4 m = textureLod(tMotion, uv, 0.0); c = c * (1.0 - m.a) + m.rgb; }
#endif
  outColor = vec4(c, 1.0);
}`,ih=Bn+As+`
uniform sampler2D tColor, tBloom, tRays; uniform vec2 uPx; uniform vec4 uSize;
uniform float uSpeed, uVignette, uTime, uFlash, uExposure, uContrast, uSaturation, uSharpen, uAA, uBloom, uRays, uClear, uAdapt;
uniform vec3 uFlashColor, uBalance, uShadowTint, uHighTint, uRayColor;
#ifdef LAYER
in vec2 vL; uniform sampler2D tLayer; uniform highp sampler2D tLayerDepth, tSceneDepth; uniform vec4 uCamL; uniform float uNear;
float layerZ(float d){ return uCamL.x * uCamL.y / (uCamL.y - (uCamL.y - uCamL.x) * d); }
#endif
// ACES fitted (Stephen Hill), as used by three.js
vec3 RRTAndODTFit(vec3 v){ vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }
vec3 aces(vec3 color){
  const mat3 i = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
  const mat3 o = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
  color = i * color; color = RRTAndODTFit(color); color = o * color; return clamp(color, 0.0, 1.0);
}
// luma of an HDR colour squeezed into 0..1, so edge tests behave on highlights too
float lumaOf(vec3 c){ float l = dot(c, vec3(0.299, 0.587, 0.114)); return l / (1.0 + l); }
vec3 T(vec2 uv){ return textureLod(tColor, uv, 0.0).rgb; }
// FXAA (console variant): 4 diagonal taps find the edge, 4 more blend along it.
vec3 fxaa(vec3 rgbM, vec2 px){
  float lM = lumaOf(rgbM), lNW = lumaOf(T(vUv + vec2(-0.5, -0.5) * px)), lNE = lumaOf(T(vUv + vec2(0.5, -0.5) * px)), lSW = lumaOf(T(vUv + vec2(-0.5, 0.5) * px)), lSE = lumaOf(T(vUv + vec2(0.5, 0.5) * px));
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE))), lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  if (lMax - lMin < max(0.0312, lMax * 0.125)) return rgbM;
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
  float reduce = max((lNW + lNE + lSW + lSE) * 0.03125, 1.0 / 128.0), rcpMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + reduce);
  dir = clamp(dir * rcpMin, -8.0, 8.0) * px;
  vec3 a = 0.5 * (T(vUv - dir * (1.0 / 6.0)) + T(vUv + dir * (1.0 / 6.0)));
  vec3 b = a * 0.5 + 0.25 * (T(vUv - dir * 0.5) + T(vUv + dir * 0.5));
  float lB = lumaOf(b); return (lB < lMin || lB > lMax) ? a : b;
}
vec3 soft(vec3 c){ return c / (1.0 + max(c.r, max(c.g, c.b))); }
vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
void main(){
  vec2 d = vUv - vec2(0.5, 0.52); float r = length(d);
#ifdef LAYER
  // the player's car from a picture of its own (carLayer.js), hidden by whatever is nearer
  vec4 L = textureLod(tLayer, vL, 0.0); if (L.a < 0.004) discard; float lz = textureLod(tLayerDepth, vL, 0.0).r; lz = lz < 1.0 ? layerZ(lz) * 0.97 - 0.12 : uNear;
  if (layerZ(textureLod(tSceneDepth, vUv, 0.0).r) < lz) discard;
  vec3 col = min(L.rgb / L.a, vec3(6.0e4));
#elif defined(UPSCALE) && !defined(EARLY)
  // The picture is a little smaller than the screen: a crisp bicubic filter enlarges it
  // on the way. It compares colours squeezed the way the eye sees them and may not
  // overshoot its neighbours, so highlights get no dark rims.
  vec2 p = vUv * uSize.xy, m = floor(p - 0.5) + 0.5, f = p - m; float k = 0.5 + 0.7 * uSharpen;
  vec2 w0 = f * (-k + f * (2.0 * k - k * f)), w1 = 1.0 + f * f * ((k - 3.0) + (2.0 - k) * f), w2 = f * (k + f * ((3.0 - 2.0 * k) + (k - 2.0) * f)), w3 = f * f * (-k + k * f), w12 = w1 + w2;
  vec2 a = (m - 1.0) * uSize.zw, b = (m + w2 / w12) * uSize.zw, q = (m + 2.0) * uSize.zw;
  vec3 C = soft(T(b)), N = soft(T(vec2(b.x, a.y))), W = soft(T(vec2(a.x, b.y))), E = soft(T(vec2(q.x, b.y))), S = soft(T(vec2(b.x, q.y))); float kc = w12.x * w12.y; vec4 kn = vec4(w12.x * w0.y, w0.x * w12.y, w3.x * w12.y, w12.x * w3.y);
  vec3 col = clamp((C * kc + N * kn.x + W * kn.y + E * kn.z + S * kn.w) / (kc + kn.x + kn.y + kn.z + kn.w), min(C, min(min(N, S), min(W, E))), min(max(C, max(max(N, S), max(W, E))), vec3(0.9999))); col /= 1.0 - max(col.r, max(col.g, col.b));
#else
  vec3 col = T(vUv);
#endif
#ifndef LAYER
  float amt = uSpeed * smoothstep(0.18, 0.75, r) * 0.035;
  if (amt > 0.0005) { vec3 acc = col; for (int i = 1; i < 6; i++) acc += T(vUv - d * amt * float(i)); col = acc / 6.0; }
#endif
#if !defined(UPSCALE) || defined(EARLY)
  else if (uAA > 0.5) col = fxaa(col, uPx);
#ifndef EARLY
  else if (uSharpen > 0.0) {
    // contrast-adaptive sharpening (after AMD's RCAS): as strong as each spot allows
    // without overshooting its neighbours
    vec3 n = soft(T(vUv + vec2(0.0, uPx.y))), s = soft(T(vUv - vec2(0.0, uPx.y))), e = soft(T(vUv + vec2(uPx.x, 0.0))), w = soft(T(vUv - vec2(uPx.x, 0.0))), c = soft(col);
    vec3 mn = min(min(n, s), min(e, w)), mx = max(max(n, s), max(e, w)), lo = min(mn, c) / (4.0 * mx + 1e-4), hi = (1.0 - max(mx, c)) / min(4.0 * mn - 4.0, -1e-4);
    vec3 lob = max(-lo, hi); float k = clamp(max(lob.r, max(lob.g, lob.b)), -0.1875, 0.0) * uSharpen;
    c = clamp((k * (n + s + e + w) + c) / (4.0 * k + 1.0), 0.0, 0.9999); col = c / (1.0 - max(c.r, max(c.g, c.b)));
  }
#endif
#endif
  if (uBloom > 0.0) col += textureLod(tBloom, vUv, 0.0).rgb * uBloom;
  if (uRays > 0.0) col += textureLod(tRays, vUv, 0.0).rgb * uRayColor * uRays;
  col = mix(col, uFlashColor, uFlash * smoothstep(0.25, 0.8, r));
  vec3 rgb = aces(col * uBalance * (uExposure * uAdapt / 0.6));
  float l = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
  rgb = max(mix(vec3(l), rgb, uSaturation), 0.0);
  rgb = toSRGB(clamp(rgb, 0.0, 1.0));
  // split toning: gentle tints for the dark and bright ends, then contrast around mid grey
  float y = dot(rgb, vec3(0.299, 0.587, 0.114));
  rgb *= mix(mix(uShadowTint, vec3(1.0), smoothstep(0.0, 0.55, y)), uHighTint, smoothstep(0.5, 1.0, y));
  rgb = clamp((rgb - 0.5) * uContrast + 0.5, 0.0, 1.0);
#ifdef EARLY
  outColor = vec4(rgb + (hash(vUv * 1000.0 + uTime) - 0.5) / 1023.0, 1.0); return;
#endif
  rgb *= 1.0 - uVignette * smoothstep(0.45, 1.0, r);
  rgb += (hash(vUv * 1000.0 + uTime) - 0.5) * (1.5 / 255.0);
#ifdef LAYER
  outColor = vec4(rgb * L.a, L.a); return;
#endif
  // studio pages: darkness lets the page behind show through
  outColor = vec4(rgb, uClear > 0.5 ? clamp(max(rgb.r, max(rgb.g, rgb.b)) * 7.0, 0.0, 1.0) : 1.0);
}`,sd=Bn+As+`
uniform sampler2D tColor; uniform vec4 uSize; uniform float uSpeed, uVignette, uTime, uSharpen;
vec3 T(vec2 uv){ return textureLod(tColor, uv, 0.0).rgb; }
void main(){
  vec2 d = vUv - vec2(0.5, 0.52); float r = length(d);
#ifdef UPSCALE
  // a little smaller than the screen: a crisp bicubic filter that may not overshoot
  vec2 g = vUv * uSize.xy, m = floor(g - 0.5) + 0.5, f = g - m; float k = 0.55 + 0.55 * uSharpen;
  vec2 w0 = f * (-k + f * (2.0 * k - k * f)), w1 = 1.0 + f * f * ((k - 3.0) + (2.0 - k) * f), w2 = f * (k + f * ((3.0 - 2.0 * k) + (k - 2.0) * f)), w3 = f * f * (-k + k * f), w12 = w1 + w2;
  vec2 a = (m - 1.0) * uSize.zw, b = (m + w2 / w12) * uSize.zw, q = (m + 2.0) * uSize.zw;
  vec3 C = T(b), N = T(vec2(b.x, a.y)), W = T(vec2(a.x, b.y)), E = T(vec2(q.x, b.y)), S = T(vec2(b.x, q.y)); float kc = w12.x * w12.y; vec4 kn = vec4(w12.x * w0.y, w0.x * w12.y, w3.x * w12.y, w12.x * w3.y);
  vec3 c = clamp((C * kc + N * kn.x + W * kn.y + E * kn.z + S * kn.w) / (kc + kn.x + kn.y + kn.z + kn.w), min(C, min(min(N, S), min(W, E))), max(C, max(max(N, S), max(W, E))));
#else
  ivec2 at = ivec2(gl_FragCoord.xy), top = ivec2(uSize.xy) - 1; vec3 c = texelFetch(tColor, at, 0).rgb;
  if (uSharpen > 0.0) {
    // contrast-adaptive sharpening (after AMD's RCAS) of the finished picture. Done before
    // the frames are put together, their average would take most of it away again
    vec3 n = texelFetch(tColor, min(at + ivec2(0, 1), top), 0).rgb, s = texelFetch(tColor, max(at - ivec2(0, 1), ivec2(0)), 0).rgb, e = texelFetch(tColor, min(at + ivec2(1, 0), top), 0).rgb, w = texelFetch(tColor, max(at - ivec2(1, 0), ivec2(0)), 0).rgb;
    vec3 mn = min(min(n, s), min(e, w)), mx = max(max(n, s), max(e, w)), lo = min(mn, c) / (4.0 * mx + 1e-4), hi = (1.0 - max(mx, c)) / min(4.0 * mn - 4.0, -1e-4), lob = max(-lo, hi);
    float k = clamp(max(lob.r, max(lob.g, lob.b)), -0.1875, 0.0) * uSharpen; c = clamp((k * (n + s + e + w) + c) / (4.0 * k + 1.0), 0.0, 1.0);
  }
#endif
  if (uSpeed > 0.0) { float amt = uSpeed * smoothstep(0.18, 0.75, r) * 0.035; vec3 acc = c; for (int i = 1; i < 6; i++) acc += T(vUv - d * amt * float(i)); c = acc / 6.0; }
  c *= 1.0 - uVignette * smoothstep(0.45, 1.0, r); outColor = vec4(c + (ign(gl_FragCoord.xy + uTime) - 0.5) * (1.5 / 255.0), 1.0);
}`;var Dn=10,sh=48,N0=(s,e)=>{let t=1,n=0;for(;s>0;)t/=e,n+=t*(s%e),s=Math.floor(s/e);return n},U0=`precision highp float; precision highp int; in vec2 vUv;
// With LDR defined the pictures are graded already (see slim in pipeline.js): plain
// screen colours need no taming.
#ifdef LDR
vec3 enc(vec3 c){ return vec3(dot(c, vec3(0.25, 0.5, 0.25)), 0.5 * (c.r - c.b), dot(c, vec3(-0.25, 0.5, -0.25))); }
vec3 rgb(vec3 y){ float t = y.x - y.z; return clamp(vec3(t + y.y, y.x + y.z, t - y.y), 0.0, 1.0); }
vec3 dec(vec3 y){ return rgb(y); }
#else
// bright pixels are tamed and colour is split from brightness while comparing
vec3 enc(vec3 c){ c = clamp(c, 0.0, 6.0e4); c /= 1.0 + max(c.r, max(c.g, c.b)); return vec3(dot(c, vec3(0.25, 0.5, 0.25)), 0.5 * (c.r - c.b), dot(c, vec3(-0.25, 0.5, -0.25))); }
vec3 rgb(vec3 y){ float t = y.x - y.z; return clamp(vec3(t + y.y, y.x + y.z, t - y.y), 0.0, 0.9999); }
vec3 dec(vec3 y){ vec3 c = rgb(y); return c / (1.0 - max(c.r, max(c.g, c.b))); }
#endif
`,rd=`${U0}layout(location = 0) out highp vec4 outMean; layout(location = 1) out highp vec4 outMove;
#ifndef LDR
layout(location = 2) out highp vec4 outSpread;
#endif
uniform sampler2D tColor; uniform highp sampler2D tDepth, tBefore; uniform vec4 uLow; uniform vec2 uJit, uJitBefore; uniform mat4 uReproj;
uniform int uCars; uniform mat4 uCarIn[${Dn}], uCarOut[${Dn}]; uniform vec3 uCarMid[${Dn}], uCarHalf[${Dn}]; uniform float uCarNew[${Dn}], uCabin; uniform vec4 uCarAt[${Dn}]; // uCarAt: where on the picture a car is (middle, half size)
#define C(X, Y) enc(texelFetch(tColor, clamp(b + ivec2(X, Y), ivec2(0), top), 0).rgb)
#define D(X, Y) texelFetch(tDepth, clamp(b + ivec2(X, Y), ivec2(0), top), 0).r
void main(){
  ivec2 b = ivec2(gl_FragCoord.xy), top = ivec2(uLow.xy) - 1;
  // open sky is smooth: nothing to work out (TEMPORAL passes it straight on)
  vec4 z = vec4(D(-1, -1), D(1, -1), D(-1, 1), D(1, 1)); float here = D(0, 0);
  bool sky = here >= 1.0 && min(min(z.x, z.y), min(z.z, z.w)) >= 1.0;
#ifdef LDR
  if (sky) { vec4 far = vec4((gl_FragCoord.xy - uJit) * uLow.zw * 2.0 - 1.0, 1.0, 1.0), was = uReproj * far; outMean = vec4(texelFetch(tColor, b, 0).rgb, 0.0); outMove = vec4(was.w > 0.0 ? (far.xy - was.xy / was.w) * 0.5 : vec2(9.0), 0.0, 0.0); return; }
#endif
  vec3 c = C(0, 0), m1 = c * 0.25, m2 = c * c * 0.25;
  c = C(-1, 0); m1 += c * 0.125; m2 += c * c * 0.125; c = C(1, 0); m1 += c * 0.125; m2 += c * c * 0.125; c = C(0, -1); m1 += c * 0.125; m2 += c * c * 0.125; c = C(0, 1); m1 += c * 0.125; m2 += c * c * 0.125;
  c = C(-1, -1); m1 += c * 0.0625; m2 += c * c * 0.0625; c = C(1, -1); m1 += c * 0.0625; m2 += c * c * 0.0625; c = C(-1, 1); m1 += c * 0.0625; m2 += c * c * 0.0625; c = C(1, 1); m1 += c * 0.0625; m2 += c * c * 0.0625;
  // Beside something that stands in front, its motion counts, so outlines travel with
  // their object. In front means clearly nearer than the slope of the surface explains:
  // the ground one row further down is nearer too, but borrowing its motion would bend
  // every post at its foot.
  float near = here; vec2 from = vec2(0.0);
  float slope = min(abs(z.x - here), abs(z.w - here)) + min(abs(z.y - here), abs(z.z - here)), front = here - 0.02 * (1.0 - here) - 3.0 * slope;
  if (z.x < min(near, front)) { near = z.x; from = vec2(-1.0); } if (z.y < min(near, front)) { near = z.y; from = vec2(1.0, -1.0); } if (z.z < min(near, front)) { near = z.z; from = vec2(-1.0, 1.0); } if (z.w < min(near, front)) { near = z.w; from = vec2(1.0); }
  vec4 ndc = vec4((gl_FragCoord.xy - uJit + from) * uLow.zw * 2.0 - 1.0, near * 2.0 - 1.0, 1.0), was = uReproj * ndc;
  float anew = 0.0;
  if (near < 1.0) for (int i = 0; i < uCars; i++) { vec2 e = abs(ndc.xy - uCarAt[i].xy) - uCarAt[i].zw; if (max(e.x, e.y) > 0.0) continue; vec4 q = uCarIn[i] * ndc; q.xyz /= q.w; if (all(lessThan(abs(q.xyz - uCarMid[i]), uCarHalf[i]))) { was = uCarOut[i] * vec4(q.xyz, 1.0); anew = uCarNew[i]; break; } }
  vec3 dev = sqrt(max(m2 - m1 * m1, 0.0));
#ifdef LDR
  outMean = vec4(rgb(m1), sqrt(max(dev.x, max(dev.y, dev.z)))); // the spread rides along: one look-up less for every finished pixel
#else
  outMean = vec4(rgb(m1), 1.0); outSpread = vec4(dev, 1.0);
#endif
  // Uncovered: something nearer stood here a frame ago (a post, a trunk, a car), so the
  // memory shows that and not this. Depth is kept as 1 - depth, which is about 1 / distance.
  float gone = 0.0; vec2 at = (was.xy / was.w * 0.5 + 0.5) * uLow.xy + uJitBefore;
  if (was.w > 0.0 && near < 1.0 && all(greaterThanEqual(at, vec2(0.0))) && all(lessThan(at, uLow.xy))) {
    float then = texelFetch(tBefore, ivec2(at), 0).a, want = 0.5 - 0.5 * was.z / was.w;
    gone = step(want * 1.012 + slope * 1.5, then);
    // From the driver's seat the road streams out from behind pillars and mirror arms, which
    // are only a pixel or two wide here. Their outline has reached the memory as well, and
    // dark on dark it is not noticed as wrong: it travelled down the road as a trail of copies.
    if (uCabin > 0.0) { ivec2 p = ivec2(at); then = max(then, max(max(texelFetch(tBefore, clamp(p + ivec2(-1, -1), ivec2(0), top), 0).a, texelFetch(tBefore, clamp(p + ivec2(1, -1), ivec2(0), top), 0).a), max(texelFetch(tBefore, clamp(p + ivec2(-1, 1), ivec2(0), top), 0).a, texelFetch(tBefore, clamp(p + ivec2(1, 1), ivec2(0), top), 0).a)));
      if (then > uCabin && want < then * 0.7) gone = 1.18; } // 1.18: nothing at all is kept
  } else if (near >= 1.0 && was.w > 0.0) gone = step(1e-5, texelFetch(tBefore, clamp(ivec2(at), ivec2(0), top), 0).a);
  gone = max(gone, anew);
  outMove = vec4(was.w > 0.0 ? (ndc.xy - was.xy / was.w) * 0.5 : vec2(9.0), gone, 1.0 - here);
}`,od=`${U0}layout(location = 0) out highp vec4 outColor;
uniform sampler2D tColor, tHist, tMean, tSpread, tMove; uniform vec4 uLow, uOut; uniform vec2 uJit; uniform float uReset, uTight, uTick;
// history with a bicubic filter, a little sharper than usual: in motion the picture goes
// through it every frame, and each time loses a trace of its finest detail
vec4 past(vec2 uv){
  vec2 p = uv * uOut.xy, m = floor(p - 0.5) + 0.5, f = p - m;
  const float K = 0.6; vec2 w0 = f * (-K + f * (2.0 * K - K * f)), w1 = 1.0 + f * f * ((K - 3.0) + (2.0 - K) * f), w2 = f * (K + f * ((3.0 - 2.0 * K) + (K - 2.0) * f)), w3 = f * f * (-K + K * f), w12 = w1 + w2;
  vec2 a = (m - 1.0) * uOut.zw, b = (m + w2 / w12) * uOut.zw, c = (m + 2.0) * uOut.zw;
  vec4 s = textureLod(tHist, b, 0.0); vec4 n = vec4(w12.x * w0.y, w0.x * w12.y, w3.x * w12.y, w12.x * w3.y); float k = w12.x * w12.y;
  vec3 r = s.rgb * k + textureLod(tHist, vec2(b.x, a.y), 0.0).rgb * n.x + textureLod(tHist, vec2(a.x, b.y), 0.0).rgb * n.y + textureLod(tHist, vec2(c.x, b.y), 0.0).rgb * n.z + textureLod(tHist, vec2(b.x, c.y), 0.0).rgb * n.w;
  return vec4(max(r / (k + n.x + n.y + n.z + n.w), 0.0), s.a);
}
void main(){
  vec2 at = vUv * uLow.xy + uJit, near = floor(at) + 0.5, d = (near - at) * uOut.xy * uLow.zw, luv = at * uLow.zw;
  vec4 way = textureLod(tMove, luv, 0.0);
#ifdef LDR
  if (way.a <= 0.0) { outColor = vec4(textureLod(tColor, luv, 0.0).rgb, 4.0 / ${sh.toFixed(1)}); return; } // sky all around
#endif
  // the one sample of this frame that fell closest, and how close it is to the centre
  vec3 now = enc(texelFetch(tColor, clamp(ivec2(near), ivec2(0), ivec2(uLow.xy) - 1), 0).rgb); float sure = exp(-uTight * dot(d, d)) + 0.004;
  vec4 mt = textureLod(tMean, luv, 0.0); vec3 m = vec3(dot(mt.rgb, vec3(0.25, 0.5, 0.25)), 0.5 * (mt.r - mt.b), dot(mt.rgb, vec3(-0.25, 0.5, -0.25)));
#ifdef LDR
  vec3 dev = vec3(mt.a * mt.a);
#else
  vec3 dev = textureLod(tSpread, luv, 0.0).rgb;
#endif
  // motion changes gradually along a surface and jumps at an outline
  vec4 mv = texelFetch(tMove, clamp(ivec2(near), ivec2(0), ivec2(uLow.xy) - 1), 0); vec2 move = mv.rg, slow = way.rg; vec2 gap = abs(slow - move) * uOut.xy; if (max(gap.x, gap.y) < 1.5) move = slow;
  vec2 uv = vUv - move; vec4 h = past(uv);
  float mem = uReset > 0.5 || uv != clamp(uv, vec2(0.0), vec2(1.0)) ? 0.0 : h.a * ${sh.toFixed(1)} * max(0.0, 1.0 - 0.85 * mv.b), speed = length(move * uOut.xy);
  // Pull the memory into the range of the colours around it. In motion that range is
  // narrow, so nothing leaves a trail. Where nothing moves, the small picture jumps by
  // parts of a pixel from frame to frame while the memory knows better: it may stray
  // further, which is what lets fine detail settle instead of being smoothed away.
  float calm = 1.0 - clamp(speed * 1.6, 0.0, 1.0), run = clamp(speed * 0.10, 0.0, 1.0);
  dev = dev * mix(mix(1.8, 1.25, run), 3.2, calm) + 5e-4 + calm * 4e-3; vec3 off = enc(h.rgb) - m, u = abs(off / dev); float far = max(u.x, max(u.y, u.z)); if (far > 1.0) { off /= far; mem *= mix(1.0, 0.6, clamp(far - 1.0, 0.0, 1.0)); }
  // In motion there is no time to wait for a sample that falls right here, and giving the
  // few pixels that got one much more of it than their neighbours cuts teeth into every
  // slanting edge: all get an equal, interpolated share.
  float even = 1.0 - calm; vec3 mid = enc(textureLod(tColor, luv, 0.0).rgb), cur = mix(m, mix(now, mix(mid, now, sure), even), clamp(mem * 0.6, 0.0, 1.0)); sure = sure + 0.05 * even;
  // with little to lean on, a soft look at this frame beats a blocky one
  float a = sure / (mem + sure);
  outColor = vec4(dec(mix(m + off, cur, a)), min(mem + sure, mix(mix(20.0, 8.0, run), ${sh.toFixed(1)}, calm)) / ${sh.toFixed(1)});
#ifdef LDR
  // 8 bits per colour would swallow the small steps a long memory takes: noise decides
  // which way to round, so the average over a few frames is right
  float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uTick * 5.588238, vec2(0.06711056, 0.00583715))));
  outColor.rgb += (n - 0.5) / 255.0;
#endif
}`,rh=class{constructor(){this.jit=new ve,this.jitBefore=new ve,this.k=0,this.reproj=new ze,this.inv=new ze,this.m=new ze,this.reset=!0,this.movers=[],this.fresh=new Float32Array(Dn),this.cabin=0,this.pos=new N(1e9,0,0),this.dir=new N,this.d=new N,this.in=Array.from({length:Dn},()=>new ze),this.out=Array.from({length:Dn},()=>new ze),this.mid=Array.from({length:Dn},()=>new N),this.half=Array.from({length:Dn},()=>new N),this.at=Array.from({length:Dn},()=>new ht),this.box=new ht}before(e,t,n,i){let r=Math.min(32,Math.max(8,Math.ceil(8/(i*i))));this.k=(this.k+1)%r,this.jitBefore.copy(this.jit),this.jit.set(N0(this.k+1,2)-.5,N0(this.k+1,3)-.5);let o=e.projectionMatrix.elements;this.p8=o[8],this.p9=o[9],o[8]-=this.jit.x*2/t,o[9]-=this.jit.y*2/n,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}after(e){let t=e.projectionMatrix.elements;t[8]=this.p8,t[9]=this.p9,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}bound(e,t,n){let i=9,r=-9,o=9,a=-9,l=this.m.multiplyMatrices(e,t.root.matrixWorld),c=this.box;for(let h=0;h<8;h++){if(c.set(t.mid.x+(h&1?t.half.x:-t.half.x),t.mid.y+(h&2?t.half.y:-t.half.y),t.mid.z+(h&4?t.half.z:-t.half.z),1).applyMatrix4(l),c.w<.05){n.set(0,0,9,9);return}let u=c.x/c.w,f=c.y/c.w;i=Math.min(i,u),r=Math.max(r,u),o=Math.min(o,f),a=Math.max(a,f)}n.set((i+r)/2,(o+a)/2,(r-i)/2+.01,(a-o)/2+.01)}motion(e,t,n){this.inv.copy(e).invert(),this.reproj.multiplyMatrices(t,this.inv),n.getWorldDirection(this.d);let i=this.reset||n.position.distanceTo(this.pos)>14||this.d.dot(this.dir)<.6;this.reset=!1,this.pos.copy(n.position),this.dir.copy(this.d);let r=0,o=this.movers.filter(a=>{let l=a.root.matrixWorld.elements,c=n.position;return a.root.visible&&(!a.on||a.on())&&(a.far=a.first?-a.first:(l[12]-c.x)**2+(l[13]-c.y)**2+(l[14]-c.z)**2)<9e3}).sort((a,l)=>a.far-l.far);for(let a of o){if(r===Dn)break;this.in[r].copy(a.root.matrixWorld).invert().multiply(this.inv),this.out[r].multiplyMatrices(t,a.last??(a.last=a.root.matrixWorld.clone())),this.mid[r].copy(a.mid),this.half[r].copy(a.half),this.fresh[r]=a.fresh?a.fresh():0,this.bound(e,a,this.at[r]),r++}for(let a of this.movers)(a.last??(a.last=new ze)).copy(a.root.matrixWorld);return this.cars=r,i}};var Qa={value:0};var O0={morning:{exposure:.7,contrast:1.08,saturation:1.12,temperature:.1,shadows:[.97,1,1.05],highlights:[1.03,1,.96],bloom:[.055,2.2,1.2,.62],rays:.2,mist:.9,haze:0,vignette:.2},noon:{exposure:.56,contrast:1.1,saturation:1.14,temperature:0,shadows:[.98,1,1.03],highlights:[1,1,1],bloom:[.045,3,1.5,.55],rays:.09,mist:0,haze:1,vignette:.18},golden:{exposure:.74,contrast:1.09,saturation:1.1,temperature:.26,shadows:[.95,.99,1.07],highlights:[1.05,1,.93],bloom:[.07,2,1.2,.68],rays:.24,mist:.35,haze:.25,vignette:.22},night:{exposure:.85,contrast:1.06,saturation:1.1,temperature:-.1,shadows:[.94,.99,1.1],highlights:[1.03,1,.97],bloom:[.1,1,.7,.72],rays:0,mist:.6,haze:0,vignette:.26},overcast:{exposure:1.1,contrast:1.09,saturation:1.1,temperature:-.05,shadows:[.98,1,1.03],highlights:[1,1,1],bloom:[.05,1.7,1,.6],rays:0,mist:.5,haze:0,vignette:.2},rain:{exposure:1.1,contrast:1.08,saturation:1.05,temperature:-.12,shadows:[.97,1,1.05],highlights:[.99,1,1.01],bloom:[.07,1.5,1,.7],rays:0,mist:1.3,haze:0,vignette:.22},showcase:{exposure:.8,contrast:1.1,saturation:1.08,temperature:.03,shadows:[.97,.99,1.05],highlights:[1.02,1,.98],bloom:[.06,1.6,.9,.6],rays:0,mist:0,haze:0,vignette:.32}};var k0=s=>[1+.1*s,1,1-.13*s];var ms={format:ci,type:Ui},yo={format:Bt,type:Rt},G0={format:Bt,type:et},oh=class{constructor(e,t){this.renderer=e,this.f={samples:0,ao:0,mist:!0,bloomDiv:2,bloomLevels:5,rays:0,dofTaps:24,velocity:!1,haze:!1,temporal:!1,...t},this.w=this.h=1,this.pr=1,this.scale=1,this.temporal=this.f.temporal?new rh:null,this.on={ao:!!this.f.ao,bloom:!!this.f.bloomDiv,rays:!!this.f.rays,velocity:!!this.f.velocity,haze:!!this.f.haze,dof:!1,mist:!!this.f.mist},this.exact=!1,this.adapt=1,this.sky=1,this.dof={focus:10,aperture:0,near:1,radius:14},this.quad=new nh,this.late=[],this.rt={},this.mat={},this.look=null,this.cam=new ht,this.view2world=new ze,this.prevVP=new ze,this.vp=new ze,this.first=!0,this.sun=new ht,this.sunDir=new N(0,1,0),this.v=new N,this.time=0,this.white=new Be(1,1,1),this.sunColor=new Be(1,.8,.6),this.ground=0,this.velocityPass=null,this.hazePass=null,this.scene=this.target("scene",1,1,{...ms,samples:this.f.samples,depth:!0}),this.build()}target(e,t,n,{samples:i=0,depth:r=!1,format:o,type:a,filter:l=wt}){let c=new Kt(Math.max(1,t),Math.max(1,n),{format:o,type:a,samples:i,depthBuffer:r,minFilter:l,magFilter:l,generateMipmaps:!1});return r&&(c.depthTexture=new jn(c.width,c.height,Rn),c.depthTexture.minFilter=c.depthTexture.magFilter=St),c.texture.name=`post-${e}`,this.rt[e]=c,c}need(e,t,n,i=!1){let r=Math.max(1,Math.round((i?this.ow:this.pw)/t)),o=Math.max(1,Math.round((i?this.oh:this.ph)/t)),a=this.rt[e];return a?((a.width!==r||a.height!==o)&&a.setSize(r,o),a):this.target(e,r,o,n)}ranges(e){let t=this.flip?"rangesA":"rangesB",n=this.rt[t];if(n&&n.textures.length!==(e?2:3)&&(this.drop(t),n=null),!n){n=this.rt[t]=new Kt(this.pw,this.ph,{count:e?2:3,depthBuffer:!1,minFilter:wt,magFilter:wt,generateMipmaps:!1,...ms});let i=n.textures[1];i.format=Bt,e&&(n.textures[0].format=Bt,n.textures[0].type=et),i.type=Rt,n.textures.forEach((r,o)=>{r.name=`post-range${o}`})}return(n.width!==this.pw||n.height!==this.ph)&&n.setSize(this.pw,this.ph),n}drop(e){let t=this.rt[e];t&&(t.depthTexture?.dispose(),t.dispose(),delete this.rt[e])}shader(e,t,n,i={}){let r=new mn({name:`post-${e}`,glslVersion:Ra,vertexShader:S0,fragmentShader:t,uniforms:n,defines:i,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Pi});return this.mat[e]=r}build(){let e=()=>({tDepth:{value:this.scene.depthTexture},uCam:{value:this.cam},uView2World:{value:this.view2world}}),t=o=>({value:o}),n=()=>new ve;this.f.ao&&this.shader("ao",C0,{...e(),uPx:t(n()),uRadius:t(.75),uTick:Qa},{SAMPLES:this.f.ao});let i={};if(this.f.ao&&(i.USE_AO=1),this.f.mist&&(i.USE_MIST=1),this.shader("resolve",w0,{...e(),tColor:t(null),tAO:t(null),uAOPx:t(n()),uAOAmount:t(.85),uMist:t(new ht(0,.35,0,0)),uMistColor:t(new Be),uSunColor:t(new Be),uSunDir:t(this.sunDir),uCamPos:t(new N)},i),this.temporal){let o=this.temporal,a={tColor:t(null),uLow:t(new ht),uJit:t(o.jit)};this.shader("gather",rd,{...a,tDepth:{value:this.scene.depthTexture},uReproj:t(o.reproj),tBefore:t(null),uJitBefore:t(o.jitBefore),uCars:t(0),uCarIn:t(o.in),uCarOut:t(o.out),uCarMid:t(o.mid),uCarHalf:t(o.half),uCarAt:t(o.at),uCarNew:t(o.fresh),uCabin:t(0)}),this.shader("temporal",od,{...a,tHist:t(null),tMean:t(null),tSpread:t(null),tMove:t(null),uOut:t(new ht),uReset:t(1),uTight:t(1.7),uTick:Qa}),this.f.slim&&(this.shader("gatherL",rd,this.mat.gather.uniforms,{LDR:1}),this.shader("temporalL",od,this.mat.temporal.uniforms,{LDR:1}))}this.shader("bloomIn",b0,{tColor:t(null),uPx:t(n()),uKnee:t(n())}),this.shader("bloomDown",I0,{tColor:t(null),uPx:t(n())}),this.shader("bloomUp",T0,{tColor:t(null),tHigh:t(null),uPx:t(n()),uSpread:t(.6)}),this.f.rays&&(this.shader("raysIn",R0,{...e(),tColor:t(null),uSun:t(this.sun)}),this.shader("raysBlur",B0,{tColor:t(null),uSun:t(this.sun),uLen:t(.4),uJitter:t(0)})),this.dofU=new ht;let r=()=>({uDof:t(this.dofU)});this.shader("dofIn",D0,{...e(),...r(),tColor:t(null),uPx:t(n())}),this.shader("dofBlur",L0,{...r(),tColor:t(null),uPx:t(n())},{TAPS:this.f.dofTaps}),this.lensU={...e(),...r(),tColor:t(null),uPx:t(n()),uTime:t(0),tHaze:t(null),uHot:t(new N),tDof:t(null),tMotion:t(null)},this.f.velocity&&this.shader("motion",F0,{...e(),tColor:t(null),tVel:t(null),uPx:t(n()),uShutter:t(new ve(.45,.035)),uWorld2Prev:t(this.prevVP),uCamPos:t(new N)},this.f.cameraBlur?{CAMERA:1}:{}),this.lens=new Map,this.shader("grade",ih,{tColor:t(null),tBloom:t(null),tRays:t(null),uPx:t(n()),uSpeed:t(0),uVignette:t(.22),uTime:t(0),uFlash:t(0),uExposure:t(1),uContrast:t(1.1),uSaturation:t(1.1),uSharpen:t(.25),uAA:t(0),uBloom:t(0),uRays:t(0),uClear:t(0),uAdapt:t(1),uSize:t(new ht),uFlashColor:t(new Be(1,.2,.1)),uBalance:t(new N(1,1,1)),uShadowTint:t(new N(1,1,1)),uHighTint:t(new N(1,1,1)),uRayColor:t(this.sunColor)}),this.temporal&&this.shader("gradeUp",ih,this.mat.grade.uniforms,{UPSCALE:1}),this.temporal&&this.f.slim&&(this.shader("gradeEarly",ih,this.mat.grade.uniforms,{EARLY:1,UPSCALE:1}),this.shader("finish",sd,this.mat.grade.uniforms),this.shader("finishUp",sd,this.mat.grade.uniforms,{UPSCALE:1})),this.grade.uAA.value=this.f.samples||this.temporal?0:1,this.temporal&&(this.grade.uSharpen.value=.55)}setTaps(e){let t=this.mat.dofBlur;t.defines.TAPS!==e&&(t.defines.TAPS=e,t.needsUpdate=!0)}get grade(){return this.mat.grade.uniforms}setLook(e){this.look=e;let t=this.grade;t.uExposure.value=e.exposure,t.uContrast.value=e.contrast,t.uSaturation.value=e.saturation,t.uVignette.value=e.vignette,t.uBalance.value.fromArray(k0(e.temperature)),t.uShadowTint.value.fromArray(e.shadows),t.uHighTint.value.fromArray(e.highlights)}setSamples(e){this.scene.samples!==e&&(this.scene.samples=e,this.scene.dispose(),this.grade.uAA.value=e||this.temporal?0:1)}setSize(e,t,n,i=1,r=1){this.w=e,this.h=t,this.pr=n*i,this.fullW=Math.max(1,Math.floor(e*n)),this.fullH=Math.max(1,Math.floor(t*n));let o=Math.max(1,Math.floor(e*n)),a=Math.max(1,Math.floor(t*n));this.temporal||(r=i),this.pw=Math.max(1,Math.round(o*i)),this.ph=Math.max(1,Math.round(a*i)),this.ow=Math.max(this.pw,Math.round(o*r)),this.oh=Math.max(this.ph,Math.round(a*r)),this.scale=this.pw/this.ow,this.small=this.ow<o-1,(this.scene.width!==this.pw||this.scene.height!==this.ph)&&this.scene.setSize(this.pw,this.ph)}pass(e,t){this.quad.material=this.mat[e]||e,this.renderer.setRenderTarget(t),this.quad.render(this.renderer)}px(e,t,n=1){return e.value.set(n/t.width,n/t.height),e}track(e){e.updateMatrixWorld();let t=Math.tan(zs.degToRad(e.fov)/2)/(e.zoom||1);this.cam.set(e.near,e.far,t*e.aspect,t),this.view2world.copy(e.matrixWorld),this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)}render(e,t,n={}){let i=this.renderer,r=this.f,o=this.on,a=this.mat,l=n.dt??.016;this.time+=l;let c=i.autoClear;this.track(t),this.first&&(this.prevVP.copy(this.vp),this.first=!1);let h=this.carLayer,u=!!h&&h.prepare(t,r.slim&&!this.exact&&!n.output&&!n.inside&&this.pw<this.fullW*.93&&!o.dof&&!(o.velocity&&this.velocityPass)),f=this.temporal;Qa.value=f?(Qa.value+1)%64:0,f&&f.before(t,this.pw,this.ph,this.scale),i.setRenderTarget(this.scene),i.autoClear=!0,i.render(e,t);let d=this.need("lit",1,ms),p=a.resolve.uniforms;if(r.ao){if(o.ao){let v=this.need("ao",2,{format:cn,type:Rt,filter:St});this.px(a.ao.uniforms.uPx,this.scene),this.pass("ao",v),p.tAO.value=v.texture,this.px(p.uAOPx,v)}p.uAOAmount.value=o.ao?.85:0,!o.ao&&!p.tAO.value&&(p.tAO.value=this.scene.texture)}p.tColor.value=this.scene.texture,p.uCamPos.value.copy(t.position),p.uMist.value.z=this.ground,p.uMist.value.w=this.time,p.uMist.value.x!==this.mistNow&&(this.mist0=p.uMist.value.x),p.uMist.value.x=this.mistNow=this.mist0*this.sky,this.pass("resolve",d),i.autoClear=!1;let g=i.shadowMap.autoUpdate;i.shadowMap.autoUpdate=!1,i.setRenderTarget(d);for(let v of this.late)v.visible&&i.render(v,t);i.shadowMap.autoUpdate=g,f&&f.after(t);let A=this.dof,m=o.dof&&A.aperture>.001,y=o.velocity&&this.velocityPass&&(n.shutter??0)>0,M=o.haze&&this.hazePass,x=this.grade,S=f&&r.slim&&!this.exact&&!m&&!y&&!M&&!n.output;if(x.uAdapt.value=this.adapt,x.uFlash.value=n.flash||0,x.uTime.value=this.time*7%100,u&&h.draw(t),S){this.glow(d,d,t,n),x.tColor.value=d.texture;let v=this.need("dev",1,G0);this.px(x.uPx,d),x.uSpeed.value=0,this.pass("gradeEarly",v);let L=this.join(v,t,!0);x.tColor.value=L.texture,this.px(x.uPx,L),x.uSpeed.value=n.speedBlur||0,x.uSize.value.set(L.width,L.height,1/L.width,1/L.height),this.pass(this.small?"finishUp":"finish",null),u&&h.compose(),i.autoClear=c,this.prevVP.copy(this.vp);return}let E=f?this.join(d,t,!1):d,_=E;if(m||y||M){let v=this.lensU,L=`${m?"d":""}${y?"v":""}${M?"h":""}`;if(this.dofU.set(A.focus,A.aperture,A.radius*this.oh/1080,A.near),m){let B=this.need("dofA",2,yo,!0),F=this.need("dofB",2,yo,!0);a.dofIn.uniforms.tColor.value=E.texture,this.px(a.dofIn.uniforms.uPx,E),this.pass("dofIn",B),a.dofBlur.uniforms.tColor.value=B.texture,this.px(a.dofBlur.uniforms.uPx,B),this.pass("dofBlur",F),v.tDof.value=F.texture}if(y){let B=this.need("velocity",2,{...yo,filter:St}),F=this.need("motion",2,yo,!0),Q=a.motion.uniforms;this.velocityPass(i,B,t),Q.tVel.value=B.texture,Q.tColor.value=E.texture,this.px(Q.uPx,E),Q.uShutter.value.x=n.shutter,Q.uCamPos.value.copy(t.position),this.pass("motion",F),v.tMotion.value=F.texture}if(M){let B=this.need("haze",4,yo);this.hazePass(i,B,t),v.tHaze.value=B.texture,v.uHot.value.set(n.hotRoad||0,this.ground,t.position.y)}v.tColor.value=E.texture,this.px(v.uPx,E),v.uTime.value=this.time%1e3,this.lens.has(L)||this.lens.set(L,this.shader(`lens-${L}`,P0,v,{...m&&{USE_DOF:1},...y&&{USE_VELOCITY:1},...M&&{USE_HAZE:1}})),_=this.need("lens",1,ms,!0),this.pass(this.lens.get(L),_)}this.glow(_,d,t,n),x.tColor.value=_.texture,this.px(x.uPx,_),x.uSpeed.value=y?0:n.speedBlur||0,x.uSize.value.set(_.width,_.height,1/_.width,1/_.height),this.pass(this.small&&!n.output?"gradeUp":"grade",n.output||null),i.autoClear=c,this.prevVP.copy(this.vp)}join(e,t,n){let i=this.mat,r=this.temporal,o=i.temporal.uniforms,a=this.ranges(n),l=n?G0:yo,c=n?"histC":"histA",h=n?"histD":"histB",u=this.need(c,1,l,!0),f=this.need(h,1,l,!0);if(this.slimNow!==n){this.slimNow=n,r.reset=!0;for(let A of n?["histA","histB"]:["histC","histD","dev"])this.drop(A)}let d=this.flip?u:f,p=this.flip?f:u;this.flip=!this.flip,(this.histW!==u.width||this.histH!==u.height)&&(r.reset=!0,this.histW=u.width,this.histH=u.height),o.uReset.value=r.motion(this.vp,this.prevVP,t)?1:0,i.gather.uniforms.uCars.value=r.cars,i.gather.uniforms.uCabin.value=r.cabin,o.tMean.value=a.textures[0],o.tMove.value=a.textures[1],o.tSpread.value=a.textures[2]||null,o.tColor.value=e.texture,o.tHist.value=p.texture,o.uLow.value.set(this.pw,this.ph,1/this.pw,1/this.ph),o.uOut.value.set(this.ow,this.oh,1/this.ow,1/this.oh);let g=this.rt[a===this.rt.rangesA?"rangesB":"rangesA"];return i.gather.uniforms.tBefore.value=g?.textures.length===a.textures.length?g.textures[1]:e.texture,this.pass(n?"gatherL":"gather",a),this.pass(n?"temporalL":"temporal",d),d}glow(e,t,n,i){let r=this.f,o=this.on,a=this.mat,l=a.resolve.uniforms,c=this.grade,h=this.look?.bloom||[.06,2,1,.6];if(o.bloom){let f=r.bloomLevels,d=[];for(let A=0;A<f;A++)d.push(this.need(`bloom${A}`,r.bloomDiv*2**A,ms,!0));let p=a.bloomIn.uniforms;p.tColor.value=e.texture,this.px(p.uPx,e,r.bloomDiv>2?1.5:1),p.uKnee.value.set(h[1],h[2]),this.pass("bloomIn",d[0]),this.carLayer?.on&&this.carLayer.shine(d[0]);for(let A=1;A<f;A++)a.bloomDown.uniforms.tColor.value=d[A-1].texture,this.px(a.bloomDown.uniforms.uPx,d[A-1]),this.pass("bloomDown",d[A]);let g=d[f-1];a.bloomUp.uniforms.uSpread.value=h[3];for(let A=f-2;A>=0;A--){let m=this.need(`glow${A}`,r.bloomDiv*2**A,ms,!0),y=a.bloomUp.uniforms;y.tColor.value=g.texture,y.tHigh.value=d[A].texture,this.px(y.uPx,g),this.pass("bloomUp",m),g=m}c.tBloom.value=g.texture,c.uBloom.value=h[0]*f*.55*(i.bloom??1)}else c.uBloom.value=0,c.tBloom.value||(c.tBloom.value=t.texture);let u=0;if(o.rays&&this.look?.rays>0){let f=this.v.copy(this.sunDir).multiplyScalar(5e3).add(n.position).project(n),d=n.getWorldDirection(l.uCamPos.value).dot(this.sunDir);l.uCamPos.value.copy(n.position);let p=f.x*.5+.5,g=f.y*.5+.5,A=Math.max(0,1-Math.max(Math.abs(p-.5)-.5,Math.abs(g-.5)-.5,0)*2.2);if(u=d>0?this.look.rays*A*Math.min(1,d*1.6):0,this.warm&&(u=.02),u>.01){this.sun.set(p,g,this.pw/this.ph,1);let m=this.need("raysA",r.rays,ms),y=this.need("raysB",r.rays,ms),M=a.raysBlur.uniforms;a.raysIn.uniforms.tColor.value=this.scene.texture,this.pass("raysIn",m),M.tColor.value=m.texture,M.uLen.value=.9,M.uJitter.value=.6,this.pass("raysBlur",y),M.tColor.value=y.texture,M.uLen.value=.3,M.uJitter.value=0,this.pass("raysBlur",m),M.tColor.value=m.texture,M.uLen.value=.09,this.pass("raysBlur",y),c.tRays.value=y.texture}else u=0}c.uRays.value=u,c.tRays.value||(c.tRays.value=t.texture)}dispose(){for(let e of Object.keys(this.rt))this.drop(e);for(let e in this.mat)this.mat[e].dispose();this.quad.dispose()}};var DS=[[5.4,2.6,-3.4,5.4,2.6,7,16774890],[1.1,5.6,6,2.6,-2.6,9,14280959],[1.1,5.6,-6.2,2.6,-3.2,6,16773344],[6.4,.55,0,6.4,-1.2,11,16777215],[4.2,2.6,6.2,2.4,4.6,1.5,12572927]],ah=class{constructor(e,{interactive:t=!0,autoRotate:n=.18,mood:i="studio",distance:r=7.2}={}){this.canvas=e,this.mood=i,e.classList.add(`studio-${i}`);let o=Pn().settings||{},a=p0(o.quality,o.gpu),l=a==="high"||a==="ultra",c=this.renderer=new Oc({canvas:e,antialias:!1,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});this.pr=Math.min(window.devicePixelRatio||1,a==="low"?1:go().kind==="dedicated"?2:1.25),c.outputColorSpace=mt,c.toneMapping=Qn,c.shadowMap.enabled=!0,c.shadowMap.type=Fs;let h=this.scene=new Ir,u=i==="hero";h.background=new Be(0);let f=this.room=new Ir,d=new Ze(new ya(30,32,16),new mn({side:tn,vertexShader:"varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",fragmentShader:"varying vec3 v; void main(){ float h = normalize( v ).y; gl_FragColor = vec4( mix( vec3( 0.030, 0.032, 0.037 ), vec3( 0.155, 0.165, 0.185 ), smoothstep( - 0.25, 0.9, h ) ), 1.0 ); }"}));f.add(d);for(let[v,L,B,F,Q,z,I]of DS){let P=new Ze(new An(v,L),new mn({side:ln,uniforms:{c:{value:new Be(I).multiplyScalar(z*(u?.9:1))}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",fragmentShader:"varying vec2 u; uniform vec3 c; void main(){ vec2 e = smoothstep( vec2( 0.0 ), vec2( 0.05 ), min( u, 1.0 - u ) ), q = u - 0.5; gl_FragColor = vec4( c * e.x * e.y * ( 1.0 - 0.75 * dot( q, q ) ), 1.0 ); }"}));P.position.set(B,F,Q),P.lookAt(0,.6,0),f.add(P)}let p=new so(c);this.envRT=p.fromScene(f,.006,.1,100,{size:512,position:new N(0,.7,0)}),p.dispose(),h.environment=this.envRT.texture,h.environmentIntensity=u?.95:1.05,this.camera=new kt(30,1,.1,60),this.distance=this.baseDistance=r,this.mirror={rt:null,cam:new kt,m:new ze,on:a!=="low"};let g=this.floorU={tMirror:{value:null},uMirror:{value:this.mirror.m},uOn:{value:this.mirror.on?1:0},uBg:{value:h.background}},A=new rt({color:2303789,roughness:.42,metalness:.1,envMapIntensity:.5});A.onBeforeCompile=v=>{Object.assign(v.uniforms,g),v.vertexShader=`varying vec3 vP;
`+v.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vP = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`),v.fragmentShader=`varying vec3 vP; uniform sampler2D tMirror; uniform mat4 uMirror; uniform float uOn; uniform vec3 uBg;
float fh( vec2 p ) { vec3 q = fract( p.xyx * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
float fn( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( fh( i ), fh( i + vec2( 1, 0 ) ), f.x ), mix( fh( i + vec2( 0, 1 ) ), fh( i + 1.0 ), f.x ), f.y ); }
`+v.fragmentShader.replace("#include <map_fragment>","float grain = fn( vP.xz * 1.7 ) * 0.5 + fn( vP.xz * 7.0 ) * 0.3 + fn( vP.xz * 41.0 ) * 0.2; diffuseColor.rgb *= 0.72 + 0.56 * grain;").replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor *= 0.8 + 0.45 * grain;`).replace("#include <opaque_fragment>",`if ( uOn > 0.5 ) {
  // the car's own image, sharper where it touches the floor than further up
  vec4 q = uMirror * vec4( vP, 1.0 ); vec2 u = q.xy / q.w * 0.5 + 0.5; float nv = clamp( dot( normalize( vViewPosition ), normal ), 0.0, 1.0 ), fr = 0.045 + 0.62 * pow( 1.0 - nv, 4.0 );
  vec4 c = vec4( 0.0 ); for ( int i = 0; i < 6; i ++ ) { float a = float( i ) * 2.4 + fh( gl_FragCoord.xy ) * 6.28; c += textureLod( tMirror, u + vec2( cos( a ), sin( a ) ) * ( 0.0015 + 0.0022 * grain ) * float( i ), 1.0 ); }
  outgoingLight += c.rgb / 6.0 * fr * ( 1.15 - 0.5 * grain );
}
float fade = 1.0 - smoothstep( 3.4, 8.8, length( vP.xz ) ); outgoingLight = mix( uBg, outgoingLight, fade );
#include <opaque_fragment>`)};let m=this.floor=new Ze(new bi(16,72),A);m.rotation.x=-Math.PI/2,m.receiveShadow=!0,h.add(m);let y=this.ring=new Ze(new xa(3.55,3.6,128),new Ft({color:new Be(15986919).multiplyScalar(.55),transparent:!0,opacity:.5,toneMapped:!1}));y.rotation.x=-Math.PI/2,y.position.y=.004,h.add(y);let M=new Fi(16774116,1.9);M.position.set(-3.4,6.4,3),M.castShadow=!0,M.shadow.mapSize.set(l?2048:1024,l?2048:1024),Object.assign(M.shadow.camera,{left:-4.2,right:4.2,top:4.2,bottom:-4.2,near:1,far:16}),M.shadow.bias=-4e-4,M.shadow.normalBias=.02,M.shadow.radius=7,h.add(M);let x=new Fi(u?16743016:14280959,u?2.4:1.7);x.position.set(6,2.8,-4.5),h.add(x);let S=new Fi(12572927,.35);S.position.set(6,2.4,5),h.add(S);let E=this.pipeline=new oh(c,{samples:a==="low"?0:4,ao:l?10:0,mist:!1,bloomDiv:o.bloom===!1?0:2,bloomLevels:5,rays:0,dofTaps:l?32:18});E.setLook(O0.showcase),E.grade.uClear.value=1,E.on.dof=a!=="low"&&o.dof!==!1,this.turntable=new $e,h.add(this.turntable),this.yaw=-.7,this.pitch=.16,this.vel=n,this.autoRotate=n,this.target=new N(0,.55,0),t&&this.bindDrag(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.last=performance.now();let _=v=>{this.raf=requestAnimationFrame(_),this.frame((v-this.last)/1e3),this.last=v};this.raf=requestAnimationFrame(_)}bindDrag(){let e=!1,t=0,n=0,i=this.canvas;i.addEventListener("pointerdown",r=>{e=!0,t=r.clientX,n=r.clientY,i.setPointerCapture(r.pointerId),this.vel=0}),i.addEventListener("pointermove",r=>{if(!e)return;let o=r.clientX-t,a=r.clientY-n;t=r.clientX,n=r.clientY,this.yaw-=o*.008,this.pitch=Math.max(.02,Math.min(.75,this.pitch+a*.004)),this.vel=-o*.4}),i.addEventListener("pointerup",()=>{e=!1}),i.addEventListener("wheel",r=>{r.preventDefault(),this.distance=Math.max(4.6,Math.min(11,this.distance*(1+Math.sign(r.deltaY)*.08)))},{passive:!1})}setCar(e,t,n,i){this.pending=[e,t,n,i],y0([e.id]).then(()=>{this.pending&&this.pending[0]===e&&E0(e.id)&&!(this.model?.car===e&&this.model.detailed)&&this.setCar(...this.pending)}),this.model&&(this.turntable.remove(this.model.root),this.model.dispose());let r=v0(e,t,n,{rearWing:i?i.rearWing:6,showroom:!0});r.root.position.z=-(r.bounds.zF+r.bounds.zR)/2,this.distance=Math.min(11,this.baseDistance*Math.max(1,(r.bounds.zF-r.bounds.zR)/4.7)),this.turntable.add(r.root),r.car=e,this.model=r,this.fake={susp:{pitch:0,roll:0,heave:0,bump:0},controls:{brake:0,throttle:0},brakeTemp:[300,300],drsOpen:!1,wheels:[0,1,2,3].map(o=>({steer:o<2?.22:0,rot:0,omega:0}))},r.update(this.fake,{})}resize(){let e=this.canvas.clientWidth||800,t=this.canvas.clientHeight||500;if(this.renderer.setPixelRatio(this.pr),this.renderer.setSize(e,t,!1),this.pipeline.setSize(e,t,this.pr),this.camera.aspect=e/t,this.camera.fov=e/t<1.1?42:30,this.camera.updateProjectionMatrix(),this.mirror.on){let n=this.mirror,i=Math.max(1,Math.round(e*this.pr/2)),r=Math.max(1,Math.round(t*this.pr/2));n.rt?n.rt.setSize(i,r):(n.rt=new Kt(i,r,{type:Rt,generateMipmaps:!0,minFilter:zt}),this.floorU.tMirror.value=n.rt.texture)}}drawMirror(){let e=this.mirror,t=this.camera,n=e.cam,i=this.renderer;n.fov=t.fov,n.aspect=t.aspect,n.near=t.near,n.far=t.far,n.updateProjectionMatrix(),n.position.set(t.position.x,-t.position.y,t.position.z),n.up.set(0,1,0),n.lookAt(this.target.x,-this.target.y,this.target.z),n.updateMatrixWorld(),e.m.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);let r=this.scene.background;this.floor.visible=this.ring.visible=!1,this.scene.background=null;let o=i.getClearAlpha(),a=i.getClearColor(LS);i.setClearColor(0,1),i.setRenderTarget(e.rt),i.clear(),i.render(this.scene,n),i.setRenderTarget(null),i.setClearColor(a,o),this.scene.background=r,this.floor.visible=this.ring.visible=!0}frame(e){e=Math.min(e,.05),this.vel!==this.autoRotate&&(this.vel+=(this.autoRotate-this.vel)*Math.min(1,e*1.5)),this.yaw+=this.vel*e;let t=this.camera,n=this.distance;t.position.set(Math.sin(this.yaw)*Math.cos(this.pitch)*n,this.target.y+Math.sin(this.pitch)*n,Math.cos(this.yaw)*Math.cos(this.pitch)*n),t.lookAt(this.target),t.updateMatrixWorld(),this.mirror.on&&this.model&&this.drawMirror();let i=this.pipeline.dof;i.focus=Math.max(2,n-1.5),i.aperture=.55,i.near=.6,i.radius=10,this.pipeline.render(this.scene,t,{dt:e})}},LS=new Be;Bd("garage");var Jt=Pn(),FS=Vt("#app");FS.innerHTML=`
  <div class="page-head">
    <h1>Garage</h1>
    <div class="row"><a class="btn" href="${_n("tuning")}">Tune this car</a><a class="btn primary" href="${_n("roam")}">Take it to the city</a></div>
  </div>
  <div class="garage">
    <div>
      <div class="stage"><canvas id="stage"></canvas><div class="stage-overlay"><div><div class="big" id="name"></div><div class="cls" id="cls"></div></div><div class="mute" style="font-size:14px">Drag to turn, scroll to zoom</div></div></div>
      <div class="car-list" id="cars" role="group" aria-label="Cars"></div>
      <section class="card"><div class="card-title"><h2>Performance</h2><span class="mute" id="tag"></span></div><div class="bars" id="bars"></div></section>
    </div>
    <div class="grid">
      <section class="card accent"><div class="card-title"><h2>Specification</h2></div><div id="spec"></div></section>
      <section class="card"><div class="card-title"><h2>Livery</h2></div>
        <h3>Body</h3><div class="colors" id="cBody"></div>
        <h3 style="margin-top:16px">Accent</h3><div class="colors" id="cAccent"></div>
        <div id="paintShop" hidden><h3 style="margin-top:16px">Finish</h3><div id="cFinish"></div>
          <h3 style="margin-top:16px">Factory paints</h3><div class="colors" id="cPresets"></div></div>
        <div class="field" style="margin-top:18px"><div class="field-label"><span>Race number</span></div><input type="number" id="num" min="1" max="99"></div>
        <button class="btn small ghost" id="resetLivery">Factory colours</button>
      </section>
    </div>
  </div>`;var Q0=window.__room=new ah(Vt("#stage"),{autoRotate:.25}),ad=new Map;function PS(s){if(ad.has(s.id))return ad.get(s.id);let e={...tl(s),...Jt.setups[s.id]||{}},t=new sl(s,e,{abs:!0,tc:!0}),n={project:(d,p,g,A)=>Object.assign(A,{i:0,t:0,s:p,lat:d,y:0,grade:0}),nx:[1],nz:[0],tx:[0],tz:[1],halfW:100,surfaceAt:()=>0,barrierAt:()=>1e9,vcurvAt:()=>0,surfaceHeight:()=>0};t.place(0,0,0);let i=0,r=null,o=null,a=0,l=1/240;t.controls.throttle=1;for(let d=0;d<14400;d++){t.autoGearbox(l),t.step(l,n),i+=l;let p=t.speed*3.6;r==null&&p>=100&&(r=i),o==null&&p>=200&&(o=i),a=Math.max(a,p)}t.controls.throttle=0,t.controls.brake=1;let c=rl(s,e);t.place(0,0,0),t.vz=200/3.6;for(let d of t.wheels)d.omega=t.vz/c.R;t.gear=Math.min(5,c.gears.length);let h=0;for(let d=0;d<2400&&t.speed>.5;d++){let p=t.z;t.step(l,n),h+=t.z-p}let u=.5*er*(200/3.6)**2,f={t100:r,t200:o,vmax:a,brake:h,df200:(c.clF+c.clR+c.floor*.85)*u/rn,drag200:c.cdA*u,pw:s.powerKw/(s.mass/1e3)};return ad.set(s.id,f),f}function Ha(s){return Jt.garage.colors[s.id]||(Jt.garage.colors[s.id]={body:s.color,accent:s.accent})}var ld=Vt("#cars");for(let s of Fn){let e=mi(`<button class="car-item"><i style="background:${Ha(s).body}"></i><div><b>${s.name}</b><span>${s.class}, ${s.powerKw} kW</span></div></button>`);e.dataset.id=s.id,e.addEventListener("click",()=>H0(s.id)),ld.append(e)}function H0(s){Jt.garage.carId=s,qi(Jt);let e=Fn.find(r=>r.id===s);al(".car-item",ld).forEach(r=>r.classList.toggle("on",r.dataset.id===s)),Vt("#cls").textContent=`${e.class} \xB7 ${e.layout} \xB7 ${e.drivetrain}`,Vt("#name").textContent=e.name,Vt("#tag").textContent=e.tagline,Q0.setCar(e,Ha(e),Jt.profile.number,nl());let t=PS(e),n=rl(e,nl());Vt("#spec").innerHTML=Ld([["Power",`${e.powerKw} kW \xB7 ${Math.round(e.powerKw*1.341)} hp`],["Peak torque",`${Math.max(...(e.engine.torque||[[0,e.engine.maxTorque]]).map(r=>r[1]))} Nm`],["Engine",e.engine.type==="ev"?"Dual electric motors":`${e.engine.cylinders}-cyl \xB7 ${e.engine.redline} rpm`],["Dry mass",`${e.mass} kg`],["Weight distribution",`${Math.round(e.frontWeight*100)} / ${Math.round((1-e.frontWeight)*100)}`],["Wheelbase",`${e.wheelbase.toFixed(2)} m`],["Gearbox",e.gears.length>1?`${e.gears.length}-speed sequential`:"Single-speed reduction"],["Drag area CdA",`${n.cdA.toFixed(2)} m\xB2`],["Downforce @200",`${Math.round(t.df200)} kg`],["Aero balance",`${Math.round(n.clF/(n.clF+n.clR)*100)}% front (wings)`]]);let i=(r,o,a,l)=>`<div class="bar-row"><span>${r}</span><div class="track"><i style="width:${Math.min(100,o/a*100)}%"></i></div><b>${l}</b></div>`;Vt("#bars").innerHTML=i("0\u2013100",1/t.t100,1/2.3,`${t.t100.toFixed(2)} s`)+i("0\u2013200",1/t.t200,1/6,`${t.t200.toFixed(2)} s`)+i("Top speed",t.vmax,360,`${Math.round(t.vmax)} km/h`)+i("Downforce",t.df200,1500,`${Math.round(t.df200)} kg`)+i("Braking",1/t.brake,1/75,`${Math.round(t.brake)} m`)+i("Power/wt",t.pw,560,`${Math.round(t.pw)} kW/t`),Eo(e),Vt("#num").value=Jt.profile.number}function Eo(s){let e=Ha(s);for(let[n,i]of[["body",Vt("#cBody")],["accent",Vt("#cAccent")]]){i.innerHTML="";for(let o of vd){let a=mi(`<button class="${e[n]===o?"on":""}" style="background:${o}" title="${o}" aria-label="${n==="body"?"Body":"Accent"} ${o}"></button>`);a.addEventListener("click",()=>{e[n]=o,n==="body"&&delete e.preset,qi(Jt),Eo(s),vo(s)}),i.append(a)}let r=mi(`<input type="color" value="${e[n]}" title="Custom colour">`);r.addEventListener("change",()=>{e[n]=r.value,n==="body"&&delete e.preset,qi(Jt),Eo(s),vo(s)}),i.append(r)}let t=Vt("#paintShop");t.hidden=s.id!==ho,!t.hidden&&(Vt("#cFinish").replaceChildren(Dd(Object.entries(un).map(([n,i])=>({value:n,label:i.name})),e.finish||"metallic",n=>{e.finish=n,delete e.preset,qi(Jt),Eo(s),vo(s)})),Vt("#cPresets").replaceChildren(...Object.entries(ao).map(([n,i])=>{let r=mi(`<button class="${e.preset===n?"on":""}" style="background:linear-gradient(135deg, ${i.pearlColor}, ${i.baseColor} 45%)" title="${ir(i.name)}" aria-label="${ir(i.name)}"></button>`);return r.addEventListener("click",()=>{e.body=i.baseColor,e.preset=n,delete e.finish,qi(Jt),Eo(s),vo(s),xh(i.name)}),r})))}function vo(s){Q0.setCar(s,Ha(s),Jt.profile.number,nl()),al(".car-item",ld).forEach(e=>{e.dataset.id===s.id&&(Vt("i",e).style.background=Ha(s).body)})}Vt("#num").addEventListener("change",s=>{let e=Math.max(1,Math.min(99,Math.round(+s.target.value||1)));Jt.profile.number=e,s.target.value=e,qi(Jt),vo(Fn.find(t=>t.id===Jt.garage.carId)),xh(`Race number #${e}`)});Vt("#resetLivery").addEventListener("click",()=>{let s=Fn.find(e=>e.id===Jt.garage.carId);Jt.garage.colors[s.id]={body:s.color,accent:s.accent},qi(Jt),Eo(s),vo(s)});H0(Jt.garage.carId);})();
