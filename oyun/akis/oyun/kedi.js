// Kedi: evde kendi yolunu bulup gezer, önüne çıkınca durup bakar. Bacak, kuyruk ve baş hareketi köşe gölgelendiricisinde; model iskeletsizdir.
import * as T from 'three'
const {sin,cos,max,min,abs,hypot,PI,atan2,floor}=Math, AD=5, X0=-235, Z0=-165, NX=122, NZ=66, K=.6, HIZ=10.5, ADIM=13
export function kediKur({model,parcalar,sahne,engel,nokta}){
  const U={uFaz:{value:0},uYur:{value:0},uZ:{value:0},uBas:{value:0},uEg:{value:0},uDon:{value:0},uAd:{value:ADIM/K}}
  model.traverse(o=>{ if(!o.isMesh) return; o.castShadow=false; o.receiveShadow=true; const m=o.material=o.material.clone(); m.roughness=.86; m.onBeforeCompile=s=>{ Object.assign(s.uniforms,U); s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
   uniform float uFaz,uYur,uZ,uBas,uEg,uDon,uAd;
   vec2 don(vec2 p,float a){ float c=cos(a),s=sin(a); return vec2(p.x*c-p.y*s,p.x*s+p.y*c); }
   float tum(float x,float m,float w){ x=(x-m)/w; return exp(-x*x); }
   // Adım: döngünün yüzde 64'ü yerde (pati gövdeyle aynı hızda geri gider, kaymaz), kalanı havada öne taşınır
   vec3 adimi(float f){ f=fract(f); if(f<.64) return vec3(.32-f,0.,-smoothstep(.5,.64,f)); float t=(f-.64)/.36, e=t*t*t*(t*(t*6.-15.)+10.); return vec3(mix(-.32,.32,e),sin(3.14159*pow(t,.8)),mix(-1.,.35,smoothstep(.0,.8,t))*(1.-smoothstep(.85,1.,t))); }
   void kediBuk(inout vec3 p,inout vec3 n){ bool on=p.z>-2.; float sol=p.x>0.?0.:.5, z0=p.z, y0=p.y, h=on?15.:15.5, zk=on?9.5:-12.5;
    vec3 a=adimi(uFaz+sol+(on?-.25:0.))*uYur; float dz=a.x*uAd, s=clamp((h-p.y)/h,0.,1.), yan=1.-smoothstep(4.,8.,abs(p.z-zk))*smoothstep(7.,11.,p.y);
    if(s>0.){ float g=mix(s,s*s*(3.-2.*s),.6)*yan, b=a.y*yan; float py=smoothstep(4.2,2.2,p.y), an=a.z*(on?.75:.6)*py;
     vec2 q=don(vec2(p.y-3.2,p.z-zk),-an); p.y=mix(p.y,q.x+3.2,py); p.z=mix(p.z,q.y+zk,py); if(a.y<=0.) p.y=max(p.y,min(y0,.0));
     p.z+=dz*g+b*(on?2.3*tum(s,.58,.2)-1.*tum(s,.95,.2):2.4*tum(s,.36,.2)-1.7*tum(s,.72,.17)); p.y+=b*(on?3.2:2.7)*smoothstep(.12,.8,s); n.yz=don(n.yz,-atan(dz,h)*s*yan); }
    float u=smoothstep(7.,14.,y0), f2=uFaz*12.56637, omuz=smoothstep(2.,9.,z0)*(1.-smoothstep(12.,15.,z0)), kalca=smoothstep(-3.,-10.,z0);
    p.y+=u*(sin(uZ*1.9)*.11*(1.-uYur)+uYur*(omuz*.34*cos(f2-2.2)+kalca*.36*cos(f2-.6)));
    p.y+=u*uYur*(omuz*smoothstep(17.,22.,y0)*.9+kalca*.4)*sign(p.x)*smoothstep(.3,2.5,abs(p.x))*cos(6.28318*(uFaz+(on?-.25:0.)-.30));
    float x1=sin(6.28318*uFaz+1.1), bel=1.-smoothstep(0.,12.,abs(z0+1.)); p.x+=u*uYur*(x1*.55*kalca-x1*.35*omuz+bel*cos(6.28318*uFaz+1.1)*.3);
    { float c=clamp(z0/13.,-1.6,1.6); p.x+=uDon*c*abs(c)*3.4*smoothstep(3.,12.,y0); }
    float k=smoothstep(-11.,-15.,z0)*smoothstep(13.,17.,y0); if(k>0.){ float e=max(0.,y0-14.); p.x+=k*e*(sin(uZ*1.15-e*.15)*(.10+.12*(1.-uYur))+sin(6.28318*uFaz-e*.2)*.07*uYur-uDon*.22); p.z+=k*e*(sin(uZ*.8-e*.12)*.06-.05*uYur); }
    float b=smoothstep(8.5,12.5,z0)*smoothstep(15.5,20.,y0); if(b>0.){ vec2 q=don(vec2(p.y-18.,p.z-9.5),uEg*b); p.y=q.x+18.; p.z=q.y+9.5; q=don(p.zx-vec2(9.5,0.),uBas*b); p.z=q.x+9.5; p.x=q.y; n.zx=don(n.zx,uBas*b); p.y-=b*omuz*.25*cos(f2-2.2)*uYur; p.z+=b*sin(f2-1.)*.22*uYur; } }`)
   .replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvec3 kp=position; kediBuk(kp,objectNormal);').replace('#include <begin_vertex>','vec3 transformed=kp;') }; m.customProgramCacheKey=()=>'kedi2' })
  const g=new T.Group(); g.position.copy(model.position); model.removeFromParent(); model.position.set(0,0,0); model.rotation.set(0,0,0); model.scale.setScalar(K); g.add(model); sahne.add(g)
  { const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'), r=x.createRadialGradient(64,64,4,64,64,64); r.addColorStop(0,'rgba(30,12,4,.62)'); r.addColorStop(.55,'rgba(30,12,4,.34)'); r.addColorStop(1,'rgba(30,12,4,0)'); x.fillStyle=r; x.fillRect(0,0,128,128); const m=new T.Mesh(new T.PlaneGeometry(15,30),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})); m.rotation.x=-PI/2; m.position.y=.07; g.add(m) }
  // yürünebilir zemin: 5 birimlik kareler, bir kez ölçülür
  const bos=new Uint8Array(NX*NZ); let k=0; for(let j=0;j<NZ;j++) for(let i=0;i<NX;i++) bos[k++]=engel(X0+i*AD,Z0+j*AD)?0:1
  const kare=(x,z)=>max(0,min(NX-1,Math.round((x-X0)/AD)))+NX*max(0,min(NZ-1,Math.round((z-Z0)/AD))), yer=n=>[X0+n%NX*AD,Z0+floor(n/NX)*AD]
  const yakinBos=n=>{ if(bos[n]) return n; let e=-1,m=1e9; const [x,z]=yer(n); for(let i=0;i<bos.length;i++) if(bos[i]){ const [a,b]=yer(i),d=hypot(a-x,b-z); if(d<m){ m=d; e=i } } return e }
  const acik=(a,b)=>{ const l=hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(l/2.5); for(let i=0;i<=n;i++) if(!bos[kare(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n)]) return false; return true }
  function rota(){ const a=yakinBos(kare(g.position.x,g.position.z)), once=new Int32Array(NX*NZ).fill(-1), sira=[a]; once[a]=a; for(let q=0;q<sira.length;q++){ const n=sira[q],i=n%NX,j=floor(n/NX); for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){ const X=i+u,Y=j+v,m=Y*NX+X; if(X<0||Y<0||X>=NX||Y>=NZ||!bos[m]||once[m]>=0) continue; once[m]=n; sira.push(m) } }
    if(sira.length<8) return []; let h=sira[floor(sira.length*(.35+.65*Math.random()))]; const y=[]; while(h!==a){ y.push(yer(h)); h=once[h] } y.push(yer(a)); y.reverse(); const o=[]; let i=0; while(i<y.length-1){ let j=y.length-1; while(j>i+1&&!acik(y[i],y[j])) j--; o.push(y[j]); i=j } return o }
  const taban=parcalar.map(p=>({p,x:p.x-g.position.x,z:p.z-g.position.z})), S={yol:[],dur:3,v:0,yaw:0,dx:0,dz:0,bas:0,g,sira:0}
  function parcaKoy(){ const s=sin(S.yaw),c=cos(S.yaw); for(const {p,x,z} of taban){ p.x=g.position.x+x*c+z*s; p.z=g.position.z-x*s+z*c; p.s=s; p.c=c } }
  let w=0, koku=0, merak=0; const yum=(a,b,q)=>{ q=max(0,min(1,(q-a)/(b-a))); return q*q*(3-2*q) }
  S.adim=(dt,D)=>{ const x=g.position.x,z=g.position.z, ux=D.x-x,uz=D.z-z,u=hypot(ux,uz), on=ux*sin(S.yaw)+uz*cos(S.yaw), yanda=abs(ux*cos(S.yaw)-uz*sin(S.yaw)); let hedef=0, wh=0
    if(S.dur>0){ S.dur-=dt; koku+=dt } else if(!S.yol.length){ S.yol=rota(); S.sira++; S.bx=x; S.bz=z; S.tempo=.72+Math.random()*.4; if(!S.yol.length) S.dur=4 }
    if(S.dur<=0&&S.yol.length){ // yolun üstünde biraz ilerideki noktaya bakar: köşeyi yay çizerek döner
      const [a,b]=S.yol[0], lx=a-S.bx,lz=b-S.bz,L=hypot(lx,lz)||1, t=max(0,min(1,((x-S.bx)*lx+(z-S.bz)*lz)/(L*L))), ka=(1-t)*L, son=S.yol.length===1, il=min(13,ka+(son?0:13)); let hx,hz; if(ka>13||son){ const k=min(1,t+13/L); hx=S.bx+lx*k; hz=S.bz+lz*k } else { const [c,d]=S.yol[1], M=hypot(c-a,d-b)||1, k=min(1,(13-ka)/M); hx=a+(c-a)*k; hz=b+(d-b)*k }
      if(ka<(son?2.5:3)){ S.yol.shift(); S.bx=a; S.bz=b; if(!S.yol.length){ S.dur=3+Math.random()*6; koku=0 } }
      let f=atan2(hx-x,hz-z)-S.yaw; f=atan2(sin(f),cos(f)); wh=max(-1.25,min(1.25,f*1.9)); let kal=ka; for(let i=1;i<S.yol.length;i++) kal+=hypot(S.yol[i][0]-S.yol[i-1][0],S.yol[i][1]-S.yol[i-1][1])
      hedef=HIZ*S.tempo*max(.12,1-abs(f)/1.5)*min(1,.25+kal/14) }
    if(D.y<14&&on>0&&on<23&&yanda<8){ hedef=0; wh=0; merak=1.2 } else merak=max(0,merak-dt) // önündeyken bekler, sonra biraz daha bakar
    if(merak>0&&hedef) hedef*=.35
    w+=(wh-w)*(1-Math.exp(-3.2*dt)); if(!hedef&&!S.v) w*=Math.exp(-6*dt); S.yaw+=w*dt; S.v+=max(-9*dt,min(5.5*dt,hedef-S.v)); if(S.v<.03) S.v=0; S.dx=sin(S.yaw)*S.v*dt; S.dz=cos(S.yaw)*S.v*dt; g.position.x+=S.dx; g.position.z+=S.dz; g.rotation.y=S.yaw; parcaKoy(); nokta.x=g.position.x; nokta.z=g.position.z; nokta.m.position.x=nokta.x; nokta.m.position.z=nokta.z
    U.uFaz.value=(U.uFaz.value+(S.v+abs(w)*3)*dt/ADIM)%1000; U.uYur.value+=(yum(0,2.6,S.v+abs(w)*3)-U.uYur.value)*(1-Math.exp(-6*dt)); U.uZ.value+=dt; U.uDon.value+=(w/1.25*min(1,S.v/5)-U.uDon.value)*(1-Math.exp(-4*dt))
    let b=w*.55, e=.05*sin(U.uZ.value*.7); if(u<55&&!(S.v>4&&u>28)){ const q=atan2(ux,uz)-S.yaw, r=atan2(sin(q),cos(q)); if(abs(r)<1.9){ b=max(-1,min(1,r)); e=max(-.3,min(.35,(12-D.y)/max(12,u)*.6)) } } else if(!S.v){ const q=koku%6.5; b=q<2.6?sin(U.uZ.value*.6)*.55:0; e=q>2.8&&q<5?.55*yum(2.8,3.5,q)*(1-yum(4.4,5,q))+.04*sin(q*22):e } // boştayken etrafa bakar, yeri koklar
    S.bas+=(b-S.bas)*(1-Math.exp(-3.4*dt)); U.uBas.value=S.bas; U.uEg.value+=(-e-U.uEg.value)*(1-Math.exp(-4*dt)) }
  S.bos=bos; return S }
