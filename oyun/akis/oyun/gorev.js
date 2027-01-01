// Görev zinciri: ev uyuyor. Her parkurun başında bir bekçi uyuklar; o parkurun numarasını yapınca uyanır.
// On ikisi de uyanınca son görev açılır. Görevler sırayla gösterilir ama hangisini önce yaparsan o sayılır.
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {H,PARKURLAR,SLALOM,BEKCI} from './arazi.js'
import {cel,K2} from '../tema.js'
import {KAT} from '../kat.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {bekciYukle,gezSevin} from '../k2ev.js'
const {sin,cos,abs,hypot,min,max,PI,atan2,exp}=Math
const alan=(...a)=>{ const L=PARKURLAR.filter(p=>a.includes(p.ad)); return (x,z,pay=1)=>L.some(p=>p.s(x,z)<pay) }
// yap(o): o = {ol:olay adları, D, dt, in:havalandığı yer, uc:havada geçen yol, S:görevin kendi defteri}. Bitince true, sayı dönerse ilerleme.
const kay=(ad,yol)=>o=>{ const r=o.D.ray; if(!r||r.r.n!==ad) return o.S.y=0; o.S.y=(o.S.y||0)+hypot(o.D.x-o.px,o.D.z-o.pz); return o.S.y>=yol||min(.99,o.S.y/yol) }
const teker=(ad,yol)=>{ const i=alan(ad); return o=>{ const D=o.D; if(!D.tek||!D.yer||!i(D.x,D.z,2)) return D.yer&&!i(D.x,D.z,2)?o.S.y=0:min(.99,(o.S.y||0)/yol); o.S.y=(o.S.y||0)+hypot(D.x-o.px,D.z-o.pz); return o.S.y>=yol||min(.99,o.S.y/yol) } }
const FL=/flip|burgu|shove|^\d+$|varial|döndür/i
export const GOREV=[
 {ad:'Kambur demir',soz:'Kapı yanındaki kambur demirin üstünden kay',yap:kay('Kapı demiri',34)},
 {ad:'Armut atlayışı',soz:'Turuncu rampadan armut koltuğun üstüne uç',yap:(i=>o=>o.indi&&i(o.in.x,o.in.z,3)&&o.uc>17)(alan('Armut atlayışı'))},
 {ad:'Dil masası',soz:['Kapının önündeki alçak dil masasına çık, üstünde C’ye basılı tut','Kapının önündeki alçak dil masasına çık, üstünde Zıpla’yı aşağı kaydırıp tut'],yap:teker('Dil masası',9)},
 {ad:'Yatak sırtı',soz:'Yatak odasındaki sırttan atla, havada tahtayı çevir',yap:(i=>o=>o.ol.some(a=>FL.test(a))&&i(o.in.x,o.in.z,4))(alan('Yatak sırtı'))},
 {ad:'Basamak',soz:'Yatağın önündeki basamağa çık, çevirerek in',yap:(i=>o=>o.ol.some(a=>FL.test(a))&&i(o.in.x,o.in.z,1))(alan('Basamak'))},
 {ad:'Kademeli iniş',soz:'Pencere altındaki kademeli demirden aşağı kay',yap:kay('Rampa demiri',36)},
 {ad:'Pencere sırtı',soz:'Bahçedeki sırttan atla, havada tahtayı tut',yap:(i=>o=>{ if(o.D.tut&&!o.D.yer&&i(o.in.x,o.in.z,4)) o.S.t=1; if(o.indi){ const t=o.S.t; o.S.t=0; return !!t&&!o.D.dus } return 0 })(alan('Pencere sırtı'))},
 {ad:'Çifte atlama',soz:'Rampadan karşı rampaya uç',yap:((a,b)=>o=>o.indi&&!o.D.dus&&(a(o.in.x,o.in.z,3)&&b(o.D.x,o.D.z,1.5)||b(o.in.x,o.in.z,3)&&a(o.D.x,o.D.z,1.5))&&o.uc>12)(alan('Çifte atlama'),alan('Çifte atlama inişi'))},
 {ad:'Göl masası',soz:['Havuzun yanındaki uzun masaya çık, üstünde C’ye basılı tut','Havuzun yanındaki uzun masaya çık, üstünde Zıpla’yı aşağı kaydırıp tut'],yap:teker('Göl masası',12)},
 {ad:'Yarım boru',soz:'İki sırtın arasında çıkmadan 3 kez havalan',say:3,yap:o=>{ const D=o.D; if(D.x<162||D.x>210||D.z<188||D.z>239) return o.S.n=0; if(o.indi&&o.hav>.28) o.S.n=(o.S.n||0)+1; return o.S.n>=3||(o.S.n||0)/3 }},
 {ad:'Boynuz slalomu',soz:'Boynuzların arasından bir sağdan bir soldan geç',say:5,yap:o=>{ const D=o.D,S=o.S; S.n??=0; SLALOM.forEach(([x,z],i)=>{ if((D.x-x)*(o.px-x)<=0&&D.x!==o.px&&abs(D.z-z)<13){ const y=Math.sign(D.z-z), g=Math.sign(D.x-o.px); if(S.n&&i===S.i+S.g&&y===-S.y&&g===S.g) S.n++; else S.n=1; S.i=i; S.y=y; S.g=g; S.t=0 } }); S.t=(S.t||0)+o.dt; if(S.t>5) S.n=0; return S.n>=5||S.n/5 }},
 {ad:'Kademe demiri',soz:'Bahçedeki iki kademeli demirden aşağı kay',yap:kay('Kademe demiri',34)},
 {ad:'Bütün ev ayakta',soz:'Hepsi seni izliyor: 5 numarayı düşmeden tek komboda bağla',say:5,son:1,yap:o=>o.kombo>=5||min(.99,(o.D.num.length)/5)}]
// Ok, görevin yapılacağı yerin üstünde durur (bekçinin değil): [x, z, yükseklik payı]
const HEDEF=[[-172,-22,9],[-58,-124,9],[-148,-36,8],[133,-125,10],[66,-104,9],[172,-28,16],[124,34,10],[130,149,10],[-174,226,8],[186,213,8],[-130,142,16],[14,171,9]]
if(KAT){ // üç katlı evde kalkan iki parkurun yerine üst katların görevleri
  GOREV[1]={ad:'Yamaç demiri',soz:'Birinci terastan ikinciye inen demirden kay',yap:kay('Yamaç demiri',34)}; HEDEF[1]=[-140,-206,38]
  GOREV[3]={ad:'Uzun duvar',soz:'Yatak odasının üst güvertesine çık, uzun duvarın demirinden kay',yap:kay('Uzun duvar demiri',36)}; HEDEF[3]=[155,-186,41]; HEDEF[0]=[-172,-22,9] }
const RN=['#d98a24','#8f6bc4','#3f9c8c','#d9484f','#4f74c4','#e07a2c']
const boya=(g,r)=>{ const c=new T.Color(r),n=g.attributes.position.count,a=new Float32Array(n*3); for(let i=0;i<n;i++) c.toArray(a,i*3); g.setAttribute('color',new T.BufferAttribute(a,3)); g.deleteAttribute('uv'); return g.index?g.toNonIndexed():g }
const top=(r,sx,sy,sz,x,y,z,renk,rz=0)=>boya(new T.SphereGeometry(r,20,14).scale(sx,sy,sz).rotateZ(rz).translate(x,y,z),renk)
export function gorevKur({sahne,KAYIT,kaydet,D,cal,$}){
  const M=cel({ad:'bekci',koseRenk:true,desen:K2?'isl=.45; pr=.35; sss=.35;':''}), K=[], bit=new Set((KAYIT.gorev||[]).filter(a=>GOREV.some(g=>g.ad===a)))
  BEKCI.forEach(([x,z,yon],i)=>{ const r=RN[i%6], k=new T.Color(r).multiplyScalar(.72), g=new T.Group(), ic=new T.Group(); g.position.set(x,H(x,z),z); g.rotation.y=yon; g.add(ic)
    const L=[top(3.6,1.08,1,.95,0,3.6,0,r),top(2.5,1,.95,.5,0,3.0,2.1,new T.Color(r).lerp(new T.Color('#fff2dc'),.45))]
    for(const s of[-1,1]) L.push(top(1,.62,1.5,.62,s*1.9,7.2,0,'#f3e3c4',-s*.35),top(1.15,1.15,.7,1.4,s*1.7,.6,1.1,k),top(.9,.6,1.5,.7,s*3.9,3.2,.6,r,s*.5),top(1.28,1,1,.62,s*1.36,4.9,2.65,'#fffaf0'),top(.62,1,1.1,.5,s*1.24,4.85,3.28,'#1d1024'),top(.2,1,1,.6,s*1.24+.2,5.1,3.55,'#ffffff'),top(.32,.8,1.1,.6,s*.62,2.95,3.38,'#fffaf0'))
    const b=new T.Mesh(mergeGeometries(L),M), kap=new T.Group(); b.castShadow=b.receiveShadow=true; const kl=[]
    for(const s of[-1,1]){ const u=new T.Group(); u.position.set(s*1.36,4.9,2.65); const c=new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:9},(_,q)=>{ const a=(q/8-.5)*2.3; return new T.Vector3(1.36*sin(a),-.18-.42*cos(a),.98*cos(a)) })),16,.09,6); u.add(new T.Mesh(mergeGeometries([top(1.38,1,1,.72,0,0,.04,new T.Color(r).multiplyScalar(.9)),boya(c,'#2a1022')]),M)); kap.add(u); kl.push(u) }
    ic.add(b,kap); sahne.add(g); const q={g,ic,kl,b,kap,ac:bit.has(GOREV[i].ad)?1:0,zip:0,f:i*1.7}; K.push(q) })
  if(K2) bekciYukle(new GLTFLoader(),RN).then(L=>K.forEach((q,i)=>{ q.ic.remove(q.b,q.kap); q.kl.length=0; q.md=L[i%6].map(o=>{ const m=o.clone(); q.ic.add(m); return m }) })).catch(e=>console.warn('bekçi modeli yok',e.message))
  // hedefin üstünde zıplayan işaret: sprey boyayla atılmış ok; kameraya döner. Uyku harfleri de aynı elden
  const sprey=(w,h,ciz)=>{ const c=document.createElement('canvas'); c.width=w; c.height=h; const x=c.getContext('2d'); x.lineJoin=x.lineCap='round'; ciz(x); const t=new T.CanvasTexture(c); t.colorSpace=T.SRGBColorSpace; t.anisotropy=8; return new T.MeshBasicMaterial({map:t,alphaTest:.35,side:T.DoubleSide,fog:false,name:'sprey'}) }
  const harf=(x,yol,[dolgu,parlak,golge],k)=>{ const kon=(r,w,dx=0,dy=0)=>{ x.save(); x.translate(dx,dy); x.beginPath(); yol(x); x.closePath(); x.strokeStyle=x.fillStyle=r; x.lineWidth=w; x.stroke(); x.fill(); x.restore() }; kon('#fff3d6',k*2.5,k*.35,k*.35); kon('#1d0a22',k*1.55); for(let i=6;i>0;i--) kon('#1d0a22',k*1.3,i*k*.12,i*k*.12); kon(golge,k*.45,k*.42,k*.42); kon('#1d0a22',k*.75); x.save(); x.beginPath(); yol(x); x.closePath(); x.fillStyle=dolgu; x.fill(); x.clip(); const g=x.createLinearGradient(0,x.canvas.height*.15,0,x.canvas.height*.75); g.addColorStop(0,parlak); g.addColorStop(.55,dolgu); x.fillStyle=g; x.fillRect(0,0,x.canvas.width,x.canvas.height); x.restore() }
  const okYol=x=>{ x.moveTo(172,84); x.lineTo(330,66); x.lineTo(338,268); x.lineTo(438,254); x.quadraticCurveTo(350,392,262,474); x.quadraticCurveTo(168,396,74,276); x.lineTo(180,276) }
  const okM=K2?sprey(512,640,x=>{ x.translate(0,44); harf(x,okYol,['#f0563c','#ffc53a','#2fb0a4'],34); x.fillStyle='#fff8e6'; x.beginPath(); x.ellipse(206,150,11,46,.04,0,7); x.ellipse(209,232,10,13,0,0,7); x.fill(); x.strokeStyle='#1d0a22'; x.fillStyle='#fff8e6'; x.lineWidth=11; x.beginPath(); x.ellipse(262,306,50,40,0,0,7); x.fill(); x.stroke(); x.beginPath(); x.arc(262,318,17,0,7); x.fillStyle='#1d0a22'; x.fill(); for(const [a,b,h] of[[118,352,66],[392,350,48]]){ x.strokeStyle='#1d0a22'; x.lineWidth=24; x.beginPath(); x.moveTo(a,b-30); x.lineTo(a,b+h); x.stroke(); x.strokeStyle='#f0563c'; x.lineWidth=11; x.stroke() } }):null
  const ok=K2?new T.Mesh(new T.PlaneGeometry(6.4,8),okM):new T.Mesh(boya(new T.SphereGeometry(1,20,14).scale(1.5,2.5,1.5),'#ffd34d'),cel({ad:'isaret',koseRenk:true,desen:K2?'isl=.7; pr=.3; sss=.6;':''})); if(!K2) { const p=ok.geometry.attributes.position; for(let i=0;i<p.count;i++) if(p.getY(i)<0){ const u=1+p.getY(i)/2.5; p.setX(i,p.getX(i)*(.35+.65*u)); p.setZ(i,p.getZ(i)*(.35+.65*u)) } ok.geometry.computeVertexNormals() } ok.castShadow=!K2; sahne.add(ok)
  const o={ol:[],D,dt:0,in:{x:1e4,z:1e4},uc:0,hav:0,indi:false,kombo:0,px:D.x,pz:D.z}, DF=GOREV.map(()=>({})), IL=GOREV.map(()=>0); let pyer=true, sonY=-1, kapali=false, kutla=0
  const uyanan=()=>GOREV.filter(g=>!g.son&&bit.has(g.ad)).length, acik=g=>!bit.has(g.ad)&&(!g.son||uyanan()===12), simdi=()=>GOREV.findIndex(acik)
  const sesler=(L,s=.13)=>L.forEach((k,i)=>setTimeout(()=>cal(262*2**(k/12),.34,'triangle',s),i*85))
  function bitti(i){ const g=GOREV[i]; bit.add(g.ad); KAYIT.gorev=[...bit]; kaydet(); D.puan+=g.son?5000:750; if(K[i]){ K[i].zip=1.6; silkele(i) } if(g.son) kutla=9; sesler(g.son?[0,4,7,12,16,19,24]:[0,7,12,16]); notI=i; notS=g.son?['Bütün ev ayakta','Herkes seni izliyordu. +5000 puan']:[g.ad+' tamam','Bekçi uyandı. +750 puan']; not=3; sonY=-1 }
  let not=0, notI=0, notS=['','']
  const el=$('gorev'), eb=$('gorevAd'), es=$('gorevSoz'), ey=$('gorevOk'), ei=$('gorevIl'), ed=$('gorevDis'), DIS=GOREV.map(()=>ed.appendChild(document.createElement('i')))
  const disYaz=i=>DIS.forEach((d,k)=>{ d.classList.toggle('var',bit.has(GOREV[k].ad)); d.classList.toggle('simdi',k===i) })
  // uyuyan bekçinin üstünden süzülen Z'ler ve uyanınca silkelediği tüy topakları
  const zs=new T.Shape(); [[-.8,1],[.8,1],[.8,.55],[-.15,-.55],[.8,-.55],[.8,-1],[-.8,-1],[-.8,-.55],[.15,.55],[-.8,.55]].forEach(([x,y],i)=>i?zs.lineTo(x,y):zs.moveTo(x,y)); const zg=new T.ExtrudeGeometry(zs,{depth:.22,bevelEnabled:true,bevelThickness:.12,bevelSize:.12,bevelSegments:3}); zg.center()
  const zYol=x=>{ x.moveTo(52,58); x.lineTo(206,44); x.lineTo(200,104); x.lineTo(128,164); x.lineTo(206,158); x.lineTo(212,214); x.lineTo(46,218); x.lineTo(52,160); x.lineTo(122,104); x.lineTo(54,110) }, zGor=K2?new T.PlaneGeometry(3.1,3.1):zg
  const ZN=3, zm=new T.InstancedMesh(zGor,K2?sprey(256,256,x=>harf(x,zYol,['#8f5fd0','#d9b8ff','#2fb0a4'],15)):cel({ad:'zz',renk:'#7a55b5'}),K.length*ZN), TN=40, tg=new T.IcosahedronGeometry(1,2), tm=new T.InstancedMesh(tg,cel({ad:'topak',renk:'#ffffff',desen:K2?'pr=0.; sss=.5;':''}),TN), TP=Array.from({length:TN},()=>({o:0})), MX=new T.Matrix4(), QT=new T.Quaternion(), VT=new T.Vector3(), VS=new T.Vector3(), EU=new T.Euler(), YOK=new T.Matrix4().makeScale(0,0,0)
  { const p=tg.attributes.position; for(let i=0;i<p.count;i++){ const f=1+.16*sin(p.getX(i)*9)*sin(p.getY(i)*8+1)*sin(p.getZ(i)*9); p.setXYZ(i,p.getX(i)*f,p.getY(i)*f,p.getZ(i)*f) } tg.computeVertexNormals() }
  zm.frustumCulled=tm.frustumCulled=false; for(let i=0;i<TN;i++){ tm.setMatrixAt(i,YOK); tm.setColorAt(i,new T.Color('#fff')) } sahne.add(zm,tm); let ti=0, tv=false
  const silkele=i=>{ const p=K[i].g.position, r=new T.Color(RN[i%6]); for(let k=0;k<20;k++){ const a=k*2.4, v=3+4*Math.random(); TP[ti]={o:1.5,x:p.x+cos(a)*2.6,y:p.y+2.5+3*Math.random(),z:p.z+sin(a)*2.6,vx:cos(a)*v,vy:7+7*Math.random(),vz:sin(a)*v,b:.35+.5*Math.random(),d:Math.random()*6}; tm.setColorAt(ti,r.clone().lerp(new T.Color('#fff3d8'),k%4?.1:.75)); ti=(ti+1)%TN } tm.instanceColor.needsUpdate=true; tv=true }
  return {GOREV,bit,simdi,yer:i=>BEKCI[i],bekciler:()=>BEKCI.map(([x,z],i)=>({x,z,uyku:!bit.has(GOREV[i].ad)})),kapat:v=>{ kapali=v; ok.visible=!v; el.hidden=v },
    olay:ad=>o.ol.push(ad), kombo:n=>{ if(D.demo) return; o.kombo=n; if(n>1) gezSevin(D.x,D.z); for(const q of K) if(q.ac&&hypot(q.g.position.x-D.x,q.g.position.z-D.z)<45) q.zip=max(q.zip,.9) },
    sifir(){ bit.clear(); KAYIT.gorev=[]; kaydet(); for(const s of DF) for(const k in s) delete s[k] },
    adim(dt){ if(kapali||D.demo){ o.ol.length=0; o.px=D.x; o.pz=D.z; return } o.dt=dt; const hv=!D.yer&&!D.ray; if(hv&&pyer){ o.in={x:o.px,z:o.pz}; o.hav=0 } if(hv) o.hav+=dt; o.indi=!hv&&!pyer&&!D.dus; if(o.indi) o.uc=hypot(D.x-o.in.x,D.z-o.in.z); if(D.dus) for(const s of DF) for(const k in s) delete s[k]
      if(hypot(D.x-o.px,D.z-o.pz)<6) GOREV.forEach((g,i)=>{ if(!acik(g)) return; const r=(o.S=DF[i],g.yap(o)); if(r===true) bitti(i); else IL[i]=+r||0 }); pyer=!hv; o.ol.length=0; o.kombo=0; o.px=D.x; o.pz=D.z },
    kare(t,dt,kam){ if(!K.length) return; kutla=max(0,kutla-dt)
      for(const q of K){ const i=K.indexOf(q), u=bit.has(GOREV[i].ad)?1:0; q.ac+=(u-q.ac)*(1-exp(-7*dt)); q.zip=max(0,q.zip-dt); const z=q.zip>0||kutla>0?abs(sin(t*7+q.f)):0, n=q.ac>.5?sin(t*2.2+q.f)*.02:sin(t*1.25+q.f)*.045; q.ic.position.y=z*3.2; const s=1+n-(z&&z<.25?.12:0); q.ic.scale.set(1-(s-1)*.6,s,1-(s-1)*.6); q.ic.rotation.z=q.ac<.5?.07*sin(t*.6+q.f):0; if(q.md){ q.md[0].visible=q.ac<.5; q.md[1].visible=q.ac>=.5 } for(const e of q.kl){ e.rotation.x=-1.75*q.ac; e.scale.setScalar(1-.16*q.ac) }
        if(q.ac>.5){ let a=atan2(D.x-q.g.position.x,D.z-q.g.position.z)-q.g.rotation.y; a=atan2(sin(a),cos(a)); q.ic.rotation.y+=(max(-1.1,min(1.1,a))-q.ic.rotation.y)*(1-exp(-4*dt)) } }
      { const e=kam.matrixWorld.elements, yz=atan2(e[8],e[10]); K.forEach((q,i)=>{ const u=1-q.ac, p=q.g.position, yk=hypot(p.x-D.x,p.z-D.z)<120; for(let k=0;k<ZN;k++){ const f=(t*.3+k/ZN+i*.17)%1, s=yk?u*(.55+.85*f)*min(1,f*7)*min(1,(1-f)*5):0; if(s<.01) zm.setMatrixAt(i*ZN+k,YOK); else zm.setMatrixAt(i*ZN+k,MX.compose(VT.set(p.x+2.4+2.2*f+sin(f*7+i)*.7,p.y+7.5+7*f,p.z),QT.setFromEuler(EU.set(0,yz,-.18+.22*sin(f*6+k))),VS.setScalar(s))) } }); zm.instanceMatrix.needsUpdate=true }
      tm.visible=tv; if(tv){ tv=false; TP.forEach((q,i)=>{ if(q.o<=0){ if(q.o>-1){ q.o=-1; tm.setMatrixAt(i,YOK) } return } tv=true; q.o-=dt; q.vy-=20*dt; const s=exp(-2.2*dt); q.vx*=s; q.vz*=s; q.vy=max(q.vy,-5); q.x+=q.vx*dt; q.y+=q.vy*dt; q.z+=q.vz*dt; const yr=H(q.x,q.z)+q.b*.8; if(q.y<yr){ q.y=yr; q.vy*=-.35 } tm.setMatrixAt(i,MX.compose(VT.set(q.x,q.y,q.z),QT.setFromEuler(EU.set(q.d+t*2,q.d,0)),VS.setScalar(q.b*min(1,q.o*2.5)))) }); tm.instanceMatrix.needsUpdate=true }
      if(kapali) return; const i=simdi(); ok.visible=i>=0&&i<12; if(ok.visible){ const q=HEDEF[i], p={x:q[0],y:H(q[0],q[1])+q[2]-14.6+5,z:q[1]}; { const z=abs(sin(t*3.1)); ok.position.set(p.x,p.y+14.6+(K2?z*2.4:sin(t*2.4)*.8),p.z); if(K2){ const u=max(1,min(2.6,hypot(p.x-kam.position.x,p.z-kam.position.z)/85)), sq=z<.22?(.22-z)*.8:0; ok.scale.set(u*(1+sq),u*(1-sq),1); ok.position.y+=(u-1)*4; const e=kam.matrixWorld.elements; ok.rotation.set(0,atan2(e[8],e[10]),.07*sin(t*3.1)) } else ok.rotation.y=t*1.4 }
        let a=atan2(p.x-kam.position.x,p.z-kam.position.z); const e=kam.matrixWorld.elements; let b=atan2(-e[8],-e[10]); a=b-a; ey.style.transform=`rotate(${(a*180/PI).toFixed(0)}deg)` }
      ey.hidden=!ok.visible; if(not>0){ not-=dt; if(not<=0) sonY=-1 } const g=GOREV[i], n=g&&g.say?Math.floor(IL[i]*g.say+.01):0, y=not>0?1e4:i*100+n; if(g&&!(not>0)){ const v=IL[i]||0; ei.hidden=v<=0; ei.firstChild.style.width=(v*100).toFixed(0)+'%' }
      if(y!==sonY){ const yeni=sonY<0||Math.floor(sonY/100)!==Math.floor(y/100); sonY=y; disYaz(not>0?-1:i); el.classList.toggle('bitti',i<0); $('gorevSor').hidden=i<0||not>0; if(yeni){ el.classList.remove('gel'); void el.offsetWidth; el.classList.add('gel') }
        if(not>0){ ei.hidden=true; el.classList.add('oldu'); el.style.setProperty('--r',RN[notI%6]); [eb.textContent,es.textContent]=notS } else { el.classList.remove('oldu'); if(i>=0) el.style.setProperty('--r',RN[i%6]); eb.textContent=g?g.ad+(g.say?` ${n}/${g.say}`:''):'Ev senin'; es.textContent=g?Array.isArray(g.soz)?g.soz[document.documentElement.classList.contains('dokun')?1:0]:g.soz:'Bütün görevler bitti, keyfine bak.' } } },
    ozet:()=>[bit.size,GOREV.length]}
}
