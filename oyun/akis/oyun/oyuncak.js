// Oyuncak karakter: C1 "Sokak" canavarının iskeletini sürer. Dışarıya eski adam3d.js ile aynı kapıyı açar (poz, gor, yuzS, tahta...),
// bu yüzden oyun, çok oyunculu kuklalar ve tekrar filmi aynı 48 sayıyla çalışır. Modeli kuran betik: calisma/akis-oyunu/model/c1/kur.py
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {dokuKucult} from '../kalite.js'
import {clone} from 'three/addons/utils/SkeletonUtils.js'
import {TAKIM} from './stil.js'
import {kaykayYap} from './adam3d.js'
import {cel,K2} from '../tema.js'
const indir=async a=>new GLTFLoader().parseAsync(await new Response((await fetch(new URL(a,import.meta.url))).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),'')
const ALC=.335*.24, OL=1.6, TU=.39, {PI,sin,cos,abs,max,min,hypot}=Math, V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), Q=()=>new T.Quaternion(), UST=V(0,1,0), yum=(a,b,q)=>{ const k=max(0,min(1,(q-a)/(b-a))); return k*k*(3-2*k) }
// ---- Dinlenme duruşu: her kemiğin model içindeki yeri ve yönü. Karakterlerin kemik adları aynı, ölçüleri ayrıdır.
const TABAN=-.9526, cerceve=(d,p,M=new T.Matrix4(),x=V(),z=V(),y=V())=>{ y.copy(d).normalize(); x.crossVectors(y,p).normalize(); z.crossVectors(x,y); return M.makeBasis(x,y,z) }
function olc(glb){ glb.scene.updateMatrixWorld(true); const D0={}; glb.scene.traverse(o=>{ if(o.isBone){ const p=V(), q=Q(), s=V(); o.matrixWorld.decompose(p,q,s); D0[o.name]={p,q,ust:o.parent.isBone?o.parent.name:null} } })
  const boy=(a,b)=>D0[a].p.distanceTo(D0[b].p), yon=(a,b)=>D0[b].p.clone().sub(D0[a].p).normalize()
  const L1=boy('uylukL','baldirL')*OL, UZUV={}, AV={}, KIV={}; for(const t of ['L','R']){ for(const [a,b] of [['uyluk','baldir'],['baldir','ayak']]) UZUV[a+t]=Q().setFromRotationMatrix(cerceve(yon(a+t,b+t),V(0,0,1))).invert(); for(const [a,b] of [['kol','onkol'],['onkol','el'],['el','parmak']]) UZUV[a+t]=yon(a+t,b+t) }
  // AV kavrama: avuç içi tutulan yere değer, parmaklar arkasına kıvrılır. KIV boştaki el: parmakların kıvrılma ekseni
  for(const [t,s] of [['L',1],['R',-1]]){ const u=yon('el'+t,'parmak'+t), n=V(-s*.825,-.423,-.376); n.addScaledVector(u,-n.dot(u)).normalize(); AV[t]=Q().setFromRotationMatrix(new T.Matrix4().makeBasis(u,n,V().crossVectors(u,n))).invert(); KIV[t]=V().crossVectors(u,n) }
  const e=boy('elL','parmakL')*OL; return {glb,D0,L1,L2:boy('baldirL','ayakL')*OL,K1:boy('kolL','onkolL')*OL,K2:boy('onkolL','elL')*OL,BILEK:V(0,(D0.ayakL.p.y-TABAN)*OL,-.10*OL),UZUV,AV,KIV,EB:e,UCU:e*1.15,HR:L1/.665*1.1} }
// Karakterler: 0 oyunla iner, ötekiler ilk seçildiğinde. Kuran betikler: model/c1/kur.py, model/kr3/kur3.py
const DOSYA=['./canavar.glb.gz?v=2','./canavar3.glb.gz?v=1','./canavar5.glb.gz?v=2','./canavar6.glb.gz?v=1'], KISI=[olc(await indir(DOSYA[0]).then(g=>{ dokuKucult(g.scene); return g }))], INEN=[], BEKLE=new Set(), GEN=[0,0,.055,.05], GOVDE=[[.243,.205,.25,.215,.145,0],[.21,.205,.25,.215,.19,.04],[.3,.215,.325,.2,.235,.06],[.235,.235,.3,.24,.2,.05]] /* gövde ölçüleri (göğüs en/derinlik, kalça en/derinlik, uyluk, etek): her modelin kendisinden ölçüldü */ // GEN: geniş giysili karakterde kol gövdeden biraz daha açık durur
export const kisiBek=f=>BEKLE.add(f)
const kisiAl=n=>INEN[n]??=indir(DOSYA[n]).then(g=>{ dokuKucult(g.scene); KISI[n]=olc(g); for(const f of BEKLE) f(n) }).catch(()=>{ INEN[n]=null })
// Tişört eteği ve paça gövdeden bir an geç gelir (yay); tişört uyluğun içine girmez
const SAL={ust:`{ float w=smoothstep(.12,-.2,position.y)*(1.-smoothstep(.2,.27,abs(position.x))); transformed+=uS*w; }`,alt:`{ float w=smoothstep(-.55,-.88,position.y); transformed+=uP*w*vec3(.8,.2,.8); }`,zincir:`transformed+=uS*.35*smoothstep(.40,.31,position.y);`,
 k1:`{ float ax=abs(position.x); transformed+=uS*1.9*smoothstep(.19,.47,ax)*smoothstep(.24,.30,position.y); transformed+=uP*.7*smoothstep(-.5,-.68,position.y)*smoothstep(-.80,-.72,position.y); }`,
 // örgü ucu ağır ağır, geniş kot paçası geç gelir
 k2:`transformed+=uP*.7*smoothstep(-.5,-.68,position.y)*smoothstep(-.80,-.72,position.y);`,
 // büyük kulaklar ve etek savrulur
 k3:`{ float ax=abs(position.x); transformed+=uS*1.5*smoothstep(.24,.50,ax)*smoothstep(.55,.72,position.y); transformed+=uP*.7*smoothstep(-.5,-.68,position.y)*smoothstep(-.80,-.72,position.y); }`}
const CARP=`if(abs(position.x)<.27&&position.y<.16) for(int i=0;i<2;i++){ vec3 ax=uD[i]-uC[i]; float L=length(ax); ax/=L; vec3 d=transformed-uC[i]; float t=dot(d,ax)/L; vec3 e=d-ax*t*L; float as=max(0.,(t-1.)*L), R=sqrt(max(0.,.0262-as*as))*smoothstep(-.25,.15,t); if(R<.01) continue;
  if(position.z>-.09){ float h=dot(e,uN[i]), l=length(e-uN[i]*h); if(l<R){ float H=sqrt(R*R-l*l)+.008; if(h<H) transformed+=uN[i]*(H-h); } } }`
// Kumaş desenleri: dikiş, ribana ve baskı bağlama duruşundaki yerden çizilir; 1 Dişli, 2 Çizgili, 3 Kolej
const DOZN=['varying vec3 vB;','vB=position;','varying vec3 vB; uniform float uDn; uniform vec3 uR2,uR3,uR4; float bant(float v,float a,float b){ float w=fwidth(v)*.8+.0015; return smoothstep(a-w,a+w,v)*(1.-smoothstep(b-w,b+w,v)); }']
const DUST=`{ float ax=abs(vB.x), kol=smoothstep(.235,.245,ax-.12*max(0.,.12-vB.y))*step(.03,vB.y), uc=ax*.86-vB.y*.5, acı=atan(vB.x,vB.z), dk=.0;
 float etek=bant(vB.y,-.5,-.160), mans=smoothstep(.285,.290,uc)*kol, yaka=smoothstep(.405,.412,vB.y);
 if(uDn>.5&&uDn<1.5){ // gövdenin çevresini dolanan açık ağız
  float kn=.030*sin(acı*3.)+.012*sin(acı*7.), ust=.105+kn, alt=-.085-kn*.6; float ag=bant(vB.y,alt,ust)*(1.-kol); float dud=max(bant(vB.y,ust,ust+.030),bant(vB.y,alt-.030,alt))*(1.-kol);
  float n=11., f=fract(acı/6.2832*n+.5)-.5, g=fract(acı/6.2832*n)-.5; float du=smoothstep(.47,.43,abs(f))*step(ust-.078*sqrt(max(0.,1.-pow(abs(f)/.47,3.))),vB.y), da=smoothstep(.44,.40,abs(g))*(1.-step(alt+.058*sqrt(max(0.,1.-pow(abs(g)/.44,3.))),vB.y));
  alb=mix(alb,uR3*.55,ag); alb=mix(alb,uR4,ag*max(du,da)); alb=mix(alb,uR3,dud); alb=mix(alb,uR2,max(mans,yaka)); alb=mix(alb,uR2,kol*bant(uc,.20,.232)); }
 else if(uDn<2.5&&uDn>1.5){ // elle dikilmiş kalın çizgiler
  float y=vB.y+.010*sin(acı*4.)+(kol>.5?ax*.35:0.), q=fract(y/.150+.18); alb=mix(alb,uR2,bant(q,.02,.40)); alb=mix(alb,uR3,bant(q,.46,.56)); alb=mix(alb,uR4,max(mans,max(etek,yaka))); }
 else if(uDn>2.5){ // kolej: kollar ayrı renk, ribanada çift şerit
  alb=mix(alb,uR2,kol); float s=max(bant(vB.y,-.172,-.158),bant(vB.y,-.142,-.128)); alb=mix(alb,uR3,max(etek*.0,step(vB.y,-.118)*(1.-kol))); alb=mix(alb,uR4,s*(1.-kol)); alb=mix(alb,uR3,max(mans,yaka)); alb=mix(alb,uR4,kol*bant(uc,.262,.274)); alb=mix(alb,uR3,bant(abs(vB.x),.0,.006)*step(0.,vB.z)*(1.-yaka)); }
 if(uDn>.5){ float dik=bant(abs(vB.y+.148),.0,.0022)*step(.35,fract(acı*14.)); alb*=1.-.22*dik*(1.-kol); } }`.replace(/acı/g,'aci')
const DALT=`if(uDn>.5){ float ac=atan(vB.z,abs(vB.x)-.13), ya=abs(vB.x), d=vB.y; float kemer=smoothstep(-.085,-.080,d); float yan=(1.-smoothstep(.10,.13,abs(ac)))*step(.13,ya), pac=step(d,-.80);
 if(uDn<1.5){ alb=mix(alb,uR2,yan*step(.5,fract(d*13.))); alb=mix(alb,uR3,bant(d,-.815,-.800)); float diz=length(vec2((ya-.165)*1.05,(d+.47)*.9)); alb=mix(alb,uR4,step(0.,vB.z)*(1.-smoothstep(.062,.066,diz))); alb=mix(alb,uR3,step(0.,vB.z)*(1.-smoothstep(.030,.033,diz))*step(d,-.462)); }
 else if(uDn<2.5){ alb*=.86+.16*smoothstep(-.3,.3,sin(vB.x*330.)); alb=mix(alb,uR3,pac*step(.5,fract(d*20.))); }
 else { vec2 k=floor(vec2(ac*5.1,d*21.)); alb=mix(alb,uR4,step(d,-.60)*mod(k.x+k.y,2.)); alb=mix(alb,uR3,max(yan*step(-.60,d),bant(d,-.612,-.598))); }
 alb=mix(alb,uR2,kemer*.85); }`
const salla=(m,ad,U)=>{ const once=m.onBeforeCompile, key=m.customProgramCacheKey(); m.onBeforeCompile=s=>{ once(s); Object.assign(s.uniforms,U); s.vertexShader='uniform vec3 uS,uP,uC[2],uD[2],uN[2];\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+SAL[ad]).replace('#include <skinning_vertex>','#include <skinning_vertex>\n'+(ad==='ust'?CARP:'')) }; m.customProgramCacheKey=()=>key+ad }
// Dokulu karakterler: koyu kumaş mat, ten ve gözlük hafif parlak
const DMAT=K2?`{ float mx=max(alb.r,max(alb.g,alb.b)); float mn=min(alb.r,min(alb.g,alb.b)), dg=(mx-mn)/(mx+.001); alb=mix(alb,mix(vec3(dot(alb,vec3(.3,.59,.11))),alb,.84)*.84,smoothstep(.45,.8,dg)*smoothstep(.08,.3,mx)); isl=mix(.05,.30,smoothstep(.06,.35,mx)); pr=.62; }`:''
export function cevreKur(){}
const mat=(renk,map=null,koseRenk=false,cift=0,parlak=1,desen='',DU=null)=>cel({renk,map,koseRenk,cift,parlak,ad:'kar',desen,ozn:desen?DOZN:'',dok:DU})
export function adamYap(){
  const kok=new T.Group(), ic=new T.Group(), kay=kaykayYap(), tahta=new T.Group(); kay.g.position.y=.335; kay.g.scale.set(.72,.76,.76); tahta.add(kay.g)
  // kaykay küçük: tekerler yere değsin diye bütün oyuncak o kadar alçalır; yere basan ayak alçalmaz
  const alcak=new T.Group(); alcak.position.y=-ALC; alcak.add(tahta,ic); kok.add(alcak)
  let {D0,L1,L2,K1,K2,BILEK,UZUV,AV,KIV,EB,UCU,HR}=KISI[0], kisi=-1, istenen=0, GOV=[]; const KE={}, M={}
  const DU={uDn:{value:0},uR2:{value:new T.Color()},uR3:{value:new T.Color()},uR4:{value:new T.Color()}}
  const SU={uS:{value:V()},uP:{value:V()},uB:{value:V()},uC:{value:[V(),V()]},uD:{value:[V(),V()]},uN:{value:[V(0,0,1),V(0,0,1)]}}
  function tak(n){ if(n===kisi) return; if(kisi>=0) ic.remove(GOV[kisi].sah); kisi=n; ({D0,L1,L2,K1,K2,BILEK,UZUV,AV,KIV,EB,UCU,HR}=KISI[n]); const g=GOV[n]??=govdeYap(n); ic.add(g.sah); Object.assign(KE,g.K); yz=-1 }
  const govdeYap=n=>{ const sah=clone(KISI[n].glb.scene), K={}, SK=[]; sah.traverse(o=>{ if(!o.isSkinnedMesh) return; const a=o.skeleton, s=SK.find(q=>q.bones.length===a.bones.length&&q.bones.every((b,i)=>b===a.bones[i])&&q.boneInverses.every((m,i)=>m.equals(a.boneInverses[i]))); s?o.skeleton=s:SK.push(a) }); /* bütün parçalar tek iskeletten okur */ sah.scale.setScalar(OL); if(n){ sah.traverse(o=>{ if(o.isBone) K[o.name]=o; else if(o.isMesh){ const a='k'+n; if(!M[a]){ M[a]=mat('#ffffff',o.material.map,false,2,.4,DMAT); salla(M[a],a,SU) } o.material=M[a]; o.frustumCulled=false; o.castShadow=false; o.receiveShadow=true } }); return {sah,K} }
   sah.traverse(o=>{ if(o.isBone) K[o.name]=o; else if(o.isMesh){ const a=o.material.name.replace('c1_',''); if(!M[a]){ M[a]=mat('#'+o.material.color.getHexString(),null,false,a==='ust'||a==='alt'||a==='sapka'||a==='agiz',a==='ust'||a==='alt'?.01:a==='sapka'?.4:1,a==='ust'?DUST:a==='alt'?DALT:'',DU); if(SAL[a]) salla(M[a],a,SU) } o.material=M[a]; o.frustumCulled=false; o.castShadow=false; o.receiveShadow=true } }); return {sah,K} }
  // kaykayın eski konturu kalkar, yüzeyi karakterle aynı boyayı alır
  const kayCiz=()=>kay.g.traverse(o=>{ if(!o.isMesh) return; if(o.material.isShaderMaterial){ o.visible=false; return } if(o.material.isMeshToonMaterial){ const e=o.material; o.userData.toon=e; o.material=mat(e.color,e.map,e.vertexColors); o.receiveShadow=true } const e=o.userData.toon; if(e){ o.material.color.copy(e.color); if(o.material.map!==e.map){ o.material.map=e.map; o.material.needsUpdate=true } } })
  const kisE=kay.kis
  const golge=new T.Mesh(new T.CircleGeometry(.85,28),new T.MeshBasicMaterial({color:'#310633',transparent:true,opacity:.34,depthWrite:false})); golge.rotation.x=-PI/2; golge.renderOrder=3
  let cep=false, yz=-1; tak(0)
  function gor(K){ istenen=DOSYA[K.kisi]?K.kisi:0; if(KISI[istenen]) tak(istenen); else { const n=istenen; kisiAl(n).then(()=>{ if(istenen===n&&KISI[n]) tak(n) }) } const r=TAKIM[K.takim|0]?.[1]||TAKIM[0][1]; for(const a in r) M[a]?.color.set(r[a]); { const e=TAKIM[K.takim|0]?.[2]||TAKIM[0][2]||[0]; DU.uDn.value=e[0]; [1,2,3].forEach(i=>DU['uR'+(i+1)].value.set(e[i]||'#fff')) } kay.sec(K); kayCiz() }
  // ---- Poz: kalça, ayak ve eller kaykay ekseninde gelir; oyuncağın ölçüsüne çevrilir, gerisini eklem hesabı bulur
  const mp={}, mq={}, R={}; for(const a in D0){ mp[a]=V(); mq[a]=Q(); R[a]=Q() }
  const q1=Q(), q2=Q(), qT=Q(), QG=Q(), E=new T.Euler(0,0,0,'YXZ'), a1=V(), a2=V(), bak=V(), yan=V(), ust=V(), he=V(), di=V(), po=V(), eski=V(), hy=V(), ay=[V(),V()], fr=new T.Matrix4(), fx=V(), fy=V(), fz=V()
  // kemiği model yönüyle koy: r, dinlenme duruşuna göre dönüş
  function koy(ad,r){ const d=D0[ad], u=d.ust, k=KE[ad]; R[ad].copy(r); mq[ad].copy(r).multiply(d.q); if(u){ mp[ad].copy(d.p).sub(D0[u].p).multiplyScalar(OL).applyQuaternion(R[u]).add(mp[u]); k.quaternion.copy(q1.copy(mq[u]).invert()).multiply(mq[ad]) } else k.quaternion.copy(mq[ad]) }
  const yer=(ad,u,out)=>out.copy(D0[ad].p).sub(D0[u].p).multiplyScalar(OL).applyQuaternion(R[u]).add(mp[u])
  const cizgi=(ad,ustu,hedef)=>{ he.copy(UZUV[ad]).applyQuaternion(R[ustu]); q2.setFromUnitVectors(he,hedef).multiply(R[ustu]); koy(ad,q2) }
  const DIZY=[null,null], dq=V(); let KD=1/60, cek=0, ilkP=1; const DON=()=>13*KD
  function eklem(a,b,l1,l2,p,diz,uc,no=-1){ di.subVectors(b,a); const d=min(max(di.length(),abs(l1-l2)*1.35),(l1+l2)*.996); di.normalize(); const c=(l1*l1+d*d-l2*l2)/(2*d), h=Math.sqrt(max(0,l1*l1-c*c)); po.copy(p).addScaledVector(di,-p.dot(di)).normalize(); if(no>=0){ const e=DIZY[no]; if(!e) DIZY[no]=po.clone(); else { e.addScaledVector(di,-e.dot(di)); if(e.lengthSq()>.02){ e.normalize(); dq.crossVectors(e,po); const f=Math.atan2(dq.dot(di),e.dot(po)); if(abs(f)>DON()) po.copy(e).applyAxisAngle(di,Math.sign(f)*DON()) } e.copy(po) } } diz.copy(a).addScaledVector(di,c).addScaledVector(po,h); uc.copy(a).addScaledVector(di,d) }
  // Kavrama: avuç içi tutulan yere değer, parmaklar arkasına kıvrılır. y: değme noktası, u: parmak yönü, n: avucun baktığı yön
  // Boştaki el: bilek biraz düşer, parmaklar avuca doğru doğal kıvrılır
  function gevsek(t,k){ kz.copy(KIV[t]).applyQuaternion(R['onkol'+t]); koy('el'+t,q2.setFromAxisAngle(kz,max(-.05,.05+.1*k)).multiply(R['onkol'+t])); koy('parmak'+t,kq2.setFromAxisAngle(kz,max(.2,.44+.2*k)).multiply(R['el'+t])) }
  const kx=V(), ky=V(), kz=V(), kq=Q(), kq2=Q()
  function kavra(t,g){ ky.copy(g.n).normalize(); kx.copy(g.u).addScaledVector(ky,-g.u.dot(ky)).normalize(); kz.crossVectors(kx,ky); kq.setFromRotationMatrix(fr.makeBasis(kx,ky,kz)).multiply(AV[t]); koy('el'+t,q2.copy(R['onkol'+t]).slerp(kq,g.g)); kq2.setFromAxisAngle(kz,(g.k??1.25)*g.g).multiply(R['el'+t]); koy('parmak'+t,kq2) }
  // Gövde katıdır: dirsek, ön kol, bilek ve parmak uçları göğsün, karnın, uylukların ve başın dışında kalır.
  // Ölçüler modelin kendisinden alındı. Her deneme kolu biraz dışarı iter, dört denemede oturur.
  const cp=V(), cq=V(), ca=V(), cn=V(), it1=V(), CQ=Q()
  function silindir(p,r,ad,s,rx,rz,y0,y1){ cq.subVectors(p,mp[ad]).applyQuaternion(CQ.copy(R[ad]).invert()); const y=cq.y/OL+D0[ad].p.y; if(y<y0||y>y1) return; const a=rx*OL+r, b=rz*OL+r, e=hypot(cq.x/a,cq.z/b); if(e>=1) return
    const w=min(1,min(y-y0,y1-y)/.05); if(e<.12){ cn.set(s*(a-abs(cq.x)),0,0) } else { cn.set(cq.x+s*1.3*a*(1-e),0,cq.z); const l=hypot(cn.x/a,cn.z/b); cn.multiplyScalar(1/l).sub(cq); cn.y=0 } it1.addScaledVector(cn.applyQuaternion(R[ad]),w) }
  function kapsul(p,r,a,b,rk){ ca.subVectors(b,a); const t=max(0,min(1,cq.subVectors(p,a).dot(ca)/ca.lengthSq())); cn.copy(p).sub(a).addScaledVector(ca,-t); const l=cn.length(), g=rk*OL+r-l; if(g>0) it1.addScaledVector(cn,g/(l||1)) }
  function bas3(p,r){ cq.subVectors(p,mp.kafa).applyQuaternion(CQ.copy(R.kafa).invert()); cq.y-=.25*OL; cq.z+=.08*OL; const a=.31*OL+r,b=.28*OL+r,c=.34*OL+r, e=Math.sqrt((cq.x/a)**2+(cq.y/b)**2+(cq.z/c)**2); if(e<1&&e>.05) it1.addScaledVector(cn.copy(cq).multiplyScalar(1/e-1).applyQuaternion(R.kafa),1) }
  function engel(p,r,s){ const G=GOVDE[kisi]||GOVDE[0]; silindir(p,r,'gogus',s,G[0],G[1],.05,.60); silindir(p,r,'kok',s,G[2],G[3],-.26-G[5],.09); for(const t of ['L','R']){ kapsul(p,r,mp['uyluk'+t],mp['baldir'+t],G[4]); kapsul(p,r,mp['baldir'+t],mp['ayak'+t],.125) } bas3(p,r) }
  const diz=V(), uc=V()
  const AYK=[V(),V()]; function poz({kalca,ayaklar:ayaklar0,eller,don=-1.35,kalcaDon=don,egil=0,yat=0,bas=1.15,basX=0,basZ=0,ayakD,ayakE=0,ayakY=0,ayakP=0,kolSerbest=false,kolDenge=1,tutus}){
    QG.setFromEuler(E.set(egil,don,yat)); bak.set(0,0,1).applyQuaternion(QG); yan.set(1,0,0).applyQuaternion(QG); ust.copy(UST).applyQuaternion(QG)
    q2.setFromEuler(E.set(0,kalcaDon,0)).slerp(QG,.32)
    // tabanlar tahtaya yapışık: gövde yatarken ya da kuyruk basarken ayak tahtanın açısını alır
    const ayaklar=[0,1].map(i=>{ const v=AYK[i].copy(ayaklar0[i]), w=yum(.08,.36,v.y); v.z*=1-.16*w; v.y+=ALC*(1-w); return v })
    const ayakQ=(i,q)=>q.setFromEuler(E.set(i?ayakE:0,ayakD?ayakD[i]:i?-1.42:-1.08,0)).premultiply(qT.setFromEuler(E.set(ayakP,0,ayakY)))
    // ayak: taban yeri aynen korunur, bilek oradan bulunur
    for(const i of [0,1]){ ayakQ(i,q1); ay[i].copy(BILEK).applyQuaternion(q1).add(ayaklar[i]) }
    // kalça: eski uzun bacaktan oyuncağın kısa bacağına oranlanır, ayaklar yetişmiyorsa alçalır
    const u=D0.kok.p, k=mp.kok.set(kalca.x,TU+BILEK.y+(kalca.y-.27-TU)*HR,kalca.z), al=(L1+L2)*.985
    koy('kok',q2)
    KD=API.dt||1/60; const ky0=k.y; for(let n=0;n<2;n++) for(const i of [0,1]){ const ag=1-yum(.02,.42,ayaklar[i].y-min(ayaklar[0].y,ayaklar[1].y)); if(ag<=0) continue; yer(i?'uylukR':'uylukL','kok',a1); const h=hypot(a1.x-ay[i].x,a1.z-ay[i].z), t=ay[i].y+Math.sqrt(max(.01,al*al-h*h)); if(a1.y>t) k.y-=(a1.y-t)*ag }
    { const h=ky0-k.y; cek=ilkP?h:cek+(h-cek)*(1-Math.exp(-(h>cek?20:13)*KD)); ilkP=0; k.y=ky0-cek } // uzanan ayak için inip kalkma yumuşak
    for(const i of [0,1]){ yer(i?'uylukR':'uylukL','kok',a1); const m=ay[i].y+.11; if(a1.y<m) k.y+=m-a1.y }
    KE.kok.position.copy(k).divideScalar(OL)
    q1.copy(R.kok).slerp(QG,.55); koy('govde',q2.copy(q1)); R.gogus.copy(QG)
    // tahtaya uzanan el: gövde hedefe doğru kendiliğinden eğilir
    let uzan=0; for(const i of [0,1]) uzan=max(uzan,yum(kalca.y-.42,kalca.y-.75,eller[i].y))
    koy('gogus',q2.copy(QG)); if(uzan>.01) for(let n=0;n<4;n++) for(const i of [0,1]){ const w=yum(kalca.y-.42,kalca.y-.75,eller[i].y); if(w<.01) continue; yer(i?'kolR':'kolL','gogus',a1); a2.subVectors(eller[i],a1); const f=a2.length()-(K1+K2)*1.12; if(f<=0) continue; di.subVectors(a1,mp.gogus); po.crossVectors(di,a2); const l=po.length(); if(l<1e-4) continue; q1.setFromAxisAngle(po.divideScalar(l),min(.35,f/di.length()*.8)*w); q2.copy(q1).multiply(R.gogus); koy('gogus',q2) }
    koy('kafa',q2.copy(QG).multiply(q1.setFromEuler(E.set(basX-egil*.8,bas,basZ-yat*.7)))); for(const t of ['gozL','gozR','gozaL','gozaR']) if(KE[t]) koy(t,R.kafa)
    for(const i of [0,1]){ const t=i?'R':'L', s=i?-1:1
      yer('uyluk'+t,'kok',a1); a2.copy(bak).addScaledVector(yan,s*(.6+.9*cos(don)**2)); { const tk=1-yum(.42,.86,a1.distanceTo(ay[i])/(L1+L2)); a2.addScaledVector(yan,-s*.55*tk); a2.y=max(a2.y,-.2)+.85*tk } eklem(a1,ay[i],L1,L2,a2,diz,uc,i)
      hy.copy(po); for(const [ad,p,q] of [['uyluk',a1,diz],['baldir',diz,uc]]){ he.subVectors(q,p); q2.setFromRotationMatrix(cerceve(he,hy,fr,fx,fz,fy)).multiply(UZUV[ad+t]); koy(ad+t,q2) }
      koy('ayak'+t,ayakQ(i,q2)) }
    for(const i of [0,1]){ const t=i?'R':'L', s=i?-1:1
      // el: serbestken omuza göre oranlanır, tutarken gerçek yerine gider
      yer('kol'+t,'gogus',a1); eski.copy(kalca).addScaledVector(ust,.515).addScaledVector(yan,s*.255); a2.subVectors(eller[i],eski).multiplyScalar(.9); { const on=a2.dot(bak); a2.addScaledVector(yan,s*.20).addScaledVector(bak,on>0?-.30*on:0) } a2.add(a1); const g=max(kolSerbest?1:0,yum(kalca.y-.42,kalca.y-.75,eller[i].y)); if(g>0){ he.subVectors(eller[i],a1); const l=he.length(); he.multiplyScalar(max(0,l-.13)/(l||1)).add(a1); a2.lerp(he,g) }
      he.copy(bak).multiplyScalar(-.84+.21*kolDenge).addScaledVector(yan,s*(.2+.2*kolDenge)).addScaledVector(ust,-.3-.2*kolDenge); const tk=tutus?.[i]; if(tk?.g>.01){ ky.copy(tk.n).normalize(); a2.lerp(kz.copy(tk.y).addScaledVector(tk.u,-EB*.92).addScaledVector(ky,-.075),tk.g) } if(!kolSerbest&&!(tk?.g>.01)){ di.subVectors(a2,a1); const l=di.length(), u=(K1+K2)*.93; if(l>u) a2.copy(a1).addScaledVector(di,u/l) } const tg=tk?.g>.01?tk.g:0, kp=KPOL[i].copy(he).normalize(), hd=KHED[i].copy(a2); if(!tg&&!kolSerbest){ const en=(K1+K2)*.66, l=di.subVectors(hd,a1).length(); if(l<en){ const e=1-l/en; di.addScaledVector(yan,s*.9*e*en).addScaledVector(ust,-.8*e*en); hd.copy(a1).addScaledVector(di,(en*.35+l*.65+en*.3*(1-e))/di.length()); di.subVectors(hd,a1); if(di.length()<en*.9) hd.copy(a1).addScaledVector(di,en*.9/di.length()) } } if(!tg){ cq.subVectors(hd,mp.gogus).applyQuaternion(CQ.copy(R.gogus).invert()); const y=cq.y/OL, on=max(0,cq.z/OL-.16), arka=max(0,-cq.z/OL-.1), en=(.25+(GEN[kisi]||0)+.09*yum(.75,.35,y)-min(.17,on*.8)-min(.05,arka*.3))*OL, u=en-s*cq.x; if(u>0&&y<.8) hd.addScaledVector(cn.set(s,0,0).applyQuaternion(R.gogus),u*yum(.8,.6,y)) }
      for(let n=0;;n++){ hy.copy(hd); eklem(a1,hy,K1,K2,kp,diz,uc)
        cizgi('kol'+t,'gogus',ay2.subVectors(diz,a1).normalize()); cizgi('onkol'+t,'kol'+t,ay2.subVectors(uc,diz).normalize()); if(tg) kavra(t,tk); else gevsek(t,(i?.8:.3)-6*yum(-.05,.25,uc.y-diz.y))
        if(n>=5||API.serbest) break
        // dirsek içerideyse kolun açısı, el içerideyse hedefi dışarı kayar
        it1.set(0,0,0); engel(diz,.075,s); engel(cp.lerpVectors(diz,uc,.5),.07,s); const e1=it1.lengthSq(); if(e1>1e-6) kp.addScaledVector(it1,3.2).normalize()
        const el=V0.copy(it1).multiplyScalar(.35); it1.set(0,0,0); engel(uc,.085,s); engel(mp['parmak'+t],.12,s); engel(cp.set(0,0,0).copy(UZUV['el'+t]).applyQuaternion(R['parmak'+t]).multiplyScalar(UCU).add(mp['parmak'+t]),.07,s); const e2=it1.lengthSq()
        if(e1<4e-6&&e2<4e-6) break; el.add(it1.multiplyScalar(.62)); if(el.length()>.35) el.setLength(.35); hd.addScaledVector(el,1-tg) } } kumas() }
  const V0=V(), KPOL=[V(),V()], KHED=[V(),V()]
  const ay2=V()
  // Kumaşın yayı dünya ekseninde çözülür, sonra gövdenin kendi eksenine çevrilir
  const YAY=[['gogus','uS',16,.30,.0036,.0030,.055,.085],['kok','uP',19,.34,.0030,.0022,.03,.06]].map(([k,u,w,z,s,a,d,m])=>({k,u,w,z,s,a,d,m,p:V(),v:V(),o:V(),h:V(),ilk:1})), yp=V(), yv=V(), yh=V(), yq=Q(); let yt=0
  const yv0=V()
  function carp(){ yv0.copy(UST).applyQuaternion(R.gogus); for(const i of [0,1]){ const t=i?'R':'L', a=SU.uC.value[i].copy(mp['uyluk'+t]).divideScalar(OL), b=SU.uD.value[i].copy(mp['baldir'+t]).divideScalar(OL), n=SU.uN.value[i]; yp.subVectors(b,a).normalize(); n.set(0,.8,1).applyQuaternion(R.gogus); n.addScaledVector(yp,-n.dot(yp)).normalize(); } }
  function kumas(){ carp(); const t=performance.now()/1000, dt=min(.034,t-yt); yt=t; if(dt<=.0005) return
    for(const y of YAY){ yp.copy(mp[y.k]).applyQuaternion(kok.quaternion).add(kok.position); yv.subVectors(yp,y.p).divideScalar(dt); y.p.copy(yp); if(y.ilk||yv.length()>70){ y.ilk=0; y.v.set(0,0,0); y.o.set(0,0,0); y.h.set(0,0,0); continue }
      yv.lerp(y.v,Math.exp(-28*dt)); yh.subVectors(yv,y.v).divideScalar(dt); y.v.copy(yv); yq.copy(kok.quaternion).multiply(R[y.k]); yp.copy(UST).applyQuaternion(yq).sub(UST).multiplyScalar(y.d).addScaledVector(yv,-y.s)
      const n=2, h=dt/n; for(let i=0;i<n;i++){ y.h.addScaledVector(yp,y.w*y.w*h).addScaledVector(y.o,-y.w*y.w*h).addScaledVector(yh,-y.a*8*h).multiplyScalar(Math.exp(-2*y.z*y.w*h)); y.o.addScaledVector(y.h,h) }
      if(y.o.length()>y.m) y.o.setLength(y.m); SU[y.u].value.copy(y.o).applyQuaternion(yq.invert()) } }
  const GOZ=[[1,1],[1.22,1.25],[1.25,.22]]
  const API={dt:0,hazirMi:()=>kisi===istenen,hazirla:()=>true,giysi:()=>{},cepli:()=>cep,cep:k=>{ cep=k },kumas,salin:SU,kok,ic,tahta,kay:kay.g,ustu:kay.govde,uc:kay.uc,kis:k=>{ kisE(k); kayCiz() },golge,poz,gor,KE,yuzS:(k,ac=1)=>{ k|=0; const q=k*9+Math.round(ac*8); if(q===yz) return; yz=q; for(const t of ['gozL','gozR']) KE[t].scale.set(GOZ[k][0]*(1+(1-ac)*.08),max(.08,GOZ[k][1]*ac),1) }}; return API
}
