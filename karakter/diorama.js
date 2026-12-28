// Üç figürü tek sahnede toplayan dev maket. Modeller raftakilerle ortak, ikinci kez inmez.
// karakterler.js kaydı: diorama:[{kim:'kimlik', x, z, y (boşsa zemine oturur), don (derece), olcek}], palet elle verilir.
// Blok maket gibi kesilmiştir: solda deniz ve dibi, sağda kaya. Dalga, bulut ve şimşek ekran kartında hesaplanır.
import * as THREE from 'three'
import { figur } from './ortak.js'
export const EN=5, BOY=2.1, DERIN=1.5
const SU=.46, DIP=.13, TUR=5200 // deniz yüzeyi, bloğun altı, büyük dalganın süresi (ms)
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), yum=(a,b,x)=>{ x=clamp((x-a)/(b-a)); return x*x*(3-2*x) }
const rnd=t=>{ const x=Math.sin(t*127.1)*43758.5453; return x-Math.floor(x) }
const gur=(x,y)=>{ const a=Math.floor(x), b=Math.floor(y), u=yum(0,1,x-a), v=yum(0,1,y-b), h=(i,j)=>rnd(i*1.37+j*7.91+3.1); return (h(a,b)*(1-u)+h(a+1,b)*u)*(1-v)+(h(a,b+1)*(1-u)+h(a+1,b+1)*u)*v }
const kat=(x,y,n=5)=>{ let t=0,g=.5; for(let i=0;i<n;i++){ t+=g*gur(x,y); x=x*2.03+17; y=y*2.03+9; g*=.5 } return t }
const sivri=(x,y,n=5)=>{ let t=0,g=.5; for(let i=0;i<n;i++){ t+=g*(1-Math.abs(gur(x,y)*2-1)); x=x*2.1+11; y=y*2.1+5; g*=.5 } return t }
const kiyi=z=>.3+.2*Math.sin(z*3.1+.6)+.24*(gur(z*5+9,2)-.5)

export function dioramaModel(k,modeller){
  const parca=k.diorama.map(p=>({...p,m:modeller.find(m=>m?.kimlik===p.kim)}))
  if(parca.some(p=>!p.m)) throw new Error('dioramanın figürü eksik')
  const say=parca.reduce((t,p)=>t+p.m.asil[0],0)
  return {...k,parca,boy:BOY,en:EN,derin:DERIN,asil:[say,parca[0].m.asil[1]]}
}
function yukseklik(x,z,parca){
  const d=x-kiyi(z), kara=yum(-.05,.45,d)
  let y=SU-.31*yum(-.02,.75,-d)+.05*(kat(x*3,z*3)-.5)
  y+=kara*(.1+.2*sivri(x*1.7+3,z*1.7,6)-.06)+.62*kara*yum(.05,-.62,z)*yum(.5,1.5,d)*sivri(x*1.5+1,z*1.5+4,6)
  for(const p of parca) if(p.y===undefined){ // figürün altı düz ve sağlam: denizde resif, karada sahanlık
    const r=Math.hypot(x-p.x,(z-p.z)*1.1)+.22*(kat(x*4+7,z*4)-.5), h=(p.x<0?SU+.075:SU+.17)+.03*(sivri(x*5,z*5)-.5)
    y+=(h-y)*yum(p.x<0?.72:.86,.46,r)
  }
  return Math.max(DIP+.04,y)
}
const GUR=`
float hs(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float ns(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fb(vec3 p){ float t=0.,g=.5; for(int i=0;i<5;i++){ t+=g*ns(p); p=p*2.03+vec3(7.1,3.3,5.7); g*=.5; } return t; }
vec3 rk(float r,float g,float b){ return pow(vec3(r,g,b)/255.,vec3(2.2)); }
`
const BITIR='\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n'

// ---- Kaya ve deniz dibi
function* kaya(u,parca,g){
  const NX=300, NZ=92, yer=[], renk=[], yan=[], uc=[], c=new THREE.Color(), k=new THREE.Color(), T=new Float32Array((NX+1)*(NZ+1))
  for(let j=0;j<=NZ;j++,yield) for(let i=0;i<=NX;i++) T[j*(NX+1)+i]=yukseklik((i/NX-.5)*EN,(j/NZ-.5)*DERIN,parca)
  const h=(i,j)=>T[clamp(j,0,NZ)*(NX+1)+clamp(i,0,NX)]
  for(let j=0;j<=NZ;j++,yield) for(let i=0;i<=NX;i++){
    const x=(i/NX-.5)*EN, z=(j/NZ-.5)*DERIN, y=h(i,j), egim=Math.hypot((h(i+1,j)-h(i-1,j))*NX/EN/2,(h(i,j+1)-h(i,j-1))*NZ/DERIN/2), l=kat(x*6+3,z*6)
    c.set('#4d4650').lerp(k.set('#8f8078'),clamp(l*1.5-.3)) // çıplak kaya
    c.lerp(k.set('#59683a'),yum(.75,.25,egim)*yum(.05,.16,y-SU)*yum(.42,.58,kat(x*3+20,z*3))*.85) // düzlükte yosun
    c.lerp(k.set('#c2a279'),yum(.07,.0,Math.abs(y-SU-.02))*yum(.9,.3,egim)*(x<-.3?0:.8)) // kıyı kumu
    if(y<SU) c.lerp(k.set('#1f5a62'),yum(0,.25,SU-y)*.8)
    c.multiplyScalar(yum(.0,.05,y-SU-.035)*.42+.58) // ıslak bant
    let ao=1; for(const p of parca) if(p.y===undefined) ao*=1-.62*yum(.62,.2,Math.hypot(x-p.x,(z-p.z)*1.15)) // figürün gölgesi
    const cukur=(h(i+3,j)+h(i-3,j)+h(i,j+3)+h(i,j-3))/4-y; ao*=clamp(1-cukur*9,.45,1.25)
    c.multiplyScalar(ao); yer.push(x,y,z); renk.push(c.r,c.g,c.b); yan.push(0)
  }
  for(let j=0;j<NZ;j++) for(let i=0;i<NX;i++){ const a=j*(NX+1)+i, b=a+NX+1; uc.push(a,b,a+1,b,b+1,a+1) }
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(yer,3)); geo.setIndex(uc); geo.computeVertexNormals()
  const yon=[...geo.attributes.normal.array]
  // Kesit duvarları
  const duvar=(n,f,nx,nz)=>{ const o=yer.length/3; for(let i=0;i<=n;i++){ const [a,b]=f(i), x=(a/NX-.5)*EN, z=(b/NZ-.5)*DERIN; for(const y of [h(a,b),DIP]){ yer.push(x,y,z); renk.push(.5,.5,.5); yan.push(1); yon.push(nx,0,nz) } } for(let i=0;i<n;i++){ const a=o+i*2; uc.push(a,a+1,a+2,a+2,a+1,a+3) } }
  duvar(NX,i=>[i,NZ],0,1); duvar(NX,i=>[i,0],0,-1); duvar(NZ,i=>[0,i],-1,0); duvar(NZ,i=>[NX,i],1,0)
  geo.setAttribute('position',new THREE.Float32BufferAttribute(yer,3)); geo.setAttribute('normal',new THREE.Float32BufferAttribute(yon,3)); geo.setAttribute('color',new THREE.Float32BufferAttribute(renk,3)); geo.setAttribute('aYan',new THREE.Float32BufferAttribute(yan,1)); geo.setIndex(uc)
  const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.86,side:THREE.DoubleSide})
  m.onBeforeCompile=sh=>{
    for(const a of ['uKil','uSil','uZaman']) sh.uniforms[a]=u[{uKil:'kil',uSil:'sil',uZaman:'zaman'}[a]]
    sh.vertexShader='attribute float aYan; varying float vYan; varying vec3 vP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvYan=aYan; vP=position;')
    sh.fragmentShader='uniform float uKil,uSil,uZaman; uniform mat3 normalMatrix; varying float vYan; varying vec3 vP;\n'+GUR+sh.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        float dt=fb(vP*13.); diffuseColor.rgb*=.55+dt*.95;
        if(vYan>.5){ float s=vP.y*30.+fb(vec3(vP.x*1.6,vP.y*3.,vP.z*1.6))*6.; float b=ns(vec3(floor(s)*3.7,1.,2.));
          diffuseColor.rgb=mix(rk(58.,43.,56.),rk(150.,112.,88.),b)*(.55+.6*dt)*(.6+.4*smoothstep(0.,.25,fract(s)))*smoothstep(.02,.3,vP.y); }
        float catlak=(1.-smoothstep(.0,.02,abs(fb(vec3(vP.xz*2.6,4.))-.5)))*smoothstep(.75,1.1,vP.x)*(1.-smoothstep(.62,.8,vP.y));
        catlak*=1.-step(.5,vYan); if(uKil>=0.){ diffuseColor.rgb=vec3(.60,.43,.86); catlak=0.; }`)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>\nroughnessFactor=vYan>.5?1.:mix(.42,roughnessFactor,smoothstep(.0,.09,vP.y-${(SU+.02).toFixed(2)}));`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        { vec3 q=vP*17.; float n0=fb(q),e=.25; vec3 gr=vec3(fb(q+vec3(e,0,0))-n0,fb(q+vec3(0,e,0))-n0,fb(q+vec3(0,0,e))-n0)/e; normal=normalize(normal-normalMatrix*gr*(vYan>.5?.35:.9)*(uKil>=0.?.4:1.)); }`)
      .replace('#include <opaque_fragment>',`outgoingLight+=vec3(1.,.3,.04)*catlak*(1.1+.35*sin(uZaman*2.+vP.x*9.));
        outgoingLight=mix(outgoingLight,vec3(.012,0.,.014),uSil);\n#include <opaque_fragment>`)
  }
  m.customProgramCacheKey=()=>'diorama-kaya'; g.add(new THREE.Mesh(geo,m))
  // Kopmuş taşlar ve eski sütunlar: ölçeği anlatır
  const tas=(geo,x,y,z,b,renk,rx=0,rz=0)=>{ const p=geo.attributes.position; for(let i=0;i<p.count;i++){ const n=1+.32*(kat(p.getX(i)*2+x*9,p.getY(i)*2+p.getZ(i)*2+z*5)-.5); p.setXYZ(i,p.getX(i)*n,p.getY(i)*n,p.getZ(i)*n) } geo.computeVertexNormals()
    const r=new Float32Array(p.count*3), q=new THREE.Color(renk); for(let i=0;i<p.count;i++) q.toArray(r,i*3)
    geo.setAttribute('color',new THREE.BufferAttribute(r,3)); geo.setAttribute('aYan',new THREE.BufferAttribute(new Float32Array(p.count),1)); geo.scale(b,b,b); geo.rotateX(rx); geo.rotateZ(rz); geo.translate(x,y,z); g.add(new THREE.Mesh(geo,m)) }
  for(let i=0;i<13;i++){ const x=-.15+rnd(i+3)*2.5, z=(rnd(i+40)-.5)*1.3; if(Math.hypot(x-1.4,z)<.66) continue; tas(new THREE.IcosahedronGeometry(1,3),x,yukseklik(x,z,parca)+.01,z,.035+.06*rnd(i+70),'#6d625f') }
  for(const [x,z,b,r] of [[.62,-.5,.5,.04],[.92,-.58,.34,-.05],[2.27,.42,.26,.09]]) tas(new THREE.CylinderGeometry(.075,.085,b,18,14).translate(0,b/2,0),x,yukseklik(x,z,parca)-.03,z,1,'#b9ab9a',0,r)
  return T
}

// ---- Deniz: yüzey ve maketin kesik kenarı
const DALGA=`
uniform float uZaman; uniform float uTur;
float dalga(vec2 p){ float t=uZaman;
  float a=.030*sin(4.6*p.x+1.8*p.y-1.7*t)+.019*sin(8.3*p.x-5.*p.y-2.3*t)+.011*sin(15.*p.x+9.*p.y-3.4*t)+.008*sin(21.*p.y-7.*p.x+2.9*t);
  float x0=mix(-2.9,.38,uTur)+.1*sin(p.y*3.4+1.), d=p.x-x0, en=d>0.?70.:13.; // önü dik, arkası yatık
  return a+.2*smoothstep(0.,.45,uTur)*(1.-smoothstep(.9,1.,uTur))*exp(-d*d*en); }
`
function deniz(u,parca){
  const NX=150, NZ=60, X1=.95, tasma=.006, yer=[], az=[], tur=[], uc=[]
  const x=i=>-EN/2-tasma+(X1+EN/2)*i/NX, z=j=>(j/NZ-.5)*(DERIN+tasma*2), ekle=(a,b,t)=>{ yer.push(a,SU,b); az.push(yukseklik(clamp(a,-EN/2,EN/2),clamp(b,-DERIN/2,DERIN/2),parca)); tur.push(t) }
  for(let j=0;j<=NZ;j++) for(let i=0;i<=NX;i++) ekle(x(i),z(j),0)
  for(let j=0;j<NZ;j++) for(let i=0;i<NX;i++){ const a=j*(NX+1)+i, b=a+NX+1; uc.push(a,b,a+1,b,b+1,a+1) }
  const duvar=(n,f)=>{ const o=yer.length/3; for(let i=0;i<=n;i++){ const p=f(i); ekle(...p,1); ekle(...p,2) } for(let i=0;i<n;i++){ const a=o+i*2; uc.push(a,a+1,a+2,a+2,a+1,a+3) } }
  duvar(NX,i=>[x(i),z(NZ)]); duvar(NX,i=>[x(i),z(0)]); duvar(NZ,j=>[x(0),z(j)])
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(yer,3)); geo.setAttribute('aZ',new THREE.Float32BufferAttribute(az,1)); geo.setAttribute('aTur',new THREE.Float32BufferAttribute(tur,1)); geo.setIndex(uc)
  const m=new THREE.ShaderMaterial({transparent:true,side:THREE.DoubleSide,uniforms:{uZaman:u.zaman,uTur:u.tur,uSim:u.sim,uKil:u.kil,uSil:u.sil},
    vertexShader:DALGA+`attribute float aZ,aTur; varying vec3 vP,vD; varying float vZ,vT;
      void main(){ vec3 p=position; float h=p.y+dalga(p.xz); p.y=aTur>1.5?aZ:aTur>.5?max(h,aZ):h; vP=p; vZ=aZ; vT=aTur>.5?1.:0.;
        vec4 w=modelMatrix*vec4(p,1.); vD=w.xyz-cameraPosition; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader:GUR+DALGA+`uniform float uSim,uKil,uSil; uniform mat4 modelMatrix; varying vec3 vP,vD; varying float vZ,vT;
      vec3 gokr(vec3 r){ float y=clamp(r.y,0.,1.); return mix(rk(214.,132.,150.),rk(58.,60.,140.),smoothstep(0.,.45,y))+rk(150.,170.,255.)*uSim*.9; }
      void main(){ vec2 p=vP.xz; float e=.012,h=dalga(p); vec3 c; float al;
        float derin=vP.y-vZ;
        if(vT>.5){ // kesik kenar: ışık yüzeyden dibe söner
          float y=${SU.toFixed(2)}+h-vP.y; float isin=fb(vec3(vP.x*7.+vP.z*7.+y*3.,y*2.,uZaman*.25));
          c=mix(rk(62.,190.,196.),rk(8.,44.,88.),smoothstep(0.,.3,y)); c*=.72+.65*isin; c+=rk(210.,250.,255.)*(1.-smoothstep(0.,.013,y))*.7;
          c+=rk(190.,240.,255.)*step(.8,ns(vec3(vP.x*70.,vP.y*70.-uZaman*2.,vP.z*70.)))*(1.-smoothstep(.0,.1,y))*.35; al=.9; if(y<-.002) discard;
        } else {
          vec3 q=vec3(p*9.-vec2(uZaman*.5,0.),uZaman*.35); float f0=fb(q);
          vec3 N=normalize(vec3(-(dalga(p+vec2(e,0.))-h)/e-(fb(q+vec3(.2,0,0))-f0)*1.5,1.,-(dalga(p+vec2(0.,e))-h)/e-(fb(q+vec3(0,.2,0))-f0)*1.5));
          N=normalize(mat3(modelMatrix)*N); vec3 V=normalize(-vD), R=reflect(-V,N); float fr=.04+.96*pow(1.-max(dot(N,V),0.),4.);
          c=mix(rk(9.,62.,100.),rk(38.,160.,164.),smoothstep(-.02,.19,h)+.5*(1.-smoothstep(0.,.16,derin)));
          c=mix(c,gokr(R),clamp(fr,0.,.8)); c+=vec3(1.,.93,.85)*pow(max(dot(R,normalize(vec3(.3,.62,.72))),0.),90.)*1.3;
          float dan=fb(vec3(p*15.-vec2(uZaman*.35,0.),uZaman*.2)), kop=(1.-smoothstep(.0,.075,derin))*1.1+smoothstep(.1,.2,h)*1.05+smoothstep(.55,.75,fb(vec3(p*2.4-vec2(uZaman*.22,0.),3.)))*.38;
          c=mix(c,rk(238.,248.,252.),smoothstep(.62,.95,kop+dan*.75-.12)); al=mix(.86,1.,smoothstep(.5,.9,kop));
        }
        if(uKil>=0.){ c=vec3(.5,.36,.74)*(.7+3.*h); al=1.; }
        gl_FragColor=vec4(mix(c,vec3(.012,0.,.014),uSil),mix(al,1.,uSil)); ${BITIR} }`})
  const ag=new THREE.Mesh(geo,m); ag.userData.sira=.5; return ag
}

// ---- Gök: fırtına bulutu, arkasında galaksi ışığı. Aynı boya hem raftaki arka panoda hem açık sahnede.
function gokBoya(u,kesik){
  return new THREE.ShaderMaterial({transparent:kesik,depthWrite:!kesik,uniforms:{uZaman:u.zaman,uSim:u.sim,uSimX:u.simX,uOran:kesik?u.oran:{value:2.9}},
    vertexShader:'varying vec2 vU; void main(){ vU=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader:GUR+`uniform float uZaman,uSim,uSimX,uOran; varying vec2 vU;
      void main(){ vec2 p=vec2(vU.x*uOran,vU.y); float t=uZaman*.035;
        vec3 q=vec3(p.x*1.15-t,p.y*1.7,t*.8); float w=fb(q+4.), b=fb(q+vec3(w*1.7,w*1.1,0.)), b2=fb(q+vec3(w*1.7-.1,w*1.1+.16,0.));
        float yog=smoothstep(.36,.66,b), isik=clamp((b-b2)*5.+.45,0.,1.3), m=exp(-dot(p-vec2(0.,.25),p-vec2(0.,.25))*1.9);
        vec3 c=mix(rk(196.,96.,104.),rk(20.,16.,62.),smoothstep(-.95,.25,p.y));
        c+=rk(150.,70.,220.)*m*.9; float y=ns(vec3(p*85.,1.)); c+=vec3(1.)*smoothstep(.93,1.,y)*smoothstep(-.1,.5,p.y);
        vec3 bl=mix(rk(30.,22.,58.),rk(128.,104.,164.),isik); bl+=rk(255.,150.,110.)*isik*smoothstep(.1,-.9,p.y)*.55+rk(235.,140.,255.)*m*isik*.75;
        c=mix(c,bl,yog*.93); float sx=(p.x-uSimX*uOran); c+=rk(196.,206.,255.)*uSim*(exp(-sx*sx*3.)*(.35+1.3*yog*isik)+.14);
        float a=1.; ${kesik?'float r=length(vU),o=atan(vU.y,vU.x),s=.985+.008*sin(o*3.+1.)+.006*sin(o*8.); a=1.-smoothstep(s-.008,s,r);':''}
        gl_FragColor=vec4(c,a); ${BITIR} }`})
}
// Şimşek: kalınlığı uca doğru azalan kırık çizgi ve dalları
function cakma(k,geoler){
  const yer=[], hale=[], serit=(a,b,g,h,l)=>{ const dx=b[0]-a[0], dy=b[1]-a[1], n=Math.hypot(dx,dy)||1, u=-dy/n, v=dx/n; l.push(a[0]+u*g,a[1]+v*g,0,a[0]-u*g,a[1]-v*g,0,b[0]+u*h,b[1]+v*h,0, b[0]+u*h,b[1]+v*h,0,a[0]-u*g,a[1]-v*g,0,b[0]-u*h,b[1]-v*h,0) }
  const dal=(x,y,yon,boy,kal,s)=>{ const n=Math.max(4,Math.round(boy/.075)); let a=[x,y]; for(let i=0;i<n;i++){ const kl=i=>kal*(1-i/n*.75)*(kal>.012?Math.min(1,i/3):1), g=kl(i), h=kl(i+1), b=[a[0]+yon*boy/n+(rnd(s+i)-.5)*.13,a[1]-boy/n*(.7+.6*rnd(s+i+50))]; serit(a,b,g,h,yer); serit(a,b,g*4.5,h*4.5,hale); if(kal>.007&&rnd(s+i+90)>.72) dal(b[0],b[1],(rnd(s+i+7)>.5?1:-1)*(.6+.5*rnd(s+i+8)),boy*.36,kal*.5,s*3+i*11); a=b } }
  dal(k.x,k.y,k.yon,k.boy,.013,k.s)
  return [yer,hale].map(l=>{ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(l,3)); return g })
}
export function* dioramaFigur(m){
  const v=x=>({value:x}), u={burul:v(0),kil:v(-1),sil:v(0),zaman:v(3),tur:v(.62),sim:v(0),simX:v(.5),oran:v(1.4)}, grup=new THREE.Group(), hedef=[]
  yield* kaya(u,m.parca,grup); yield; grup.add(deniz(u,m.parca)); yield
  // Maket kaidesi: koyu cila, ince pirinç şerit
  const kaide=(w,h,d,y,renk,puruz,metal)=>{ const x=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:renk,roughness:puruz,metalness:metal})); x.position.y=y; grup.add(x) }
  kaide(EN+.14,.1,DERIN+.14,.05,'#1b0a20',.35,0); kaide(EN+.05,.03,DERIN+.05,.115,'#d9a441',.3,.25)
  for(const p of m.parca){
    p.y??=yukseklik(p.x,p.z,m.parca)-.012
    const f=figur(p.m,{u,kalin:0}); f.scale.setScalar(p.olcek); f.position.set(p.x,p.y,p.z); f.rotation.y=(p.don||0)*Math.PI/180; f.userData.p=p; grup.add(f); hedef.push(f)
  }
  const gok=new THREE.Mesh(new THREE.PlaneGeometry(3.05,3.05),gokBoya(u,true)), pano=gokBoya(u,false)
  // Üç ayrı şimşek, sırayla çakar
  const YERLER=[{x:.98,y:1.02,yon:-.25,boy:1.75,s:5},{x:-1.02,y:1.0,yon:.3,boy:1.75,s:23},{x:.5,y:1.28,yon:.75,boy:1.9,s:41}]
  const simsek=YERLER.map(k=>{ const [a,b]=cakma(k), g=new THREE.Group(), mat=(r,o)=>new THREE.MeshBasicMaterial({color:r,transparent:true,opacity:o,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}); for(const [ge,r,o] of [[b,'#8f7dff',.3],[a,'#f6f2ff',1]]){ const x=new THREE.Mesh(ge,mat(r,o)); x.renderOrder=6.5; x.userData.o=o; g.add(x) } g.position.z=.01; g.visible=false; gok.add(g); return g })
  // Yıldız tozu tanrının çevresinde, köpük damlası kıyıda
  const N=200, K=150, yer=new Float32Array((N+K)*3), renk=new Float32Array((N+K)*3), c=new THREE.Color(), RN=['#fff2ff','#ff9fd6','#ffe9a8','#8fe9ff','#bd9dff']
  for(let i=0;i<N+K;i++) c.set(i<N?RN[i%5]:'#f2fbff').toArray(renk,i*3)
  const toz=new THREE.BufferGeometry(); toz.setAttribute('position',new THREE.BufferAttribute(yer,3)); toz.setAttribute('color',new THREE.BufferAttribute(renk,3))
  const nokta=new THREE.Points(toz,new THREE.PointsMaterial({size:.02,vertexColors:true,transparent:true,depthWrite:false})); nokta.frustumCulled=false; nokta.renderOrder=13; grup.add(nokta)
  const tanri=hedef.at(-1), P=tanri.userData.p
  let once=-1e9, bas=0
  // yuk: sahne açıldıkça tanrı yükselir. Dönen sayı şimşeğin gücü, ışıkları da o yakar.
  const oynat=(ms,yuk=1)=>{
    if(ms-once>600) bas=ms; once=ms
    u.zaman.value=ms*.001%3600; const q=u.tur.value=(ms-bas)/TUR%1, t=ms*.00016
    tanri.position.y=P.y+yuk*.3+Math.sin(ms*.0011)*.03*yuk
    for(let i=0;i<N;i++){ const e=(rnd(i)+t*(.5+.5*rnd(i+400)))%1, a=i*2.399+e*7+t*3, r=.12+(1-e)*(.4+.3*rnd(i+90)); yer[i*3]=P.x+Math.cos(a)*r; yer[i*3+1]=.62+(1-e)*(1.2+.55*yuk); yer[i*3+2]=P.z+Math.sin(a)*r*.7 }
    const yas=((q-.88+1)%1)*TUR/1000
    for(let i=0;i<K;i++){ const j=(N+i)*3, z=(rnd(i+11)-.5)*DERIN*.96, s=yas-rnd(i+200)*.25, vy=.5+1.05*rnd(i+300), y=SU+.05+vy*s-1.35*s*s; const ok=s>0&&y>SU-.02; yer[j]=kiyi(z)-.1+(rnd(i+500)-.65)*.5*s; yer[j+1]=ok?y:-99; yer[j+2]=z }
    toz.attributes.position.needsUpdate=true; nokta.visible=u.sil.value<.5&&u.kil.value<0
    // İki kısa çakma, sonra sönme. Saniyede üçü geçmez, göz yormaz.
    const T=6200, n=Math.floor((ms-bas)/T), s=(ms-bas)%T-(n?1200+rnd(n)*2600:1500), g=s<0?0:s<90?1:s<190?.22:s<270?.85:Math.max(0,.85*Math.exp(-(s-270)/210)-.02)
    u.sim.value=g; u.simX.value=YERLER[n%3].x/1.5
    simsek.forEach((x,i)=>{ x.visible=i===n%3&&g>0; for(const e of x.children) e.material.opacity=e.userData.o*Math.min(1,g*1.1) })
    return g
  }
  oynat(3000,0); u.tur.value=.62; u.sim.value=0; once=-1e9; for(let i=0;i<K;i++) yer[(N+i)*3+1]=-99
  grup.userData={u,m,oynat,hedef,gok,pano,oran:u.oran}; return grup
}
