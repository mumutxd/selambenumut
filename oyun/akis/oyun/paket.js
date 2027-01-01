// Açılış: her karakter kendi askılı paketinde bekler. Seçilen, şeffaf kabı yırtıp kendi kaykayının üstüne atlar; oyun indiği yerden başlar.
// Paket ekseni: +z kartın baktığı yön, y yukarı, taban y=0. Karakter duruşu oyundakiyle aynı 48 sayıdır (oyuncak.js poz).
import * as T from 'three'
import {adamYap} from './oyuncak.js?v=13'
import {cel} from '../tema.js'
import {KISILIK,duzelt} from './stil.js'
const DAR=.24 /* seçim ekranının dar merceği, yarım açı */, {PI,sin,cos,tan,min,max,abs,random,hypot}=Math, V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), kar=(a,b,k)=>a+(b-a)*k, yum=(a,b,q)=>{ const k=max(0,min(1,(q-a)/(b-a))); return k*k*(3-2*k) }
const EN=4.1, BOY=4.42, KW=3.5, KH=3.14, KY=1.8, DE=1.34, KR=.5, RB=.24 // kart eni ve boyu; kabarcığın eni, boyu, orta yüksekliği, derinliği, köşe ve kenar yuvarlağı
const YER=[-.42,.32,.62], TAH=[1.42,1.5,-.12], SARS=.5, UCUS=.74, KAL=.5
// ---- Şeffaf plastik: kenarda koyulaşan parlama ve pencere yansıması; yırtılınca uT dilimleri dışa kıvırır
const PV=`#include <common>
#include <skinning_pars_vertex>
varying vec3 vN,vV,vO;
#ifdef DILIM
attribute vec2 aI; attribute float aL,aB,aK; uniform float uT; varying float vK;
#endif
void main(){ vec3 objectNormal=normal; vec3 transformed=position;
#ifdef DILIM
 { vK=aK*uT; float r=.36+.22*aB, f=max(aL/r*uT,1e-4), k=aL/f; transformed.xy+=aI*(sin(f)*k-aL); transformed.z+=(1.-cos(f))*k; objectNormal=normalize(vec3(-aI*sin(f),cos(f))); }
#endif
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
 vec4 q=vec4(transformed,1.); vec3 n=objectNormal;
#ifdef USE_INSTANCING
 q=instanceMatrix*q; n=mat3(instanceMatrix)*n;
#endif
 vO=q.xyz; q=modelViewMatrix*q; vV=-q.xyz; vN=normalMatrix*n; gl_Position=projectionMatrix*q; }`
const PF=`varying vec3 vN,vV,vO; uniform float uK,uC;
#ifdef DILIM
varying float vK;
#endif
void main(){ vec3 V=normalize(vV), N=normalize(vN); N=normalize(N+uC*vec3(sin(vO.y*2.7+sin(vO.x*2.1)*1.6),sin(vO.x*3.1+sin(vO.y*1.7)*1.4),0.)); float c=dot(N,V); if(c<0.){ N=-N; c=-c; }
 float F=pow(1.-c,2.6); vec3 R=reflect(-V,N); float s=R.x+R.y*.55; float b=smoothstep(.10,.14,s)*(1.-smoothstep(.27,.31,s))+.6*smoothstep(.36,.38,s)*(1.-smoothstep(.42,.45,s)); b*=smoothstep(-.35,.25,R.y+.35)*step(0.,R.z+.4);
 vec3 H=normalize(normalize(vec3(-.35,.8,.5))+V); float g=pow(max(dot(N,H),0.),90.);
 float a=(.03+.60*F+.17*b+.8*g)*uK, yk=0.;
#ifdef DILIM
 yk=smoothstep(.72,1.,vK)*.75+.10*min(vK*4.,1.); a+=yk;
#endif
 vec3 r=mix(vec3(.80,.90,.96),vec3(1.,.985,.95),clamp(b+g+F*.6+yk,0.,1.)); gl_FragColor=vec4(r,min(a,.92)); }`
const plastik=(k=1,ek={},c=.05,derin=false)=>new T.ShaderMaterial({vertexShader:PV,fragmentShader:PF,uniforms:{uK:{value:k},uC:{value:c},uT:{value:0}},transparent:true,depthWrite:derin,side:T.DoubleSide,defines:ek})
// ---- Biçimler
// yuvarlak köşeli çerçevenin çevresi: içeri i kadar çekilir, nokta sayısı hep aynı kalır
function cevre(w,h,r,i,n=8,m=10){ const L=[], R=max(.02,r-i), X=w/2-r, Y=h/2-r; const K=[[X,Y,0],[-X,Y,PI/2],[-X,-Y,PI],[X,-Y,3*PI/2]]; for(let k=0;k<4;k++){ const [x,y,a]=K[k]; for(let j=0;j<=n;j++) L.push([x+R*cos(a+j/n*PI/2),y+R*sin(a+j/n*PI/2)]); const [u,v,b]=K[(k+1)%4], p=L[L.length-1], q=[u+R*cos(b),v+R*sin(b)]; for(let j=1;j<m;j++) L.push([kar(p[0],q[0],j/m),kar(p[1],q[1],j/m)]) } return L }
const orgu=(P,I,ek={})=>{ const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(P,3)); for(const k in ek) g.setAttribute(k,new T.Float32BufferAttribute(ek[k][0],ek[k][1])); g.setIndex(I); g.computeVertexNormals(); return g }
function kabukG(){ // düz ağız, eğimli yan duvar, yuvarlak üst kenar (ön yüz ayrı)
  const H=[[-.16,.012],[0,.012],[.03,.05]], n=7; H.push([.09,DE-RB]); for(let i=1;i<=n;i++){ const f=i/n*PI/2; H.push([.09+RB*(1-cos(f)),DE-RB+RB*sin(f)]) }
  const P=[], I=[]; let N=0; for(const [i,z] of H){ const c=cevre(KW,KH,KR,i); N=c.length; for(const [x,y] of c) P.push(x,y,z) } for(let j=0;j<H.length-1;j++) for(let a=0;a<N;a++){ const b=(a+1)%N, p=j*N; I.push(p+a,p+b,p+N+a,p+b,p+N+b,p+N+a) } return orgu(P,I) }
const IC=.09+RB
function onG(){ const c=cevre(KW,KH,KR,IC), P=[0,0,DE], I=[], N=c.length; for(const k of [.5,1]) for(const [x,y] of c) P.push(x*k,y*k,DE); for(let a=0;a<N;a++){ const b=(a+1)%N; I.push(0,1+a,1+b,1+a,1+N+a,1+N+b,1+a,1+N+b,1+b) } return orgu(P,I) }
function dilimG(rs){ // yırtık: kenarda kalan sivri dilimler, dıştan ortaya doğru
  const c=cevre(KW,KH,KR,IC), N=c.length, P=[],I=[],A=[],L=[],B=[],Kk=[], M=11; let a0=0; const S=[]; for(let i=0;i<M;i++) S.push(.6+rs()); const top=S.reduce((a,b)=>a+b); let t=0
  for(let s=0;s<M;s++){ const a=Math.round(t/top*N); t+=S[s]; const b=Math.round(t/top*N), boy=.34+.5*rs(), tepe=.3+.4*rs(), bk=rs(), W=6; for(let i=a;i<=b;i++){ const [x,y]=c[i%N], u=(i-a)/(b-a), v=u<tepe?u/tepe:(1-u)/(1-tepe), l=hypot(x,y), e=.05+boy*Math.pow(v,.85)*(.9+.2*rs())*min(l,1.75), ix=-x/l, iy=-y/l; for(let k=0;k<=W;k++){ const q=e*k/W; P.push(x+ix*q,y+iy*q,DE); A.push(ix,iy); L.push(q); B.push(bk); Kk.push(k/W) } if(i<b) for(let k=0;k<W;k++){ const p=a0+(i-a)*(W+1)+k, r=p+W+1; I.push(p,r,p+1,r,r+1,p+1) } } a0+=(b-a+1)*(W+1) }
  return orgu(P,I,{aI:[A,2],aL:[L,1],aB:[B,1],aK:[Kk,1]}) }
function kartG(){ const s=new T.Shape(), w=EN/2, r=.34; s.moveTo(-w+r,0); s.lineTo(w-r,0); s.quadraticCurveTo(w,0,w,r); s.lineTo(w,BOY-r); s.quadraticCurveTo(w,BOY,w-r,BOY); s.lineTo(-w+r,BOY); s.quadraticCurveTo(-w,BOY,-w,BOY-r); s.lineTo(-w,r); s.quadraticCurveTo(-w,0,-w+r,0)
  const d=new T.Path(), y=BOY-.52, k=.1; d.moveTo(-.52,y-k); d.lineTo(-.24,y-k); d.quadraticCurveTo(-.2,y-k-.13,0,y-k-.13); d.quadraticCurveTo(.2,y-k-.13,.24,y-k); d.lineTo(.52,y-k); d.absarc(.52,y,k,-PI/2,PI/2,false); d.lineTo(.24,y+k); d.quadraticCurveTo(.2,y+k+.13,0,y+k+.13); d.quadraticCurveTo(-.2,y+k+.13,-.24,y+k); d.lineTo(-.52,y+k); d.absarc(-.52,y,k,PI/2,PI*1.5,false); s.holes.push(d)
  const g=new T.ExtrudeGeometry(s,{depth:.09,bevelEnabled:true,bevelThickness:.018,bevelSize:.018,bevelSegments:2,curveSegments:10}); g.translate(0,0,-.115); const p=g.attributes.position,u=g.attributes.uv; for(let i=0;i<p.count;i++) u.setXY(i,.5+p.getX(i)/(EN+.05),(p.getY(i)+.02+.3)/5); return g }
const kirikG=()=>{ const P=[],I=[],n=5, uc=[[-.5,-.35],[.55,-.2],[.05,.6]]; let k=0; for(let i=0;i<=n;i++) for(let j=0;j<=n-i;j++){ const a=i/n,b=j/n,c=1-a-b, x=uc[0][0]*a+uc[1][0]*b+uc[2][0]*c, y=uc[0][1]*a+uc[1][1]*b+uc[2][1]*c; P.push(x,y,.55*x*x-.25*y*y) } const at=(i,j)=>{ let s=0; for(let q=0;q<i;q++) s+=n-q+1; return s+j }; for(let i=0;i<n;i++) for(let j=0;j<n-i;j++){ I.push(at(i,j),at(i,j+1),at(i+1,j)); if(j<n-i-1) I.push(at(i,j+1),at(i+1,j+1),at(i+1,j)) } return orgu(P,I) }
const rasgele=t=>()=>{ t=(t*1664525+1013904223)>>>0; return t/4294967296 }
// ---- Duruşlar: kalça, sağ/sol ayak, sağ/sol el, gövde yönü
const poz=(k,a,b,e,f,o={})=>({kalca:V(...k),ayaklar:[V(...a),V(...b)],eller:[V(...e),V(...f)],don:0,egil:0,yat:0,bas:0,basX:0,basZ:0,ayakD:[.28,-.28],ayakE:0,...o})
const DURUS=poz([0,1.24,0],[.24,0,.04],[-.24,0,-.02],[.74,1.02,.16],[-.74,1.02,.16]), TU=.39
const TOPLA=poz([0,1.72,0],[.02,TU+.62,.36],[-.04,TU+.72,-.36],[.62,2.35,.74],[-.5,2.6,-.72],{don:-1.2,egil:.30,bas:.5,ayakD:[-1.0,-1.42]})
const IN=poz([.02,1.12,0],[.02,TU,.42],[-.02,TU,-.42],[.5,1.35,.86],[-.42,1.7,-.92],{don:-1.2,egil:.34,bas:.85,ayakD:[-1.08,-1.42]})
const pozAra=(o,a,b,k)=>{ o.kalca.lerpVectors(a.kalca,b.kalca,k); for(const i of [0,1]){ o.ayaklar[i].lerpVectors(a.ayaklar[i],b.ayaklar[i],k); o.eller[i].lerpVectors(a.eller[i],b.eller[i],k) } for(const s of ['don','egil','yat','bas','basX','basZ','ayakE']) o[s]=kar(a[s]||0,b[s]||0,k); o.kalcaDon=o.don; o.ayakD=[kar(a.ayakD[0],b.ayakD[0],k),kar(a.ayakD[1],b.ayakD[1],k)]; return o }
export function paketKur({sahne,tuval,kam,A,Z,D,BAS,sec:secildi,basla,sesAl,sakin}){
  const yaw=BAS.yaw, nY=yaw-1.2, n=V(sin(nY),0,cos(nY)), yan=V(cos(nY),0,-sin(nY)), kok=new T.Group(); sahne.add(kok)
  const kab=kabukG(), on=onG(), kart=kartG(), kirik=kirikG(), PM=plastik(1), IY=new T.TextureLoader(), TG=(()=>{ const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'), g=x.createRadialGradient(64,64,8,64,64,63); g.addColorStop(0,'rgba(110,22,38,.62)'); g.addColorStop(.55,'rgba(110,22,38,.30)'); g.addColorStop(1,'rgba(110,22,38,0)'); x.fillStyle=g; x.fillRect(0,0,128,128); return new T.CanvasTexture(c) })()
  const golM=new T.MeshBasicMaterial({map:TG,transparent:true,depthWrite:false}), kenarM=cel({renk:'#b98d63',ad:'karton'}), KALIP=plastik(1.15,{},.0,true)
  const PK=KISILIK.map((k,i)=>{ const g=new T.Group(), ic=new T.Group(), m=IY.load(new URL(`paket/kart${i}.webp`,import.meta.url).href); m.colorSpace=T.SRGBColorSpace; m.anisotropy=8
    const c=new T.Mesh(kart,[cel({map:m,ad:'kart',parlak:.25}),kenarM]), b=new T.Group(), M2=plastik(1,{DILIM:1}), gv=new T.Mesh(kab,PM), o=new T.Mesh(on,PM), d=new T.Mesh(dilimG(rasgele(71+i*37)),M2); b.position.y=KY;  b.add(gv,o,d); d.visible=false; d.frustumCulled=false; for(const q of [gv,o,d]) q.renderOrder=6
    const gl=new T.Mesh(new T.PlaneGeometry(6.2,3.6),golM); gl.rotation.x=-PI/2; gl.position.set(0,.05,.75); gl.renderOrder=2
    const B=adamYap(); B.gor(duzelt(k)); B.golge.removeFromParent(); B.kok.position.set(...YER); B.kok.visible=false; B.kok.traverse(q=>{ if(q.isMesh) q.frustumCulled=false })
    ic.add(c,b,B.kok); g.add(gl,ic); const s=(i-(KISILIK.length-1)/2)*4.42, w=nY-.5*Math.atan(s/21), p=V(BAS.x,BAS.y,BAS.z).addScaledVector(n,-3.1).addScaledVector(yan,s); g.position.copy(p); g.rotation.y=w; kok.add(g); g.updateMatrixWorld(true); return {g,ic,B,o,d,M2,p,w,n:V(sin(w),0,cos(w)),z:pozAra(poz([0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]),DURUS,DURUS,0),one:0,tik:0,kalip:false} })
  // uçuşan plastik kırıkları ve bağlama telleri
  const KN=44, TN=6, kirM=plastik(1.5,{},.0), kir=new T.InstancedMesh(kirik,kirM,KN), tel=new T.InstancedMesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(-.24,.05,0),V(-.08,-.05,.05),V(.02,.07,0),V(.12,-.04,-.05),V(.26,.03,.03)]),18,.022,6),cel({renk:'#f3ead8',ad:'tel',parlak:.4}),TN); for(const o of [kir,tel]){ o.frustumCulled=false; o.visible=false; kok.add(o) } kir.renderOrder=7
  const PR=Array.from({length:KN+TN},()=>({p:V(),v:V(),q:new T.Quaternion(),w:V(),s:1})), mm=new T.Matrix4(), qq=new T.Quaternion(), ss=V(), eu=new T.Euler()
  function sacil(k){ const c=V(0,KY,DE).applyMatrix4(k.g.matrixWorld); PR.forEach((o,i)=>{ const x=(random()-.5)*2.6, y=(random()-.5)*2.9; o.p.copy(c).addScaledVector(yan,x); o.p.y+=y; const h=2.5+random()*6.5; o.v.copy(n).multiplyScalar(h).addScaledVector(yan,x*2.6+(random()-.5)*3); o.v.y=y*1.6+2.2+random()*4.5; o.q.setFromEuler(eu.set(random()*6,random()*6,random()*6)); o.w.set(random()-.5,random()-.5,random()-.5).multiplyScalar(22); o.s=i<KN?.16+.42*random()**2:1 }) }
  function parca(dt,kul){ PR.forEach((o,i)=>{ if(dt>0){ o.v.y-=15*dt; o.v.multiplyScalar(Math.exp(-(i<KN?1.5:.5)*dt)); o.p.addScaledVector(o.v,dt); const y=BAS.y+.07; if(o.p.y<y){ o.p.y=y; o.v.y=abs(o.v.y)*.28; o.v.x*=.6; o.v.z*=.6; o.w.multiplyScalar(.45) } const w=o.w.length(); if(w>.02) o.q.premultiply(qq.setFromAxisAngle(ss.copy(o.w).divideScalar(w),w*dt)) } mm.compose(o.p,o.q,ss.setScalar(o.s*kul)); i<KN?kir.setMatrixAt(i,mm):tel.setMatrixAt(i-KN,mm) }); kir.instanceMatrix.needsUpdate=tel.instanceMatrix.needsUpdate=true }
  // ---- Durum: bekle → sars → ucus → kalan → yok
  const S={hal:'yok',t:0,no:0,gor:false,kos:0}, BD={bak:0}
  const kalip=(k,v)=>{ if(k.kalip===v) return; k.kalip=v; k.B.kok.traverse(o=>{ if(!o.isMesh) return; if(v){ o.userData.pm=o.material; o.userData.pr=o.renderOrder; o.material=KALIP; o.renderOrder=5 } else if(o.userData.pm){ o.material=o.userData.pm; o.renderOrder=o.userData.pr } }); k.B.kok.scale.z=v?.5:1; k.B.kok.position.z=v?.34:YER[2] }
  function tahtaDik(B){ B.tahta.position.set(TAH[0],TAH[1]-.33,TAH[2]); B.tahta.rotation.set(-PI/2,0,0); B.kay.position.set(0,.335,0); B.kay.rotation.set(0,0,0) }
  function ac(){ document.documentElement.classList.remove('yirtiyor'); S.hal='bekle'; S.t=0; S.gor=false; if(!kok.parent) sahne.add(kok); kok.visible=true; kir.visible=tel.visible=false; PK.forEach((k,i)=>{ kalip(k,false); k.o.visible=true; k.d.visible=false; k.M2.uniforms.uT.value=0; k.g.scale.setScalar(1); k.one=i===S.no?1:0; tahtaDik(k.B) }) }
  // açılışta her şey bir kez çizilir; yırtılma anında takılmaz
  function isit(v){ kir.visible=tel.visible=v; if(v) parca(0,1); PK.forEach((k,i)=>{ k.d.visible=v; k.B.kok.visible=true; if(!i) kalip(k,v) }) }
  function sec(i){ i=(i+PK.length)%PK.length; if(S.hal!=='bekle'||i===S.no) return; S.no=i; PK[i].tik=0; secildi(i); dugme[i].focus({preventScroll:true}) }
  function patlat(){ if(S.hal!=='bekle') return; document.documentElement.classList.add('yirtiyor'); sesAl(); S.hal='sars'; S.t=0; ses('gicir') }
  const ilk={p:V(),q:new T.Quaternion(),tp:V(),tq:new T.Quaternion()}, son={q:new T.Quaternion().setFromAxisAngle(V(0,1,0),yaw),tq:new T.Quaternion()}, ara=poz([0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]), B0=V(BAS.x,BAS.y,BAS.z)
  function yirt(){ const k=PK[S.no]; S.hal='ucus'; S.t=0; S.gor=true; k.o.visible=false; k.d.visible=true; kir.visible=tel.visible=true; sacil(k); kalip(k,true); k.g.updateMatrixWorld(true); ilk.p.set(...YER).applyMatrix4(k.g.matrixWorld); ilk.q.setFromAxisAngle(V(0,1,0),k.w); ilk.tp.copy(k.B.tahta.position); ilk.tq.setFromEuler(eu.set(-PI/2,0,0)); if(!sakin.matches) D.sars=.42; ses('yirt') }
  function bitir(){ S.hal='kalan'; S.t=0; S.gor=false; ses('in'); basla() }
  const gec=()=>{ if(S.hal==='sars') yirt(); else if(S.hal==='ucus'&&S.t>.12) S.kos=1 }
  // Sesler: naylon gıcırtısı, yırtılma, tahtanın yere inişi
  function ses(ad){ const q=sesAl(true); if(q?.V&&!q.sus) q.V.hazirsa(()=>q.V[ad==='gicir'?'gicir':ad==='yirt'?'yirt':'atla']()) }
  function kare(t,dt){ if(S.hal==='yok') return; S.t+=dt
    for(const [i,k] of PK.entries()){ const se=i===S.no&&S.hal!=='kalan', B=k.B, z=k.z; k.one=kar(k.one,se?1:0,1-Math.exp(-9*dt)); k.tik+=dt; if(!(k.g.visible=kam.aspect>1||abs(i-S.no)<2)) continue; const e=k.one; k.ic.position.set(0,.14*e,.3*e); k.ic.rotation.set(0,0,0); let vur=0
      if(!k.kalip){ B.kok.visible=B.hazirMi(); const v=k.tik%4.2, tk=e*yum(.9,1.15,v)*(1-yum(2.0,2.4,v)); vur=tk*max(0,sin((v-1.15)*21))*step(v,1.15,1.75); z.kalca.set(sin(t*1.3+i)*.02,1.24+sin(t*2.2+i*2)*.012,0); z.eller[0].set(.72,1.02+sin(t*2.2+i)*.012,.16); z.eller[1].lerpVectors(ELA,ELB,tk).z+=vur*.10; z.bas=e*(1-tk)*sin(t*.9)*.35+tk*-.12; z.basZ=e*sin(t*1.7)*.05; z.basX=-.03
        if(se&&S.hal==='sars'){ const q=min(1,S.t/SARS), h=S.t*34; z.kalca.y-=.22*yum(.5,1,q); z.kalca.x+=sin(h)*.05*q; for(const j of [0,1]){ z.eller[j].lerp(j?ELB:ELC,yum(0,.3,q)); z.eller[j].z+=sin(h+j*3)*.12*q } z.basZ=sin(h*.8)*.12*q; if(!sakin.matches){ k.ic.rotation.z=sin(h)*.022*q; k.ic.rotation.x=sin(h*.7)*.012*q; k.ic.position.y=abs(sin(h*.5))*.05*q } }
        B.dt=dt; B.poz(z); B.yuzS(0,(t*.31+i*.4)%1<.035?.1:1) } }
    if(S.hal==='sars'&&S.t>=SARS&&A.hazirMi()) yirt()
    else if(S.hal==='ucus'){ if(S.kos){ S.kos=0; S.t=max(S.t,UCUS) } const u=min(1,S.t/UCUS), k=PK[S.no], g=yum(0,1,u)*.55+u*.45, d=yum(.02,.72,u); k.M2.uniforms.uT.value=esne(min(1,S.t/.34)); D.x=B0.x; D.y=B0.y; D.z=B0.z
      A.kok.position.lerpVectors(ilk.p,B0,g); A.kok.position.y+=sin(u*PI)*1.25+(1-u)*0; A.kok.quaternion.slerpQuaternions(ilk.q,son.q,d); A.ic.rotation.set(0,0,0); A.ic.position.y=0; pozAra(ara,DURUS,TOPLA,yum(0,.42,u)); if(u>.5) pozAra(ara,TOPLA,IN,yum(.5,1,u))
      const ay=max(0,(ara.ayaklar[0].y+ara.ayaklar[1].y)/2-TU)*d; A.tahta.position.lerpVectors(ilk.tp,son0,d); A.tahta.position.y+=ay+sin(d*PI)*.12; A.tahta.quaternion.slerpQuaternions(ilk.tq,son.tq,d); A.kay.position.set(0,.335,0); A.kay.rotation.set(-.24*sin(yum(.45,1,u)*PI),0,0)
      Z.kalca.copy(ara.kalca); for(const j of [0,1]){ Z.ayaklar[j].copy(ara.ayaklar[j]); Z.eller[j].copy(ara.eller[j]) } for(const s of ['don','kalcaDon','egil','yat','bas','basX','basZ','ayakE']) Z[s]=ara[s]; Z.ayakD=ara.ayakD; Z.ayakY=0; Z.tutus=null; A.poz(Z); if(u>=1) bitir() }
    else if(S.hal==='kalan'){ const k=PK[S.no]; k.M2.uniforms.uT.value=esne(min(1,(S.t+UCUS)/.34)); const c=1-yum(KAL,KAL+.35,S.t); for(const q of PK) q.g.scale.setScalar(max(.001,c)); if(S.t>KAL+.4){ S.hal='yok'; kok.visible=false; kok.removeFromParent() } }
    if(kir.visible) parca(dt,S.hal==='kalan'?1-yum(KAL,KAL+.35,S.t):1) }
  const son0=V(), ELA=V(-.74,1.02,.16), ELB=V(-.42,1.72,.74), ELC=V(.42,1.72,.74), step=(v,a,b)=>v>a&&v<b?1:0, esne=q=>{ const c=2.2; return 1+(c+1)*(q-1)**3+c*(q-1)**2 }
  // Kamera: paketlerin önünden, seçilene hafif dönük. Dik ekranda seçilen ortada, öteki kenardan görünür.
  const orta=V(BAS.x,BAS.y,BAS.z).addScaledVector(n,-3.1)
  function kamera(h1,h2,dik,t){ const k=PK[S.no], u=S.hal==='ucus'?yum(0,.8,S.t/UCUS):0, sl=sakin.matches?0:sin(t*.33)*.28; h2.copy(orta).lerp(k.p,dik?1:0); const uz=dik?21.4:max(20.5,18.4/(2*tan(DAR)*kam.aspect)+1.1); h1.copy(h2).addScaledVector(dik?k.n:n,uz+u*1.2).addScaledVector(yan,sl); h1.y=BAS.y+(dik?2.3:2.25); h2.y=BAS.y+(dik?1.75:2.0); { const f=kar(DAR*360/PI,dik?76:62,u); if(abs(kam.fov-f)>.01){ kam.fov=f; kam.updateProjectionMatrix() } } if(u>0){ h1.lerpVectors(h2,h1,kar(1,dik?.62:.66,u)); if(ilk.p.y){ const q=A.kok.position, s=((q.x-h2.x)*yan.x+(q.z-h2.z)*yan.z)*u; h1.addScaledVector(yan,s*.9); h2.lerp(q,u) } h2.y=kar(BAS.y+2.4,BAS.y+1.7,u) } }
  // ---- Seçme: imleç, dokunma, tuş. Düğmeler ekran okuyucu ve sekme tuşu için, görünmez dururlar.
  const kutu=document.getElementById('pk'), dugme=PK.map((k,i)=>{ const b=document.createElement('button'); b.className='gizli'; b.textContent=['Boynuzlu canavarla başla','Uzun kulaklı canavarla başla','Örgülü canavarla başla','Yarasa kulaklı canavarla başla'][i]||`${i+1}. karakterle başla`; b.onfocus=()=>sec(i); b.onclick=()=>{ sec(i); patlat() }; kutu.append(b); return b })
  const isin=new T.Raycaster(), fare=new T.Vector2(), kutular=PK.map(()=>new T.Box3()), yer=(e)=>{ fare.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2); isin.setFromCamera(fare,kam); let en=1e9, no=-1; PK.forEach((k,i)=>{ const h=isin.intersectObjects(k.ic.children[0]?[k.ic.children[0],k.ic.children[1].children[0],k.ic.children[1].children[1]]:[],false)[0]; if(h&&h.distance<en){ en=h.distance; no=i } }); return no }
  const acik=()=>D.mod==='giris'&&S.hal!=='yok'; let bas=null
  tuval.addEventListener('pointermove',e=>{ if(!acik()||S.hal!=='bekle'||e.pointerType!=='mouse') return; const i=yer(e); tuval.style.cursor=i<0?'':'pointer'; if(i>=0) sec(i) })
  tuval.addEventListener('pointerdown',e=>{ if(acik()) bas={x:e.clientX,y:e.clientY} })
  tuval.addEventListener('pointerup',e=>{ const b=bas; bas=null; if(!b||!acik()) return; if(S.hal!=='bekle') return gec(); const dx=e.clientX-b.x; if(abs(dx)>45&&abs(dx)>abs(e.clientY-b.y)) return sec(min(PK.length-1,max(0,S.no+(dx<0?1:-1)))); const i=yer(e); if(i<0) return; if(i!==S.no) return sec(i); tuval.style.cursor=''; patlat() })
  addEventListener('keydown',e=>{ if(!acik()||e.ctrlKey||e.metaKey||e.altKey||e.repeat) return; if(e.target.closest?.('#muzik,#kilavuz')) return; if(S.hal!=='bekle'){ if(e.code!=='Tab') gec(); return } const y={ArrowRight:1,KeyD:1,ArrowLeft:-1,KeyA:-1}[e.code]; if(y){ e.preventDefault(); sec(S.no+y) } else if(e.code==='Space'||e.code==='Enter'){ e.preventDefault(); patlat() } })
  addEventListener('keyup',e=>{ if(e.code==='Space'&&e.target.classList?.contains('gizli')) e.preventDefault() })
  return {ac,isit,sec,patlat,gec,kare,kamera,S,PK,ilkSec:i=>{ S.no=i }}
}
