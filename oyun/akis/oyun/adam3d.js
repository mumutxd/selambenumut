// Umut'un ilk karakteri 3D: diz ve dirsekleri bükülen iskelet, geriye savrulan saç, burnundaki gözlük, gümüş halka küpe.
// Her şey kaykay eksenindedir: +z gidiş yönü, gövde -x'e bakar (yan duruş).
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {PAL,TEN,METAL,altCiz,ilk,resimBek} from './stil.js'
import {P as P0,R,kutu,sil,top,halka,tuval as tuval0,boyali,cizgiM} from './oda.js'
// Ağır parçalar (yoğrulan yüzeyler, kumaş ve yüz resimleri) bir kez kurulur; ikinci karakter aynılarını paylaşır
const ONB=new Map(), YARIM=new Map(); let PK='a', PN=0, YAV=false, yi=0, ti=0, HAF=false; const bir=(k,f)=>{ let g=ONB.get(k); if(!g){ const a=PK,b=PN; PK=k; PN=0; g=f(); PK=a; PN=b; ONB.set(k,g) } return g }, tuval=(...a)=>bir('t'+ti++,()=>tuval0(...a))
// Küçük parçalar da sırasına göre bir kez hesaplanır; sonraki karakterler aynı yüzeyi kullanır
const P=(...a)=>bir(PK+'|'+PN++,()=>P0(...a)), mesh=l=>{ const g=bir(PK+'|'+PN++,()=>mergeGeometries(l)), m=new T.Mesh(g,boyali({vertexColors:true},true)); m.castShadow=m.receiveShadow=true; m.add(new T.Mesh(g,INCE)); return m }
const O={ince:true,canli:true}, {PI,sin,cos,max,min}=Math, V=(x,y,z)=>new T.Vector3(x,y,z), UST=V(0,1,0), S='#24082a', TIS='#2b0f30', PAN='#33123c', GUM='#dce6f4', Q=new T.Quaternion(), A1=V(), A2=V(), A3=V()
const INCE=cizgiM(.04), CIZGI=cizgiM(.038), KENAR=cizgiM(.092,'1.,.95,1.',{depthWrite:false}) // koyu kontur + ilk çizimdeki açık çıkartma kenarı
function giydir(m,kontur=true){ m.renderOrder=2; m.frustumCulled=false; for(const c of m.children) c.renderOrder=2; if(kontur){ const c=new T.Mesh(m.geometry,CIZGI); c.renderOrder=2; c.frustumCulled=false; m.add(c) } if(!HAF){ const k=new T.Mesh(m.geometry,KENAR); k.renderOrder=1; k.frustumCulled=false; m.add(k) } return m }
// ---- Kaykay: beş şekil; altı desenli, üstü desenin göründüğü zımpara. en: yarım genişlik oranı, kal: uçların kalkışı, t: -1 kuyruk, 1 burun
const uz=(t,a,k)=>max(0,(t-a)/(1-a))**k, SEKIL=[
 {w:.66,l:2.35,a:.68,r:.135,en:t=>Math.sqrt(1-uz(Math.abs(t),.7,2)),kal:t=>.24*uz(Math.abs(t),.62,1.5)},
 {w:.76,l:2.42,a:.7,r:.16,en:t=>t>0?Math.sqrt(1-uz(t,.05,2.6)):1-.3*uz(-t,.35,1.4)-.45*uz(-t,.9,2),kal:t=>t>0?.09*uz(t,.6,2):.24*uz(-t,.62,1.5)},
 {w:.84,l:2.3,a:.64,r:.165,en:t=>t>0?Math.sqrt(1-uz(t,.45,2.4)):1-.16*uz(-t,.2,1),kal:t=>t>0?.1*uz(t,.6,2):.22*uz(-t,.62,1.5),cat:.34},
 {w:.7,l:2.6,a:.92,r:.17,en:t=>max(0,cos(t*PI/2))**.42,kal:t=>.05*uz(Math.abs(t),.6,2)},
 {w:.58,l:1.98,a:.56,r:.17,en:t=>Math.sqrt(1-uz(Math.abs(t),.8,2.4)),kal:t=>t>0?.08*uz(t,.65,2):.22*uz(-t,.6,1.5)}]
const govdeG=no=>bir('B'+no,()=>{ const s=SEKIL[no], {w,l}=s, g=new T.BoxGeometry(w,.08,l,10,1,36), p=g.attributes.position; for(let i=0;i<p.count;i++){ const t=max(-1,min(1,p.getZ(i)/(l/2))), x=p.getX(i); p.setX(i,x*max(.14,s.en(t))); p.setY(i,p.getY(i)+s.kal(t)); if(s.cat&&t<-.55) p.setZ(i,p.getZ(i)+s.cat*(1-Math.abs(x)/(w/2))**1.3*((-t-.55)/.45)) } g.computeVertexNormals()
  const o=P(g,'#ffffff'), q=o.attributes.position, n=o.attributes.normal, u=new Float32Array(q.count*2); for(let i=0;i<q.count;i++){ const a=q.getX(i)/w+.5, y=n.getY(i); u[i*2]=Math.abs(y)<.35?.97:y>0?.005+a*.46:.475+a*.46; u[i*2+1]=q.getZ(i)/l+.5 } o.setAttribute('uv',new T.BufferAttribute(u,2)); return o })
// Zımpara: yırtılmış canavar ağzı ve iki göz; büyük, düz şekiller uzaktan da net kalır
const zimpara=(c,no)=>{ c.fillRect(0,0,480,1024); const r=['#ec5b50','#e84a8f','#f06a9c','#f2a51e','#f0563c','#8f5fd0','#2fb0a4','#2fc4d6','#ec5b6c','#a9cf2c','#f0563c','#b6d62e','#2fb4e0','#a56be6'][no]||'#f0563c'; c.save(); c.lineJoin='round'; c.translate(240,512)
  c.beginPath(); c.moveTo(-250,-96); for(let i=0;i<=8;i++) c.lineTo(-250+i*62.5,-96-(i%2?34:0)-40*sin(i/8*PI)); for(let i=8;i>=0;i--) c.lineTo(-250+i*62.5,150+(i%2?34:0)+46*sin(i/8*PI)); c.closePath(); c.fillStyle=r; c.fill(); c.beginPath(); c.moveTo(-250,-40); c.quadraticCurveTo(0,-112,250,-40); c.lineTo(250,96); c.quadraticCurveTo(0,190,-250,96); c.closePath(); c.fillStyle='#3a0d1c'; c.fill(); c.clip(); c.fillStyle='#fff3d6'
  for(let i=0;i<6;i++){ const x=-240+i*80, u=(x+40)/250, y=-104+64*u*u, k=i===1||i===4?112:78; c.beginPath(); c.moveTo(x+4,y-20); c.lineTo(x+76,y-20); if(k>100) c.lineTo(x+40,y+k); else { c.lineTo(x+72,y+k-16); c.quadraticCurveTo(x+40,y+k+8,x+8,y+k-16) } c.closePath(); c.fill(); const Y=166-64*u*u, q=i===0||i===5?92:60; c.beginPath(); c.moveTo(x+6,Y+20); c.lineTo(x+74,Y+20); if(q>80) c.lineTo(x+40,Y-q); else { c.lineTo(x+70,Y-q+14); c.quadraticCurveTo(x+40,Y-q-8,x+10,Y-q+14) } c.closePath(); c.fill() } c.restore()
  c.save(); c.translate(240,322); for(const e of [-1,1]){ c.beginPath(); c.arc(e*92,0,66,0,7); c.fillStyle='#fff3d6'; c.fill(); c.beginPath(); c.arc(e*84,12,30,0,7); c.fillStyle='#24082a'; c.fill(); c.beginPath(); c.arc(e*92,0,70,PI,2*PI); c.lineTo(e*92+70,-2+(e>0?-26:16)); c.lineTo(e*92-70,-2+(e>0?16:-26)); c.closePath(); c.fillStyle=r; c.fill() } c.restore(); c.fillStyle=r }
const desenCiz=(c,no,z=0)=>{ c.fillStyle='#fff2ff'; c.fillRect(0,0,1024,1024); c.save(); c.beginPath(); c.rect(486,0,480,1024); c.clip(); c.translate(486,0); altCiz(c,no); c.restore()
  c.save(); c.beginPath(); c.rect(0,0,480,1024); c.clip(); altCiz(c,no); c.fillStyle=z?PAL[z][1]:'#1c1720'; if(!/[?&]eski\b/.test(location.search)) zimpara(c,no); else { c.beginPath(); c.rect(-9,-9,498,1042); c.moveTo(-9,690); c.lineTo(489,560); c.lineTo(489,650); c.lineTo(-9,780); c.closePath(); c.moveTo(-9,810); c.lineTo(489,680); c.lineTo(489,712); c.lineTo(-9,842); c.closePath(); c.fill('evenodd'); } for(let i=0;i<5200;i++){ c.fillStyle=i%3?'rgba(255,255,255,.10)':'rgba(0,0,0,.22)'; c.fillRect(i*173.7%480,i*397.3%1024,2,2) }; c.fillStyle=GUM; for(const y of [190,250,774,834]) for(const x of [196,284]){ c.beginPath(); c.arc(x,y,9,0,7); c.fill() } c.restore()
  c.fillStyle=R.tahta; c.fillRect(966,0,58,1024) }
const desenT=(no,z=0)=>bir('D'+no+'_'+z,()=>{ const t=tuval0(1024,1024,c=>desenCiz(c,no,z)); t.anisotropy=16; return t })
resimBek(no=>{ for(let z=0;z<14;z++){ const t=ONB.get('D'+no+'_'+z); if(t){ desenCiz(t.image.getContext('2d'),no,z); t.needsUpdate=true } } }) // resim sonradan inince doku tazelenir
export function kaykayYap(){
  const g=new T.Group(), E=.13, govde=new T.Mesh(govdeG(0),boyali({map:desenT(0)},true)), ic=new T.Mesh(govde.geometry,INCE); govde.add(ic); giydir(govde,false); govde.castShadow=true
  const demir=[], teker=[], tekM=boyali({color:R.mercan},true), demM=boyali({color:'#ffffff'},true); let alt=null, no=-1
  const altYap=n=>bir('T'+n,()=>{ const s=SEKIL[n], y=-.335+s.r, x=s.w/2-.01, d=[], k=[]; for(const z of [-s.a,s.a]){ d.push(P(kutu(.2,-.03-y,.26),GUM,0,(y-.05)/2,z),P(sil(.045,.045,s.w+.06,10),GUM,0,y,z,0,0,PI/2)); for(const q of [-1,1]){ k.push(P(sil(s.r,s.r,.18,18),'#ffffff',q*x,y,z,0,0,PI/2)); d.push(P(sil(s.r*.46,s.r*.46,.2,12),R.krem,q*x,y,z,0,0,PI/2)) } } return [d,k].map(l=>mesh(l,O).geometry) })
  g.add(govde)
  function sec(K){ if(no!==K.tahta){ no=K.tahta; govde.geometry=govdeG(no); for(const c of govde.children) c.geometry=govde.geometry; if(alt) g.remove(...alt); const [d,k]=altYap(no); alt=[[d,demM],[k,tekM]].map(([q,m])=>{ const o=new T.Mesh(q,m); o.add(new T.Mesh(q,INCE)); return giydir(o,false) }); g.add(...alt); tek.splice(0,9,govde,...alt) }
    { const m=desenT(K.desen,K.zimpara||0); for(const e of [govde.material,govde.userData.toon]) if(e&&e.map!==m){ e.map=m; e.needsUpdate=true } } tekM.color.set(PAL[K.teker][1]); demM.color.set(METAL[K.truck??0][1]) }
  const tek=[govde]
  const uc=mesh([P(new T.CylinderGeometry(.03,.085,.24,12),'#ffffff',0,0,0,-PI/2+E)],O); uc.visible=false
  const sg=new T.BoxGeometry(.8,.09,3.3,10,1,30), q=sg.attributes.position; for(let i=0;i<q.count;i++){ const z=q.getZ(i), u=Math.abs(z)/1.65, k=u>.74?Math.sqrt(max(0,1-((u-.74)/.26)**2)):1-.13*cos(u/.74*PI/2); q.setX(i,q.getX(i)*max(.14,k)); if(u>.7) q.setY(i,q.getY(i)+((u-.7)/.3)**1.7*.34) } sg.computeVertexNormals()
  const su=sg.clone(); su.scale(.95,.3,.985); const kr=[P(sg,R.sari),P(su,R.mor,0,.05,0)]; for(const z of [-.62,.62]) kr.push(P(kutu(.5,.05,.42),R.cam,0,.085,z),P(kutu(.1,.34,.4),R.mercan,.24,.22,z,0,0,-.18),P(kutu(.52,.09,.12),R.pembe,0,.32,z+.1)); for(const z of [-1.12,1.12]) kr.push(P(sil(.15,.15,.03,5),R.sari,0,.085,z))
  const kar=giydir(mesh(kr,O),false), _=0; kar.position.y=-.03; kar.visible=false; g.add(kar); sec(ilk()); return {g,govde,uc,sec,kis:k=>{ for(const c of tek) c.visible=!k; kar.visible=k }}
}
