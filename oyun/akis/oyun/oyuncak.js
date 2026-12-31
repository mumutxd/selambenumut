// Oyuncak karakter: karakter.glb iskeletini sürer. Dışarıya eski adam3d.js ile aynı kapıyı açar (poz, gor, yuzS, tahta...),
// bu yüzden oyun, çok oyunculu kuklalar ve tekrar filmi aynı 48 sayıyla çalışır. Modeli kuran betikler: calisma/akis-oyunu/model
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {clone} from 'three/addons/utils/SkeletonUtils.js'
import {tuval} from './oda.js'
import {PAL,TEN,IRIS} from './stil.js'
import {kaykayYap} from './adam3d.js'
const glb=await new GLTFLoader().parseAsync(await new Response((await fetch(new URL('./karakter.glb.gz?v=17',import.meta.url))).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),'')
const OL=1.6, TU=.39, {PI,sin,cos,abs,max,min,hypot}=Math, V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), Q=()=>new T.Quaternion(), UST=V(0,1,0), yum=(a,b,q)=>{ const k=max(0,min(1,(q-a)/(b-a))); return k*k*(3-2*k) }
// ---- Dinlenme duruşu: her kemiğin model içindeki yeri ve yönü
glb.scene.updateMatrixWorld(true); const D0={}; glb.scene.traverse(o=>{ if(o.isBone){ const p=V(), q=Q(), s=V(); o.matrixWorld.decompose(p,q,s); D0[o.name]={p,q,ust:o.parent.isBone?o.parent.name:null} } })
const boy=(a,b)=>D0[a].p.distanceTo(D0[b].p), yon=(a,b)=>D0[b].p.clone().sub(D0[a].p).normalize()
const L1=boy('uylukL','baldirL')*OL, L2=boy('baldirL','ayakL')*OL, K1=boy('kolL','onkolL')*OL, K2=boy('onkolL','elL')*OL, TABAN=-.9526, BILEK=V(0,(D0.ayakL.p.y-TABAN)*OL,-.064*OL), YAN=D0.uylukL.p.x*OL
const cerceve=(d,p,M=new T.Matrix4(),x=V(),z=V(),y=V())=>{ y.copy(d).normalize(); x.crossVectors(y,p).normalize(); z.crossVectors(x,y); return M.makeBasis(x,y,z) }
const UZUV={}; for(const t of ['L','R']){ for(const [a,b] of [['uyluk','baldir'],['baldir','ayak']]) UZUV[a+t]=Q().setFromRotationMatrix(cerceve(yon(a+t,b+t),V(0,0,1))).invert(); for(const [a,b] of [['kol','onkol'],['onkol','el'],['el','parmak']]) UZUV[a+t]=yon(a+t,b+t) }
// ---- Işık: parlak yüzeylere yansıyacak küçük bir stüdyo
let cevre=null; export function cevreKur(ciz){ const s=new T.Scene(); s.background=new T.Color('#8f86a0'); const kutu=(r,k,x,y,z,a,b)=>{ const m=new T.Mesh(new T.PlaneGeometry(a,b),new T.MeshBasicMaterial({color:new T.Color(r).multiplyScalar(k),side:T.DoubleSide})); m.position.set(x,y,z); m.lookAt(0,0,0); s.add(m) }; kutu('#fff4e2',7,3,6,4,4,3); kutu('#cfe0ff',3,-6,2,2,2,5); kutu('#ffd2b0',2,5,1,-5,3,4); kutu('#5a3f38',1,0,-5,0,12,12); const p=new T.PMREMGenerator(ciz); cevre=p.fromScene(s,.04).texture; p.dispose(); for(const m of malzeme) m.envMap=cevre, m.needsUpdate=true }
const malzeme=new Set(), mat=(renk,roughness,metalness=0,ek={})=>{ const m=new T.MeshStandardMaterial({color:renk,roughness,metalness,envMap:cevre,envMapIntensity:ek.env??.55,...(ek.map?{map:ek.map}:{}),vertexColors:!!ek.vertexColors}); m.userData.golge=1; malzeme.add(m); return m }
// ---- Kumaş desenleri. Üst: ön yarı solda, arka yarı sağda. Alt: her yöne tekrar eder
const KOYU=[0,6,7,11], tis=new Map(), bir=(a,f)=>{ if(!tis.has(a)) tis.set(a,f()); return tis.get(a) }, rast=s=>()=>(s=s*16807%2147483647)/2147483647
const ACK=r=>{ const c=new T.Color(r), l=c.getHSL({}).l; return h=>'#'+c.clone().offsetHSL(0,0,l>.5?-h:h).getHexString() }
const kalp=(c,x,y,r)=>{ c.beginPath(); c.moveTo(x,y+r); c.bezierCurveTo(x-r*1.7,y-r*.1,x-r*.9,y-r*1.25,x,y-r*.42); c.bezierCurveTo(x+r*.9,y-r*1.25,x+r*1.7,y-r*.1,x,y+r); c.fill() }
const alevler=(c,W,y,h,n,r)=>{ r.forEach((k,j)=>{ c.fillStyle=k; c.beginPath(); c.moveTo(-9,y+9); const g=W/n, H=h*(1-j*.27); for(let i=0;i<=n;i++){ const x=i*g, t=H*(.65+.35*Math.sin(i*2.4+1)); c.lineTo(x,y-H*.22); c.bezierCurveTo(x+g*.05,y-t*.6,x+g*.55,y-t*.55,x+g*.42,y-t); c.bezierCurveTo(x+g*.95,y-t*.62,x+g*.8,y-t*.3,x+g,y-H*.22) } c.lineTo(W+9,y+9); c.closePath(); c.fill() }) }
const ekose=(c,W,H,z,a)=>{ const k=ACK(z); for(const [g,b,al] of [[128,46,.55],[128,10,1]]){ c.globalAlpha=al; c.fillStyle=g&&b>20?k(.22):a; for(let i=0;i<W;i+=g) c.fillRect(i+(b>20?20:88),0,b,H); for(let i=0;i<H;i+=g) c.fillRect(0,i+(b>20?20:88),W,b) } c.globalAlpha=1 }
function tisort(no,ustR){ return bir('u'+no+'_'+ustR,()=>{ const zemin=ustR?PAL[ustR][1]:'#4b2948', koyu=KOYU.includes(ustR), k1=koyu?'#f7be1c':'#310633', k2='#ff6a4d', ak=koyu?'#fff2ff':'#ffffff', t=tuval(1024,512,c=>{ c.fillStyle=zemin; c.fillRect(0,0,1024,512); const px=512/.7, yer=(x,z)=>[(x+.35)*px,(1-(z+.16)/.7)*512], r=rast(7); c.lineJoin='round'
    if(no===3){ c.fillStyle=k1; for(const z of [.27,.17,.07,-.03]) c.fillRect(0,yer(0,z)[1]-13,1024,26) }
    if(no===7) alevler(c,1024,yer(0,-.13)[1],230,12,['#ff4a2e','#ff9a2e','#ffe04a'])
    if(no===8) ekose(c,1024,512,zemin,k1)
    if(no===9){ c.fillStyle=ak; for(let i=0;i<34;i++) for(let j=0;j<16;j++){ c.beginPath(); c.arc(i*32+(j%2)*16,j*32+8,7,0,7); c.fill() } }
    if(no===10) for(let i=0;i<9;i++){ c.strokeStyle=[k1,k2,ak][i%3]; c.lineWidth=15; c.beginPath(); for(let x=-10;x<1040;x+=8) c.lineTo(x,110+i*46+Math.sin(x*PI/64)*15); c.stroke() }
    if(no===11) for(const o of [256,768]) for(let q=0;q<900;q++){ const a=q*.11, R=q*.36; c.fillStyle=['#ff5c8a','#ffd23a','#38c6e8','#7d4fd1','#5ed17f'][Math.floor((a+R*.012)/(2*PI/5))%5]; c.beginPath(); c.arc(o+cos(a)*R,250+sin(a)*R,10+R*.09,0,7); c.fill() }
    if(no===12){ c.fillStyle=k2; c.fillRect(0,yer(0,.12)[1],1024,400); c.fillStyle=ak; c.fillRect(0,yer(0,.12)[1]-14,1024,28) }
    if(no===14){ c.fillStyle=koyu?'#fff2ff':'#1f3f9a'; for(let i=0;i<16;i++) c.fillRect(0,96+i*30,1024,12) }
    for(const arka of [0,1]){ const s=arka?-1:1; c.save(); const [ox,oy]=yer(0,arka?.13:.17); c.translate(ox+arka*512,oy); c.scale(s*(arka?1:.72),arka?1:.72); c.fillStyle=k1
      if(no===1){ c.font='92px Anton'; c.textAlign='center'; c.fillText('AKIŞ',0,36,170) }
      if(no===2&&arka){ c.beginPath(); for(const [x,z] of [[.025,.245],[-.109,.27],[-.025,.108],[-.129,.116],[.1,-.205],[.029,.02],[.121,.012]]) c.lineTo(x*px,-(z-.03)*px); c.closePath(); c.fill() }
      if(no===4) for(const [x,y,q,k] of [[0,0,62,k1],[60,-54,24,k2],[-58,52,20,k2]]){ c.beginPath(); for(let i=0;i<10;i++){ const b=i*PI/5-PI/2, w=i%2?q*.45:q; c.lineTo(x+cos(b)*w,y+sin(b)*w) } c.closePath(); c.fillStyle=k; c.fill() }
      if(no===5){ c.fillStyle='#ffd23a'; c.beginPath(); c.arc(0,0,62,0,7); c.fill(); c.strokeStyle=c.fillStyle='#310633'; c.lineWidth=8; for(const x of [-20,20]){ c.beginPath(); c.ellipse(x,-16,7,12,0,0,7); c.fill() } c.beginPath(); c.arc(0,3,34,.25,PI-.25); c.stroke() }
      if(no===6){ c.fillStyle='#ff4a5e'; kalp(c,0,0,60); c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(-26,-24,10,15,.7,0,7); c.fill() }
      if(no===13){ c.fillStyle=ak; c.beginPath(); c.ellipse(0,-12,58,52,0,0,7); c.fill(); c.beginPath(); c.roundRect(-32,24,64,36,9); c.fill(); c.fillStyle=zemin; for(const x of [-23,23]){ c.beginPath(); c.ellipse(x,-8,15,17,0,0,7); c.fill() } c.beginPath(); c.moveTo(0,10); c.lineTo(-8,25); c.lineTo(8,25); c.fill(); for(const x of [-12,2]) c.fillRect(x+3,40,4,22) }
      c.restore() } }); t.flipY=false; return t }) }
function altDesen(no,altR){ return no?bir('a'+no+'_'+altR,()=>{ const zemin=altR?PAL[altR][1]:'#33213a', k=ACK(zemin), r=rast(11), t=tuval(512,512,c=>{ c.fillStyle=zemin; c.fillRect(0,0,512,512)
    if(no===1){ const z=altR===13||altR===7?'#3f6ea8':zemin; c.fillStyle=z; c.fillRect(0,0,512,512); const q=ACK(z); for(let i=0;i<9000;i++){ c.fillStyle=i%2?q(.10):q(.05); c.globalAlpha=.5; c.fillRect(r()*512,r()*512,2,9) } c.globalAlpha=.5; c.setLineDash([12,8]); c.strokeStyle='#e8a24a'; c.lineWidth=4; for(const x of [128,384]){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,512); c.stroke() } c.globalAlpha=1 }
    if(no===2) ekose(c,512,512,zemin,'#ff6a4d')
    if(no===3) for(const [h,m] of [[.12,16],[.24,14],[.34,9]]) for(let i=0;i<m;i++){ c.fillStyle=k(h); const x=r()*512,y=r()*512; for(const X of [-512,0,512]) for(const Y of [-512,0,512]){ c.beginPath(); for(let j=0;j<9;j++){ const a=j/9*6.283, R=42+26*Math.sin(j*2.7+i); c.lineTo(x+X+cos(a)*R*1.35,y+Y+sin(a)*R*.8) } c.closePath(); c.fill() } }
    if(no===4){ c.fillStyle='#fff2ff'; for(const x of [40,296]) c.fillRect(x,0,20,512); c.fillStyle='#ff6a4d'; for(const x of [72,328]) c.fillRect(x,0,20,512) }
    if(no===5){ c.fillStyle='#fff2ff'; for(let i=0;i<8;i++) for(let j=0;j<8;j++){ c.beginPath(); c.arc(i*64+(j%2)*32+16,j*64+32,11,0,7); c.fill() } }
    if(no===6){ alevler(c,512,512,300,4,['#ff4a2e','#ff9a2e','#ffe04a']) }
    if(no===7) for(let i=0;i<70;i++){ c.fillStyle=['#ff5c8a','#ffd23a','#38c6e8','#fff2ff'][i%4]; c.beginPath(); c.arc(r()*512,r()*512,3+r()*r()*24,0,7); c.fill() } }); t.wrapS=t.wrapT=T.RepeatWrapping; t.flipY=false; return t }):null }
const GOZLER=['','gozluk','gozluk2','gozluk3','gozluk4'], TEMEL=['beden','ayak','tas','boyun'], SACLI=[4,7,9,11] // bu başlıkların altında saç olduğu gibi durur
export function adamYap(){
  const kok=new T.Group(), ic=new T.Group(), kay=kaykayYap(), tahta=new T.Group(); kay.g.position.y=.335; tahta.add(kay.g); kok.add(tahta,ic)
  const sah=clone(glb.scene), KE={}, PR={}, M={}; sah.scale.setScalar(OL); ic.add(sah)
  sah.traverse(o=>{ if(o.isBone) KE[o.name]=o; else if(o.isMesh){ let a=o; while(a.parent&&a.parent!==sah&&!a.parent.isBone&&a.parent.name&&a.parent.name!=='iskelet') a=a.parent; (PR[a.name]??=[]).push(o) } })
  Object.assign(M,{ten:mat('#f0bd92',.5),sac:mat('#241a20',.38),biyik:mat('#241a20',.45),gozluk:mat('#0c0b0e',.1,0,{env:1}),goz:mat('#0c0a0d',.12,0,{env:.9}),parilti:mat('#ffffff',.2),agiz:mat('#3a0f1c',.6),dil:mat('#e8776c',.5),kupe:mat('#d5d8de',.2,1,{env:1.2}),ust:mat('#ffffff',.92,0,{env:.35}),alt:mat('#e4d7bf',.95,0,{env:.35}),ayak:mat('#f1eee8',.6),sapka:mat('#160a1a',.85,0,{env:.4}),canta:mat('#fff2ff',.8),kayis:mat('#4b2456',.8),allik:mat('#f08f86',.7),dis:mat('#fffaf0',.28),gozak:mat('#fbfaf6',.16,0,{env:.8}),iris:mat('#5a3a22',.16),kas:mat('#241a20',.5),sakal:mat('#241a20',.55),kirli:mat('#8a6a58',.9),cil:mat('#b06a45',.7),yara:mat('#d9604f',.45),bant:mat('#f0c9a0',.8),boya:mat('#ff6a4d',.5),eldiven:mat('#f0bd92',.5),corap:mat('#f0bd92',.85),taban:mat('#ffffff',.65),altin:mat('#f2c14e',.22,1,{env:1.3}),burun:mat('#f0bd92',.5),sapka2:mat('#ffd23a',.6)})
  for(const l of Object.values(PR)) for(const o of l){ o.material=M[o.material.name]??M.ten; o.frustumCulled=false; o.castShadow=o.receiveShadow=false }
  for(const a of ['sapka','sapka2','altin','ten','burun','sac']) M[a].side=T.DoubleSide
  const goster=(ad,k)=>{ for(const o of PR[ad]||[]) o.visible=k }
  // kaykay eski çizimini korur ama konturu kalkar, yüzeyi karakterle aynı ışığı alır
  const kayCiz=()=>kay.g.traverse(o=>{ if(!o.isMesh) return; if(o.material.isShaderMaterial){ o.visible=false; return } if(o.material.isMeshToonMaterial){ const e=o.material; o.userData.toon=e; o.material=mat(e.color,e.map?.62:.55,0,{map:e.map,vertexColors:e.vertexColors}) } const e=o.userData.toon; if(e){ o.material.color.copy(e.color); if(o.material.map!==e.map){ o.material.map=e.map; o.material.needsUpdate=true } } })
  const kisE=kay.kis
  const golge=new T.Mesh(new T.CircleGeometry(.85,28),new T.MeshBasicMaterial({color:'#310633',transparent:true,opacity:.34,depthWrite:false})); golge.rotation.x=-PI/2; golge.renderOrder=3
  let cep=false, yz=-1
  const kr=new T.Color(), kr2=new T.Color()
  function gor(K){ for(const a in PR) goster(a,TEMEL.includes(a)); const ort=K.bas&&!SACLI.includes(K.bas), sacR=K.sacR?PAL[K.sacR][1]:'#241a20', ten=TEN[K.ten][1], ac=(r,m,k)=>kr.set(r).lerp(kr2.set(m),k)
    const sacAd=K.sac?'sac'+K.sac:'sac'; if(K.sac!==7) goster(ort&&![4,5,10,12,13].includes(K.sac)?K.sac===8?'sac8':'ense':sacAd,true); if(K.bas) goster('bas'+K.bas,true); if(K.goz) goster(GOZLER[K.goz],true)
    const gk=K.goz?'g':'a'; goster('bak'+(K.bak+1)+gk,true); if(K.kirpik) goster('kirpik'+gk,true); goster('agiz'+K.agiz,true); goster('kulak'+K.kulak,true); for(const a of ['burun','kas','biyik','sakal','leke','kolye']) if(K[a]) goster(a+K[a],true); if(K.bilek&&K.ust!==1) goster('bilek'+K.bilek,true)
    goster('kupe',!!K.kupe); goster('ust',K.ust!==2); goster('uzunkol',K.ust===1); goster('ustsuz',K.ust===2); goster('omuz',K.ust===2); goster('kapak',K.ust===2); goster('alt',!K.alt); goster('sort',!!K.alt); goster('bacak',!!K.alt); goster('canta',K.canta===1); goster('sirt',K.canta===2)
    M.ten.color.set(ten); M.burun.color.copy(ac(ten,'#e8604a',.13)); M.cil.color.copy(ac(ten,'#7a3512',.45)); M.allik.color.copy(ac(ten,'#ff4f62',.42)); M.kirli.color.copy(ac(ten,sacR,.38)); M.sac.color.set(sacR); M.kas.color.set(sacR); M.sakal.color.set(sacR); M.iris.color.set(IRIS[K.iris][1]); M.gozluk.color.set(K.gozR?PAL[K.gozR][1]:'#0c0b0e')
    M.sapka.color.set(K.basR?PAL[K.basR][1]:K.bas===4?'#6a4a78':K.bas>5?PAL[[3,0,7,4,12,0,3][K.bas-6]][1]:'#2a1630'); M.sapka2.color.set(PAL[K.basR2][1]); M.ayak.color.set(K.ayakR===1?'#f1eee8':PAL[K.ayakR][1]); M.taban.color.set(K.taban===1?'#ffffff':PAL[K.taban][1]); M.canta.color.set(PAL[K.cantaR][1])
    M.eldiven.color.set(K.eldiven?PAL[K.eldiven-1][1]:ten); M.eldiven.roughness=K.eldiven?.85:.5; M.corap.color.set(K.corap?PAL[K.corap-1][1]:ten); KE.kafa.scale.setScalar([1,1.24,.84][K.kafa])
    M.ust.side=M.alt.side=T.DoubleSide; const ust=tisort(K.baski,K.ustR), al=altDesen(K.altD,K.altR); if(M.ust.map!==ust){ M.ust.map=ust; M.ust.needsUpdate=true } if(M.alt.map!==al){ M.alt.map=al; M.alt.needsUpdate=true } M.alt.color.set(K.altD?'#ffffff':K.altR?PAL[K.altR][1]:'#33213a'); for(const o of [...(PR['bak5g']||[]),...(PR['bak5a']||[])]) o.material=M.altin2??=mat('#f5a400',.3,0,{env:.5}); kay.sec(K); kayCiz() }
  // ---- Poz: kalça, ayak ve eller kaykay ekseninde gelir; oyuncağın ölçüsüne çevrilir, gerisini eklem hesabı bulur
  const mp={}, mq={}, R={}; for(const a in D0){ mp[a]=V(); mq[a]=Q(); R[a]=Q() }
  const q1=Q(), q2=Q(), QG=Q(), E=new T.Euler(0,0,0,'YXZ'), a1=V(), a2=V(), bak=V(), yan=V(), ust=V(), he=V(), di=V(), po=V(), eski=V(), hy=V(), ay=[V(),V()], fr=new T.Matrix4(), fx=V(), fy=V(), fz=V()
  // kemiği model yönüyle koy: r, dinlenme duruşuna göre dönüş
  function koy(ad,r){ const d=D0[ad], u=d.ust, k=KE[ad]; R[ad].copy(r); mq[ad].copy(r).multiply(d.q); if(u){ mp[ad].copy(d.p).sub(D0[u].p).multiplyScalar(OL).applyQuaternion(R[u]).add(mp[u]); k.quaternion.copy(q1.copy(mq[u]).invert()).multiply(mq[ad]) } else k.quaternion.copy(mq[ad]) }
  const yer=(ad,u,out)=>out.copy(D0[ad].p).sub(D0[u].p).multiplyScalar(OL).applyQuaternion(R[u]).add(mp[u])
  const cizgi=(ad,ustu,hedef)=>{ he.copy(UZUV[ad]).applyQuaternion(R[ustu]); q2.setFromUnitVectors(he,hedef).multiply(R[ustu]); koy(ad,q2) }
  function eklem(a,b,l1,l2,p,diz,uc){ di.subVectors(b,a); const d=min(max(di.length(),abs(l1-l2)*1.35),(l1+l2)*.996); di.normalize(); const c=(l1*l1+d*d-l2*l2)/(2*d), h=Math.sqrt(max(0,l1*l1-c*c)); po.copy(p).addScaledVector(di,-p.dot(di)).normalize(); diz.copy(a).addScaledVector(di,c).addScaledVector(po,h); uc.copy(a).addScaledVector(di,d) }
  // Kavrama: avuç içi tutulan yere değer, parmaklar arkasına kıvrılır. y: değme noktası, u: parmak yönü, n: avucun baktığı yön
  const AV={}; for(const [t,s] of [['L',1],['R',-1]]){ const u=yon('el'+t,'parmak'+t), n=V(-s*.825,-.423,-.376); n.addScaledVector(u,-n.dot(u)).normalize(); AV[t]=Q().setFromRotationMatrix(new T.Matrix4().makeBasis(u,n,V().crossVectors(u,n))).invert() }
  const EB=boy('elL','parmakL')*OL, kx=V(), ky=V(), kz=V(), kq=Q(), kq2=Q()
  function kavra(t,g){ ky.copy(g.n).normalize(); kx.copy(g.u).addScaledVector(ky,-g.u.dot(ky)).normalize(); kz.crossVectors(kx,ky); kq.setFromRotationMatrix(fr.makeBasis(kx,ky,kz)).multiply(AV[t]); koy('el'+t,q2.copy(R['onkol'+t]).slerp(kq,g.g)); kq2.setFromAxisAngle(kz,(g.k??1.25)*g.g).multiply(R['el'+t]); koy('parmak'+t,kq2) }
  const diz=V(), uc=V(), HR=L1/.665*.93
  function poz({kalca,ayaklar,eller,don=-1.35,kalcaDon=don,egil=0,yat=0,bas=1.15,basX=0,basZ=0,ayakD,ayakE=0,kolSerbest=false,kolDenge=1,tutus}){
    QG.setFromEuler(E.set(egil,don,yat)); bak.set(0,0,1).applyQuaternion(QG); yan.set(1,0,0).applyQuaternion(QG); ust.copy(UST).applyQuaternion(QG)
    q2.setFromEuler(E.set(0,kalcaDon,0)).slerp(QG,.32)
    // ayak: taban yeri aynen korunur, bilek oradan bulunur
    for(const i of [0,1]){ q1.setFromEuler(E.set(i?ayakE:0,ayakD?ayakD[i]:i?-1.42:-1.08,0)); ay[i].copy(BILEK).applyQuaternion(q1).add(ayaklar[i]) }
    // kalça: eski uzun bacaktan oyuncağın kısa bacağına oranlanır, ayaklar yetişmiyorsa alçalır
    const u=D0.kok.p, k=mp.kok.set(kalca.x,TU+BILEK.y+(kalca.y-.27-TU)*HR,kalca.z), al=(L1+L2)*.985
    koy('kok',q2)
    for(let n=0;n<2;n++) for(const i of [0,1]){ if(ayaklar[i].y>min(ayaklar[0].y,ayaklar[1].y)+.12) continue; yer(i?'uylukR':'uylukL','kok',a1); const h=hypot(a1.x-ay[i].x,a1.z-ay[i].z), t=ay[i].y+Math.sqrt(max(.01,al*al-h*h)); if(a1.y>t) k.y-=a1.y-t }
    for(const i of [0,1]){ yer(i?'uylukR':'uylukL','kok',a1); const m=ay[i].y+.2; if(a1.y<m) k.y+=m-a1.y }
    KE.kok.position.copy(k).divideScalar(OL)
    q1.copy(R.kok).slerp(QG,.55); koy('govde',q2.copy(q1)); R.gogus.copy(QG)
    // tahtaya uzanan el: gövde hedefe doğru kendiliğinden eğilir
    let uzan=0; for(const i of [0,1]) uzan=max(uzan,yum(kalca.y-.42,kalca.y-.75,eller[i].y))
    koy('gogus',q2.copy(QG)); if(uzan>.01) for(let n=0;n<4;n++) for(const i of [0,1]){ const w=yum(kalca.y-.42,kalca.y-.75,eller[i].y); if(w<.01) continue; yer(i?'kolR':'kolL','gogus',a1); a2.subVectors(eller[i],a1); const f=a2.length()-(K1+K2)*1.12; if(f<=0) continue; di.subVectors(a1,mp.gogus); po.crossVectors(di,a2); const l=po.length(); if(l<1e-4) continue; q1.setFromAxisAngle(po.divideScalar(l),min(.35,f/di.length()*.8)*w); q2.copy(q1).multiply(R.gogus); koy('gogus',q2) }
    koy('kafa',q2.copy(QG).multiply(q1.setFromEuler(E.set(basX-egil*.8,bas,basZ-yat*.7)))); for(const t of ['gozL','gozR','gozaL','gozaR']) if(KE[t]) koy(t,R.kafa)
    for(const i of [0,1]){ const t=i?'R':'L', s=i?-1:1
      yer('uyluk'+t,'kok',a1); a2.copy(bak).addScaledVector(yan,s*(.6+.9*cos(don)**2)); a2.y=max(a2.y,-.2); eklem(a1,ay[i],L1,L2,a2,diz,uc)
      hy.copy(po); for(const [ad,p,q] of [['uyluk',a1,diz],['baldir',diz,uc]]){ he.subVectors(q,p); q2.setFromRotationMatrix(cerceve(he,hy,fr,fx,fz,fy)).multiply(UZUV[ad+t]); koy(ad+t,q2) }
      koy('ayak'+t,q2.setFromEuler(E.set(i?ayakE:0,ayakD?ayakD[i]:i?-1.42:-1.08,0)))
      // el: serbestken omuza göre oranlanır, tutarken gerçek yerine gider
      yer('kol'+t,'gogus',a1); eski.copy(kalca).addScaledVector(ust,.515).addScaledVector(yan,s*.255); a2.subVectors(eller[i],eski).multiplyScalar(.9).add(a1); const g=max(kolSerbest?1:0,yum(kalca.y-.42,kalca.y-.75,eller[i].y)); if(g>0){ he.subVectors(eller[i],a1); const l=he.length(); he.multiplyScalar(max(0,l-.13)/(l||1)).add(a1); a2.lerp(he,g) }
      he.copy(bak).multiplyScalar(-.84+.21*kolDenge).addScaledVector(yan,s*(.18+.55*kolDenge)).addScaledVector(ust,-.13-.21*kolDenge); const tk=tutus?.[i]; if(tk?.g>.01){ ky.copy(tk.n).normalize(); a2.lerp(kz.copy(tk.y).addScaledVector(tk.u,-EB*.92).addScaledVector(ky,-.075),tk.g) } hy.copy(a2); eklem(a1,hy,K1,K2,he,diz,uc)
      cizgi('kol'+t,'gogus',ay2.subVectors(diz,a1).normalize()); cizgi('onkol'+t,'kol'+t,ay2.subVectors(uc,diz).normalize()); if(tk?.g>.01) kavra(t,tk); else { koy('el'+t,R['onkol'+t]); koy('parmak'+t,R['onkol'+t]) } } }
  const ay2=V()
  const GOZ=[[1,1],[1.22,1.25],[1.25,.22]]
  return {hazirla:()=>true,giysi:()=>{},cepli:()=>cep,cep:k=>{ cep=k },kok,ic,tahta,kay:kay.g,uc:kay.uc,kis:k=>{ kisE(k); kayCiz() },golge,poz,gor,KE,yuzS:(k,ac=1)=>{ k|=0; const q=k*9+Math.round(ac*8); if(q===yz) return; yz=q; for(const t of ['gozL','gozR','gozaL','gozaR']) KE[t].scale.set(GOZ[k][0]*(1+(1-ac)*.08),max(.08,GOZ[k][1]*ac),1) }}
}
