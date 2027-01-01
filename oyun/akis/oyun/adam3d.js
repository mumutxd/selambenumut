// Umut'un ilk karakteri 3D: diz ve dirsekleri bükülen iskelet, geriye savrulan saç, burnundaki gözlük, gümüş halka küpe.
// Her şey kaykay eksenindedir: +z gidiş yönü, gövde -x'e bakar (yan duruş).
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {PAL,TEN,METAL,altCiz,ilk,resimBek} from './stil.js'
import {P as P0,R,kutu,sil,top,halka,tuval as tuval0,boyali,cizgiM} from './oda.js'
// Ağır parçalar (yoğrulan yüzeyler, kumaş ve yüz resimleri) bir kez kurulur; ikinci karakter aynılarını paylaşır
const ONB=new Map(), YARIM=new Map(); let PK='a', PN=0, YAV=false, yi=0, ti=0, HAF=false; const bir=(k,f)=>{ let g=ONB.get(k); if(!g){ const a=PK,b=PN; PK=k; PN=0; g=f(); PK=a; PN=b; ONB.set(k,g) } return g }, yogur=(...a)=>bir('y'+yi++,()=>yogur0(...a)), tuval=(...a)=>bir('t'+ti++,()=>tuval0(...a))
// Küçük parçalar da sırasına göre bir kez hesaplanır; sonraki karakterler aynı yüzeyi kullanır
const P=(...a)=>bir(PK+'|'+PN++,()=>P0(...a)), mesh=l=>{ const g=bir(PK+'|'+PN++,()=>mergeGeometries(l)), m=new T.Mesh(g,boyali({vertexColors:true},true)); m.castShadow=m.receiveShadow=true; m.add(new T.Mesh(g,INCE)); return m }
const O={ince:true,canli:true}, {PI,sin,cos,max,min}=Math, V=(x,y,z)=>new T.Vector3(x,y,z), UST=V(0,1,0), S='#24082a', TIS='#2b0f30', PAN='#33123c', GUM='#dce6f4', Q=new T.Quaternion(), A1=V(), A2=V(), A3=V()
// ---- Yoğurma: yumuşak birleşen kapsüllerden tek parça yüzey (saç, el, ayakkabı)
const yb=(a,b,k)=>{ const h=max(k-Math.abs(a-b),0)/k; return min(a,b)-h*h*k*.25 }
const kap=(a,b,r1,r2)=>{ const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], L=d[0]*d[0]+d[1]*d[1]+d[2]*d[2]||1e-6; return (x,y,z)=>{ x-=a[0]; y-=a[1]; z-=a[2]; const t=max(0,min(1,(x*d[0]+y*d[1]+z*d[2])/L)); return Math.hypot(x-d[0]*t,y-d[1]*t,z-d[2]*t)-r1-(r2-r1)*t } }
const birles=(f,k)=>(x,y,z)=>{ let d=9; for(const g of f) d=yb(d,g(x,y,z),k); return d }
function lule(n,r){ const e=new T.CatmullRomCurve3(n.map(p=>V(...p))), p=e.getPoints(9), f=[]; for(let i=0;i<9;i++){ const q=k=>r*(k<.4?.8+k*.5:max(0,1-(k-.4)/.6))+.004; f.push(kap(p[i].toArray(),p[i+1].toArray(),q(i/9),q((i+1)/9))) } return f } // uca doğru incelen saç lülesi
const yogur0=(...a)=>{ const it=yogurG(...a); if(YAV) return it; let q; while(!(q=it.next()).done); return q.value } // YAV: bitmemiş hâlini verir, karelere yayılır
function* yogurG(f,a,b,h){ // yüzey ağı: işaret değiştiren her hücreye bir köşe
  const n=[0,1,2].map(i=>Math.ceil((b[i]-a[i])/h)+1), S=n[0]*n[1], F=new Float32Array(S*n[2]), id=new Int32Array(S*n[2]).fill(-1), p=[], N=[], ix=[], at=(i,j,k)=>i+j*n[0]+k*S
  const K=4, UZ=h*K*.87*2.8 // yüzeyden uzak bloklar tek ölçümle geçilir
  for(let k=0;k<n[2];k+=K) for(let j=0;j<n[1];j+=K){ yield; for(let i=0;i<n[0];i+=K){ const m=f(a[0]+(i+1.5)*h,a[1]+(j+1.5)*h,a[2]+(k+1.5)*h), uz=Math.abs(m)>UZ; for(let c=k;c<min(k+K,n[2]);c++) for(let b=j;b<min(j+K,n[1]);b++) for(let e=i;e<min(i+K,n[0]);e++) F[at(e,b,c)]=uz?m:f(a[0]+e*h,a[1]+b*h,a[2]+c*h) } }
  for(let k=0;k<n[2]-1;k++) for(let j=0;j<n[1]-1;j++){ if(j%4===0) yield; for(let i=0;i<n[0]-1;i++){ let c=0,x=0,y=0,z=0; const g=(A,B,C)=>F[at(i+A,j+B,k+C)]; for(let u=0;u<2;u++) for(let v=0;v<2;v++) for(const [P1,P2] of [[[0,u,v],[1,u,v]],[[u,0,v],[u,1,v]],[[u,v,0],[u,v,1]]]){ const m=g(...P1), q=g(...P2); if(m<0!==q<0){ const t=m/(m-q); x+=P1[0]+(P2[0]-P1[0])*t; y+=P1[1]+(P2[1]-P1[1])*t; z+=P1[2]+(P2[2]-P1[2])*t; c++ } }
    if(!c) continue; id[at(i,j,k)]=p.length/3; const X=a[0]+(i+x/c)*h,Y=a[1]+(j+y/c)*h,Z=a[2]+(k+z/c)*h,e=.012; let nx=f(X+e,Y,Z)-f(X-e,Y,Z),ny=f(X,Y+e,Z)-f(X,Y-e,Z),nz=f(X,Y,Z+e)-f(X,Y,Z-e); const l=Math.hypot(nx,ny,nz)||1; p.push(X,Y,Z); N.push(nx/l,ny/l,nz/l) } }
  const yuz=(q,w,e,r,t)=>{ if(min(q,w,e,r)<0) return; t?ix.push(q,w,e,q,e,r):ix.push(q,e,w,q,r,e) }
  for(let k=1;k<n[2]-1;k++) for(let j=(k%3||(yield),1);j<n[1]-1;j++) for(let i=1;i<n[0]-1;i++){ const o=F[at(i,j,k)]<0; if(o!==F[at(i+1,j,k)]<0) yuz(id[at(i,j-1,k-1)],id[at(i,j,k-1)],id[at(i,j,k)],id[at(i,j-1,k)],o); if(o!==F[at(i,j+1,k)]<0) yuz(id[at(i-1,j,k-1)],id[at(i-1,j,k)],id[at(i,j,k)],id[at(i,j,k-1)],o); if(o!==F[at(i,j,k+1)]<0) yuz(id[at(i-1,j-1,k)],id[at(i,j-1,k)],id[at(i,j,k)],id[at(i-1,j,k)],o) }
  const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(p,3)); g.setAttribute('normal',new T.Float32BufferAttribute(N,3)); g.setAttribute('yn',g.attributes.normal); g.setIndex(ix); return g }
// Yüzeye oturan ince çizgi (kıvrım, saç teli)
function ciz3(f,n,r,renk){ const e=new T.CatmullRomCurve3(n.map(p=>V(...p))), pt=e.getPoints(14).map(q=>{ for(let i=0;i<5;i++){ const h=.01,d=f(q.x,q.y,q.z), g=V(f(q.x+h,q.y,q.z)-d,f(q.x,q.y+h,q.z)-d,f(q.x,q.y,q.z+h)-d).normalize(); q.addScaledVector(g,-d+.004) } return q }), c=new T.CatmullRomCurve3(pt), g=new T.TubeGeometry(c,16,r,5,false), p=g.attributes.position; for(let i=0;i<=16;i++){ const m=c.getPointAt(i/16), k=sin(i/16*PI)**.6; for(let j=0;j<=5;j++){ const q=i*6+j; p.setXYZ(q,m.x+(p.getX(q)-m.x)*k,m.y+(p.getY(q)-m.y)*k,m.z+(p.getZ(q)-m.z)*k) } } return P(g,renk) }
const INCE=cizgiM(.04), CIZGI=cizgiM(.038), KENAR=cizgiM(.092,'1.,.95,1.',{depthWrite:false}) // koyu kontur + ilk çizimdeki açık çıkartma kenarı
function giydir(m,kontur=true){ m.renderOrder=2; m.frustumCulled=false; for(const c of m.children) c.renderOrder=2; if(kontur){ const c=new T.Mesh(m.geometry,CIZGI); c.renderOrder=2; c.frustumCulled=false; m.add(c) } if(!HAF){ const k=new T.Mesh(m.geometry,KENAR); k.renderOrder=1; k.frustumCulled=false; m.add(k) } return m }
// Saydam çizim düz rengin üstüne biner: aynı resim her ten ve kumaş renginde çalışır
const ustune=(map,color='#fff')=>{ const m=boyali({map,color},true), f=m.onBeforeCompile; m.onBeforeCompile=s=>{ f(s); s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','vec4 sd=texture2D(map,vMapUv); diffuseColor.rgb=mix(diffuseColor.rgb,sd.rgb,sd.a);') }; return m }
const yogM=(g,renk)=>giydir(new T.Mesh(g,boyali({color:renk},true)))
// Bükülen hortum: kol ve bacak eklemsiz, tek parça kıvrılır
function hortum(yc,t0,t1,mat,kol=false){ const n=18,m=16,g=new T.BufferGeometry(), N=(n+1)*(m+1), p=new T.BufferAttribute(new Float32Array(N*3),3), nr=new T.BufferAttribute(new Float32Array(N*3),3), uv=new Float32Array(N*2), ix=[]
  for(let i=0;i<=n;i++) for(let j=0;j<=m;j++){ uv[(i*(m+1)+j)*2]=j/m; uv[(i*(m+1)+j)*2+1]=1-i/n; if(i<n&&j<m){ const a=i*(m+1)+j,b=a+m+1; ix.push(a,a+1,b,b,a+1,b+1) } }
  g.setAttribute('position',p); g.setAttribute('normal',nr); g.setAttribute('yn',nr); g.setAttribute('uv',new T.BufferAttribute(uv,2)); g.setIndex(ix); const o=giydir(new T.Mesh(g,mat)), M=V(),C=V(),X=V(),Y=V(),TT=V(),AB=V(),BC=V(),EK=V(),IL=V()
  o.ayar={yc,t0,t1}; o.kur=(a,b,c,ref)=>{ if(!o.visible) return; const {yc,t0,t1}=o.ayar; M.copy(a).add(c).multiplyScalar(.5); C.copy(b).addScaledVector(EK.subVectors(b,M),.45); if(kol){AB.subVectors(b,a); BC.subVectors(c,b); EK.copy(b).addScaledVector(AB,-.14); IL.copy(b).addScaledVector(BC,.14)} for(let i=0;i<=n;i++){ const q=i/n, t=t0+(t1-t0)*q, s=1-t; M.set(0,0,0).addScaledVector(a,s*s).addScaledVector(C,2*s*t).addScaledVector(c,t*t); TT.set(0,0,0).addScaledVector(a,-2*s).addScaledVector(C,2*s-2*t).addScaledVector(c,2*t)
  if(kol){
    if(t<.43){ M.copy(a).addScaledVector(AB,t*2); TT.copy(AB) }
    else if(t>.57){ M.copy(b).addScaledVector(BC,(t-.5)*2); TT.copy(BC) }
    else{
      const a=(t-.43)/.14, k=1-a
      M.copy(EK).multiplyScalar(k*k).addScaledVector(b,2*k*a).addScaledVector(IL,a*a)
      TT.copy(AB).multiplyScalar(k).addScaledVector(BC,a)
    }
  }
  TT.normalize()
  X.copy(ref).addScaledVector(TT,-ref.dot(TT)).normalize(); Y.crossVectors(TT,X); const r=yc(q); for(let j=0;j<=m;j++){ const u=j/m*PI*2,k=cos(u),l=sin(u),w=(i*(m+1)+j)*3; for(let v=0;v<3;v++){ const e=v?v<2?'y':'z':'x', d=X[e]*k+Y[e]*l; p.array[w+v]=M[e]+d*r; nr.array[w+v]=d } } } p.needsUpdate=nr.needsUpdate=true }; return o }
const kumas=f=>tuval(512,512,(c)=>{ c.strokeStyle='#b08ad6'; c.lineCap='round'; f((x,y,a,b,d,e,w=7)=>{ c.lineWidth=w; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(a,b,d,e); c.stroke() },c) })
const kes=(f,d)=>{ const s=new T.Shape(); f(s); return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.008,bevelThickness:.01,bevelSegments:1,curveSegments:14}) }
function eklem(a,b,l1,l2,yon,out){ A1.subVectors(b,a); let d=A1.length(); const e=min(d,(l1+l2)*.995); A1.normalize(); const c=(l1*l1+e*e-l2*l2)/(2*e), h=Math.sqrt(max(0,l1*l1-c*c)); A2.copy(yon).addScaledVector(A1,-yon.dot(A1)).normalize(); return out.copy(a).addScaledVector(A1,c*(d/e)).addScaledVector(A2,h) }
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
export function adamYap(hafif=false){ yi=ti=PN=0; PK='a'; HAF=hafif // hafif: açık renk çıkartma kenarı çizilmez (öteki oyuncular)
  const kok=new T.Group(), ic=new T.Group(), kay=kaykayYap(), tahta=new T.Group(); kay.g.position.y=.335; tahta.add(kay.g); kok.add(tahta,ic)
  // bacak: bol paça, dizde kendiliğinden kıvrılır
  const panT=kumas(l=>{ for(const o of [0,256]){ l(60+o,60,80+o,170,50+o,250); l(150+o,40,140+o,120,165+o,200); l(20+o,300,90+o,335,170+o,290); l(200+o,350,150+o,390,70+o,380); l(30+o,455,90+o,425,150+o,450); l(180+o,470,215+o,445,246+o,462) } })
  const bac=[0,1].map(()=>hortum(q=>q<.04?.12+q*2:q>.95?.262-(q-.95)*2.2:.2+.02*sin(q*PI)+.062*q**3,0,1,ustune(panT))), bacA=[0,1].map(()=>hortum(q=>.118-.022*q,.42,1,boyali({color:R.ten},true))), PANT=bac[0].ayar, SORT={yc:q=>q<.04?.12+q*2:q>.95?.27-(q-.95)*2.2:.2+.075*q,t0:0,t1:.56}
  const ayS=birles([kap([0,.14,-.14],[0,.13,.0],.12,.125),kap([0,.12,.0],[0,.105,.24],.12,.135)],.08), ayG=yogur((x,y,z)=>max(ayS(x*1.02,y,z),.045-y),[-.2,-.03,-.34],[.2,.32,.44],.028)
  const ayak=[0,1].map(()=>{ const g=new T.Group(); g.scale.set(1.1,1.08,1.1); g.add(yogM(ayG,'#ffffff'),giydir(mesh([P(sil(.155,.165,.075,18),'#ffffff',0,.035,-.14),P(sil(.158,.168,.075,18),'#ffffff',0,.035,.235),P(kutu(.32,.075,.375),'#ffffff',0,.035,.047),P(kutu(.15,.02,.03),R.lila,0,.265,.02,.35),P(kutu(.15,.02,.03),R.lila,0,.255,.09,.35)],O),false)); return g })
  // gövde: bol tişört, omuzdan yumuşak iner; sırtında UMUT
  const baskiT=(no,koyu)=>bir('U'+no+(koyu?'k':'a'),()=>tuval0(1024,512,c=>{ const K1=koyu?'#f4ff36':'#310633', K2=koyu?'#23edff':'#ff6a4d', on=f=>{ for(const x of [0,512,1024]){ c.save(); c.translate(x,270); f(); c.restore() } }
    if(no===3){ c.fillStyle=K1; for(const y of [120,210,300,390]) c.fillRect(0,y,1024,38) }
    c.strokeStyle=koyu?'#b08ad6':'rgba(49,6,51,.45)'; c.lineCap='round'; c.lineJoin='round'; c.lineWidth=7; for(const [x,y,a,b,d,e] of [[70,150,120,260,90,360],[940,150,900,260,935,360],[190,440,256,470,330,440],[330,250,300,330,240,370],[690,440,760,470,850,445],[590,400,560,440,500,455]]){ c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(a,b,d,e); c.stroke() }
    c.fillStyle=K1; if(no===1){ c.font='150px Anton'; c.textAlign='center'; c.fillText('AKIŞ',512,330,262) }
    if(no===2) on(()=>{ c.beginPath(); for(const v of [[24,-120],[-62,18],[-8,18],[-34,120],[62,-26],[8,-26],[46,-120]]) c.lineTo(...v); c.closePath(); c.fill(); c.strokeStyle=K2; c.lineWidth=9; c.stroke() })
    if(no===4) on(()=>{ for(const [x,y,q,k] of [[0,0,86,K1],[84,-74,32,K2],[-80,70,28,K2]]){ c.beginPath(); for(let i=0;i<10;i++){ const a=i*PI/5-PI/2, w=i%2?q*.45:q; c.lineTo(x+cos(a)*w,y+sin(a)*w) } c.closePath(); c.fillStyle=k; c.fill() } })
    if(no===5) on(()=>{ c.fillStyle='#f4ff36'; c.beginPath(); c.arc(0,0,84,0,7); c.fill(); c.strokeStyle=c.fillStyle='#310633'; c.lineWidth=10; c.stroke(); for(const x of [-28,28]){ c.beginPath(); c.ellipse(x,-22,10,17,0,0,7); c.fill() } c.beginPath(); c.arc(0,4,46,.25,PI-.25); c.stroke() }) }))
  const tl=new T.LatheGeometry(new T.SplineCurve([[.02,-.13],[.28,-.13],[.335,-.095],[.325,.06],[.305,.26],[.295,.43],[.25,.56],[.16,.64],[.1,.665]].map(v=>new T.Vector2(...v))).getPoints(26),36,0); tl.scale(1.02,1,.77); { const u=tl.attributes.uv; for(let i=0;i<u.count;i++) u.setX(i,u.getX(i)) } tl.computeVertexNormals(); tl.setAttribute('yn',tl.attributes.normal)
  const govde=giydir(new T.Mesh(tl,ustune(baskiT(1,true),TIS))); govde.add(giydir(mesh([P(new T.TorusGeometry(.128,.032,10,26),'#c9b6dc',0,.655,.01,PI/2)],O),false)); const yaka=govde.children.at(-1), boyun=giydir(new T.Mesh(P(sil(.105,.125,.2,18),'#fff',0,.71,.01),boyali({color:R.ten},true)),false); boyun.add(new T.Mesh(boyun.geometry,INCE)); govde.add(boyun)
  const kolT=kumas(l=>{ for(const o of [0,256]){ l(30+o,440,110+o,410,220+o,445); l(80+o,120,120+o,230,90+o,330) } }), kolU=[0,1].map(()=>hortum(q=>q<.14?.095+q*.55:q>.94?.171-(q-.94)*.20:.158+.013*sin(q*PI),-.07,.42,ustune(kolT),true)),
    KISA=kolU[0].ayar,
    UZUN={yc:q=>.146-.047*q+.014*sin(q*PI),t0:-.07,t1:.9},
    kolA=[0,1].map(()=>hortum(q=>.10+.015*sin(q*PI)-.038*q,.29,1,boyali({color:R.ten},true),true))
  const elG=s=>yogur(birles([kap([0,.05,0],[0,.13,0],.078,.082),kap([-.062,.17,0],[-.095,.285,.015],.036,.034),kap([-.005,.19,0],[-.01,.32,.01],.037,.034),kap([.05,.17,0],[.078,.285,.015],.036,.033),kap([s*.05,.07,.02],[s*.15,.15,.05],.038,.034)],.035),[-.22,-.08,-.14],[.22,.42,.16],.022), el=[1,-1].map(s=>{ const m=yogM(elG(s),R.ten); m.scale.set(.88,.88,.82); return m })
  // kafa: açılıştaki çizimin aynısı. Ölçüler çizimden alındı: göz gözlüğün üstünden bakar, bıyık gözlüğün, sırıtış bıyığın hemen altında
  const kafa=new T.Group(), KO=.77, us=(v,n)=>Math.abs(v)**n, ky=(x,y,z,e=0)=>((us(x/(.545+e),2.25)+us(y/(.635+e),2.25)+us(z/(.5+e),2.25))**(1/2.25)-1)*(.5+e)
  const hg=new T.SphereGeometry(1,48,36); { const p=hg.attributes.position; for(let i=0;i<p.count;i++){ const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1/(us(x/.545,2.25)+us(y/.635,2.25)+us(z/.5,2.25))**(1/2.25); p.setXYZ(i,x*k,y*k,z*k) } hg.computeVertexNormals() }
  const hat=P(hg,R.ten), uv=new Float32Array(hat.attributes.position.count*2); for(let i=0;i<uv.length/2;i++){ const p=hat.attributes.position, z=p.getZ(i); uv[i*2]=z>-.05?(p.getX(i)+.6)/1.2:.01; uv[i*2+1]=z>-.05?(p.getY(i)+.68)/1.36:.01 } hat.setAttribute('uv',new T.BufferAttribute(uv,2))
  const yuzM=(hal,kd)=>tuval(1200,1360,c=>{ c.translate(600,680); c.scale(1000,-1000); const m=R.mor; c.lineCap=c.lineJoin='round'; c.strokeStyle=c.fillStyle=m
    if(hal===2){ c.lineWidth=.024; for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*.215,.225); c.lineTo(s*.11,.165); c.lineTo(s*.215,.115); c.stroke() } }
    else for(const x of [-.172,.172]){ c.fillStyle=m; c.beginPath(); c.ellipse(x,.155,.064,.08,0,0,7); c.fill(); c.globalCompositeOperation='destination-out'; c.beginPath(); c.moveTo(x-.002,.142); c.lineTo(x-.085,.168); c.lineTo(x-.085,.1); c.closePath(); c.fill(); c.globalCompositeOperation='source-over' }
    if(kd&&hal!==2){ c.lineWidth=.02; for(const s of [-1,1]) for(const [a,b,d,e] of [[.04,.215,.085,.262],[.066,.19,.122,.222],[.076,.158,.134,.168]]){ c.beginPath(); c.moveTo(s*(.172+a),b); c.lineTo(s*(.172+d),e); c.stroke() } c.fillStyle='#ff9fd6'; for(const s of [-1,1]){ c.beginPath(); c.ellipse(s*.33,-.12,.07,.045,0,0,7); c.fill() } }
    c.fillStyle=m
    if(hal===1){ c.lineWidth=.022; for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*.1,.29); c.quadraticCurveTo(s*.18,.315,s*.245,.262); c.stroke() } c.beginPath(); c.ellipse(.01,-.365,.068,.092,0,0,7); c.fill(); c.fillStyle=R.lila; c.beginPath(); c.ellipse(.01,-.4,.036,.034,0,0,7); c.fill() }
    else if(hal===2){ c.beginPath(); c.roundRect(-.165,-.44,.33,.185,.07); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-.14,-.415,.28,.135,.045); c.fill(); c.lineWidth=.016; for(const x of [-.07,0,.07]){ c.beginPath(); c.moveTo(x,-.42); c.lineTo(x,-.275); c.stroke() } c.beginPath(); c.moveTo(-.14,-.348); c.lineTo(.14,-.348); c.stroke() }
    else { const agiz=()=>{ c.beginPath(); c.moveTo(-.292,-.205); c.bezierCurveTo(-.17,-.262,.14,-.268,.262,-.168); c.bezierCurveTo(.31,-.13,.322,-.16,.318,-.215); c.bezierCurveTo(.3,-.42,.16,-.545,.0,-.545); c.bezierCurveTo(-.17,-.545,-.29,-.42,-.322,-.25); c.bezierCurveTo(-.33,-.2,-.318,-.192,-.292,-.205); c.closePath() }
      agiz(); c.fill(); c.save(); c.beginPath(); c.moveTo(-.215,-.4); c.bezierCurveTo(-.12,-.33,.12,-.32,.245,-.355); c.bezierCurveTo(.2,-.46,.1,-.51,0,-.51); c.bezierCurveTo(-.1,-.51,-.17,-.47,-.215,-.4); c.fillStyle='#ffffff'; c.fill(); c.restore() } })
  let yuzK=null, kd=false, biyikM; const yuzT=[0,1,2].map(h=>yuzM(h)), yuz=giydir(new T.Mesh(hat,ustune(yuzT[0],R.ten))); kafa.add(yuz)
  // düz çizilen parça kafanın yüzeyine sarılır: gözlük, bıyık, cam parıltısı
  const cok=n=>{ const a=n.length; return (x,y)=>{ let d=9,ic=false; for(let i=0,j=a-1;i<a;j=i++){ const [px,py]=n[i],[qx,qy]=n[j],ex=qx-px,ey=qy-py,wx=x-px,wy=y-py,t=max(0,min(1,(wx*ex+wy*ey)/(ex*ex+ey*ey))),bx=wx-ex*t,by=wy-ey*t; d=min(d,bx*bx+by*by); if(py>y!==qy>y&&x<(qx-px)*(y-py)/(qy-py)+px) ic=!ic } return Math.sqrt(d)*(ic?-1:1) } }
  const sekil=(f,k=7)=>{ const s=new T.Shape(); f(s); return cok(s.getPoints(k).slice(0,-1).map(v=>[v.x,v.y])) }, sar=(f2,u,t)=>(x,y,z)=>max(max(f2(x,y),Math.abs(ky(x,y,z)-u)-t),-z-.03)
  const lens=sekil(s=>{ s.moveTo(-.18,.05); s.bezierCurveTo(-.1,.078,.1,.078,.18,.05); s.bezierCurveTo(.2,-.03,.12,-.125,0,-.125); s.bezierCurveTo(-.12,-.125,-.2,-.03,-.18,.05) })
  const GY=.185, goz=(x,y)=>{ y-=GY; const a=Math.abs(x); return min(lens(a-.205,y+.005),max(Math.abs(y-.04)-.021,-9)) }
  const G={}, geo=ad=>bir('L'+ad,G[ad]), PARLAK=new T.MeshBasicMaterial({color:'#ffffff'}), yildiz=sekil(s=>{ for(let i=0;i<10;i++){ const a=i*PI/5+PI/2, q=i%2?.085:.19; i?s.lineTo(cos(a)*q,sin(a)*q):s.moveTo(cos(a)*q,sin(a)*q) } }), kopru=(x,y)=>max(Math.abs(y-GY-.03)-.02,Math.abs(x)-.13)
  G.goz1=()=>yogur0(sar(goz,.034,.02),[-.68,-.2+GY,-.09],[.68,.14+GY,.64],.0135)
  G.goz2=()=>yogur0(sar((x,y)=>min(min(Math.hypot(Math.abs(x)-.2,y-GY+.02)-.148,kopru(x,y)),max(Math.abs(y-GY-.03)-.018,.3-Math.abs(x))),.034,.022),[-.68,-.24+GY,-.09],[.68,.2+GY,.64],.0145)
  G.goz3=()=>yogur0(sar((x,y)=>{ const a=max(Math.abs(x)-.4,0), b=max(Math.abs(y-GY)-.05,0); return min(Math.hypot(a,b)-.055,max(Math.abs(y-GY)-.03,.3-Math.abs(x))) },.05,.034),[-.7,-.16+GY,-.09],[.7,.16+GY,.66],.0155)
  G.goz4=()=>yogur0(sar((x,y)=>min(min(yildiz(Math.abs(x)-.215,y-GY+.01),kopru(x,y)),max(Math.abs(y-GY-.03)-.018,.34-Math.abs(x))),.034,.022),[-.68,-.24+GY,-.09],[.68,.26+GY,.64],.0145)
  G.isilti=()=>yogur0(sar((x,y)=>{ let d=9; for(const X of [-.235,.175]){ const u=x-X,v=y-GY-.012,c=.92,s=.39; d=min(d,(Math.hypot((u*c+v*s)/.075,(v*c-u*s)/.02)-1)*.022) } return d },.062,.009),[-.4,-.1+GY,.2],[.36,.12+GY,.68],.014)
  const biyik=sekil(s=>{ s.moveTo(-.185,-.2); s.bezierCurveTo(-.15,-.16,-.13,-.1,-.06,-.1); s.bezierCurveTo(-.03,-.1,-.015,-.115,0,-.128); s.bezierCurveTo(.02,-.105,.05,-.09,.085,-.1); s.bezierCurveTo(.13,-.112,.15,-.13,.195,-.128); s.bezierCurveTo(.19,-.18,.13,-.205,.07,-.198); s.bezierCurveTo(.04,-.195,.02,-.188,0,-.18); s.bezierCurveTo(-.05,-.225,-.14,-.235,-.185,-.2) })
  { const m=new T.Mesh(yogur(sar(biyik,.02,.032),[-.24,-.27,.2],[.24,-.06,.62],.016),boyali({color:S},true)); m.renderOrder=2; kafa.add(m); biyikM=m }
  // saç: tek kütle geriye taranır, önde kıvrılan tutam, tepede bir diken, arkada geriye uçan sivri lüleler
  const SAC=R.mor, hiza=(x,z)=>{ const a=Math.atan2(x,z), b=Math.abs(a), k=(p,q)=>{ const t=max(0,min(1,(b-p)/(q-p))); return t*t*(3-2*t) }; let h=.395-.1*k(.3,1.05)+.035*Math.exp(-(((a-.42)/.16)**2)); h+=(-.1-h)*k(1.02,1.14); h+=(.12+.1)*k(1.3,1.42); h+=(-.4-.12+.05*Math.sin(b*9))*k(1.8,2.1); return h }
  const kabuk=(x,y,z)=>{ const o=max(0,y-.2); return max(ky(x,y-.03*o,z+.02,.045+.04*o),(hiza(x,z)-y)*.55) }
  // önde sağa kıvrılan perçem, tepede geriye diken, arkada düz geriye uçan keskin lüleler
  const tut=[lule([[-.02,.52,.38],[.2,.57,.42],[.37,.62,.38],[.3,.82,.3]],.115),lule([[-.34,.47,.3],[-.08,.57,.34],[.18,.59,.38],[.36,.5,.4]],.1),lule([[.16,.57,.2],[-.02,.64,.0],[-.16,.68,-.16],[-.24,.8,-.42]],.1)]
  for(const [x,y,ax,ay,az,r] of [[-.36,.38,-.56,.6,-.86,.125],[.36,.38,.56,.58,-.86,.125],[0,.44,.05,.64,-1.0,.14],[-.4,.2,-.7,.34,-.86,.12],[.4,.2,.7,.32,-.86,.12],[0,.2,-.05,.34,-1.08,.14],[-.3,.0,-.52,.04,-.92,.12],[.3,.0,.52,.02,-.92,.12],[0,-.08,.06,-.06,-.98,.12]]){ const Z=-.36*Math.sqrt(1-(x/.545)**2); tut.push(lule([[x*.85,y+.02,Z+.1],[x*1.03,y,Z-.08],[x+(ax-x)*.55,y+(ay-y)*.3,Z+(az-Z)*.55],[ax,ay,az]],r)) }
  const tutam=birles(tut.flat(),.03), top3=(x,y,z,r)=>(X,Y,Z)=>Math.hypot(X-x,Y-y,Z-z)-r
  G.savruk=()=>yogur0((x,y,z)=>yb(kabuk(x,y,z),tutam(x,y,z),.045),[-.8,-.46,-1.14],[.8,.9,.68],.024)
  G.kisa=()=>yogur0(kabuk,[-.7,-.46,-.66],[.7,.8,.62],.025)
  G.kivircik=()=>yogur0((x,y,z)=>{ const o=max(0,y-.05); return max(ky(x,y-.12*o,z+.03,.15+.1*o)+.03*sin(x*15)*sin(y*15+1)*sin(z*15),(hiza(x,z)-.02-y)*.55) },[-.92,-.46,-.94],[.92,1.12,.84],.028)
  G.topuz=()=>{ const b=top3(0,.86,-.14,.2), h=(x,y,z)=>Math.hypot(Math.hypot(x,z+.12)-.12,y-.7)-.05; return yogur0((x,y,z)=>yb(min(kabuk(x,y,z),h(x,y,z)),b(x,y,z)+.012*sin(y*50+x*20),.03),[-.7,-.46,-.66],[.7,1.14,.62],.025) }
  G.ayrik=()=>yogur0((x,y,z)=>max(kabuk(x,y,z),min(.026-Math.abs(x),z+.12)),[-.7,-.46,-.66],[.7,.8,.62],.022)
  G.kuyruk=()=>yogur0(birles([-1,1].map(s=>lule([[s*.5,.02,-.2],[s*.74,-.22,-.17],[s*.74,-.68,-.08],[s*.6,-1.12,.02]],.21)).flat(),.05),[-1,-1.3,-.5],[1,.3,.3],.03)
  G.uzun=()=>yogur0(birles([-.44,-.24,0,.24,.44].map((x,i)=>lule([[x,.16,-.36+.3*x*x],[x*1.12,-.2,-.5+.5*x*x],[x*1.2,-.62,-.5+.4*x*x],[x*1.1+(i%2?.05:-.05),-1.02,-.42]],.2)).flat(),.07),[-.9,-1.2,-.86],[.9,.4,.1],.032)
  G.mohawk=()=>yogur0(birles([.46,.26,.04,-.18,-.38,-.52].map((z,i)=>kap([0,.42+(i<5?.06:-.12),z*.86],[0,[.86,1.04,1.1,1.02,.84,.54][i],z*1.14-.1],.17,.075)),.07),[-.34,.02,-.92],[.34,1.26,.68],.026)
  G.ense=()=>yogur0((x,y,z)=>max(kabuk(x,y,z),y-.3),[-.7,-.46,-.66],[.7,.36,.62],.028)
  // başlıklar kafayı tam kaplar; ters şapkanın siperi ensede
  const kes01=v=>max(0,min(1,v)), dug=(x,y,z)=>Math.hypot(x,y-.735,z+.02)-.05
  G.bas1=()=>yogur0((x,y,z)=>{ const taç=max(ky(x,y,z,.085),.13+.23*(z/.5)-y), sip=max((Math.hypot(x/.48,max(0,-z-.5)/.7)-1)*.45,Math.abs(y-(-.05-.1*(-z-.5)-.12*x*x))-.024,.4+z); return min(yb(taç,sip,.03),dug(x,y,z)) },[-.72,-.3,-1.3],[.72,.84,.66],.026)
  G.bas2=()=>yogur0((x,y,z)=>{ const taç=max(ky(x,y,z,.085),.3+.3*min(0,z/.5)-y), sip=max((Math.hypot(x/.46,max(0,z-.44)/.62)-1)*.45,Math.abs(y-(.35-.13*(z-.44)-.16*x*x))-.024,.36-z); return min(yb(taç,sip,.03),dug(x,y,z)) },[-.72,-.1,-.72],[.72,.84,1.16],.026)
  G.bas3=()=>yogur0((x,y,z)=>{ const e=.29+.3*min(0,z/.5), u=max(0,y-.45); return min(max(ky(x*.98,y-.14*u,z,.1+.12*u),e-y),max(ky(x,y,z,.15),Math.abs(y-e-.05)-.075)-.012) },[-.78,-.18,-.76],[.78,.96,.76],.026)
  G.bas5=()=>yogur0((x,y,z)=>{ let d=max(ky(x,y,z,.15),.2+.3*min(0,(z-.1)/.5)-y); for(const X of [-.2,0,.2]) d=max(d,.052-Math.hypot(x-X,max(0,Math.abs(z)-.2),max(0,.5-y))); return d },[-.76,-.16,-.74],[.76,.86,.74],.026)
  const KUR={kulaklik:()=>{ const m=giydir(mesh([P(new T.TorusGeometry(.66,.06,10,40,PI),'#ffffff',0,.06,-.02,0,0,0,1,1.06,1),...[-1,1].flatMap(s=>[P(sil(.2,.2,.12,24),'#4b2456',s*.65,-.06,-.03,0,0,PI/2),P(sil(.17,.2,.12,24),'#ffffff',s*.75,-.06,-.03,0,0,-s*PI/2)])],O),false); return m }, toka:()=>giydir(mesh([-1,1].map(s=>P(halka(.1,.045,20),R.pembe,s*.565,-.05,-.19,0,0,s*.75)),O),false)}, kuru={}
  const al=ad=>{ if(!kuru[ad]){ PK='k'+ad; PN=0; HAF=hafif; const o=KUR[ad]?KUR[ad]():ad==='isilti'?new T.Mesh(geo(ad),PARLAK):yogM(geo(ad),SAC); o.renderOrder=2; kafa.add(o); o.traverse(m=>{ m.castShadow=m.receiveShadow=false }); kuru[ad]=o; HAF=false } return kuru[ad] }
  const SAC2=[['savruk'],['kisa'],['kivircik'],['topuz'],['ayrik','kuyruk','toka'],['kisa','uzun'],['mohawk'],[]]
  const adlar=K=>{ const l=[], [u,...kal]=SAC2[K.sac], ort=K.bas&&K.bas!==4; if(u&&!ort) l.push([u,'s']); if(ort&&K.sac<6) l.push(['ense','s']); for(const a of kal) l.push([a,a==='toka'?'':'s']); if(K.bas) l.push([K.bas===4?'kulaklik':'bas'+K.bas,'b']); if(K.goz) l.push(['goz'+K.goz,'g']); if(K.goz===1||K.goz===2) l.push(['isilti','']); return l }
  // kulak ve gümüş halka küpe
  const kulakM=[], kupe=[]; for(const s of [-1,1]){ const kul=birles([kap([s*.54,-.06,-.03],[s*.64,-.03,-.06],.13,.13),kap([s*.54,-.17,-.02],[s*.6,-.2,-.03],.07,.07)],.08), kf=(x,y,z)=>max(kul(x,y,z),Math.abs(z+.04-(Math.abs(x)-.54)*-.25)-.075); const kl=yogM(yogur(kf,s<0?[-.84,-.34,-.24]:[.36,-.34,-.24],s<0?[-.36,.18,.14]:[.84,.18,.14],.024),R.ten); kafa.add(kl); kulakM.push(kl.material)
    const kv=ciz3(kf,[[s*.64,.02,.05],[s*.695,-.03,.05],[s*.65,-.1,.06],[s*.595,-.12,.06]],.017,R.mor), k=mesh([kv],{canli:true}); k.children[0].removeFromParent(); k.renderOrder=2; kafa.add(k)
    const kp=giydir(mesh([P(halka(.082,.026,24),GUM,s*.61,-.345,-.01,0,s*.35)],O),false); kupe.push(kp); kafa.add(kp) }
  // çapraz bel çantası: askı sağ omuzdan sol kalçaya, kese göğüste
  const aski=new T.TorusGeometry(.305,.024,8,40); aski.rotateX(PI/2); aski.scale(1,1,.8); aski.rotateZ(-.9); aski.translate(0,.36,0)
  const canta=giydir(mesh([P(aski,'#4b2456'),P(top(1,20,14),'#ffffff',.01,.37,.27,0,0,-.9,.26,.13,.1),P(kutu(.36,.02,.02),R.mor,.01,.39,.368,0,0,-.9),P(top(.028),GUM,-.1,.5,.33)],O),false); govde.add(canta)
  const sirt=giydir(mesh([P(kutu(.5,.56,.24),'#ffffff',0,.33,-.38),P(kutu(.36,.22,.1),'#d9c9e8',0,.2,-.53),P(kutu(.5,.05,.25),R.mor,0,.5,-.385),P(halka(.06,.018,16),R.mor,0,.64,-.38),...[-1,1].map(s=>P(kutu(.07,.5,.03),'#4b2456',s*.19,.36,.262,.12))],O),false); sirt.visible=false; govde.add(sirt)
  // Ağır yüzeyler ilk gerektiğinde kurulur. hazirla: öteki oyuncular için, her karede en çok ms kadar çalışır; bitince true
  function hazirla(K,ms){ const son=performance.now()+ms, a=adlar(K).map(a=>a[0]).find(a=>G[a]&&!ONB.has('L'+a)); if(a){ if(!YARIM.has(a)){ YAV=true; YARIM.set(a,G[a]()); YAV=false } const it=YARIM.get(a); do{ const q=it.next(); if(q.done){ ONB.set('L'+a,q.value); YARIM.delete(a); break } }while(performance.now()<son); return false }
    if(K.kirpik) for(const h of [0,1,2]) if(!ONB.has('t'+(100+h))){ ti=100+h; yuzM(h,true); return false } if(!ONB.has('D'+K.desen)){ desenT(K.desen); return false } return true }
  const KOYU=[0,6,7,11], renkle=(m,k)=>m.color.set(k); let basK=null
  function gor(K){ kd=!!K.kirpik; for(const a in kuru) kuru[a].visible=false; basK=null; for(const [a,t] of adlar(K)){ const o=al(a); o.visible=true; if(t==='s') renkle(o.material,K.sacR?PAL[K.sacR][1]:SAC); if(t==='b'){ basK=o; renkle(o.material,K.basR?PAL[K.basR][1]:K.bas===4?'#6a4a78':'#160a1a') } if(t==='g') renkle(o.material,K.gozR?PAL[K.gozR][1]:R.mor) }
    const ten=TEN[K.ten][1]; for(const m of [yuz.material,boyun.material,...kulakM,...[...kolA,...bacA,...el].map(o=>o.material)]) renkle(m,ten); for(const o of kupe) o.visible=!!K.kupe; biyikM.visible=!!K.biyik; renkle(biyikM.material,K.sacR?PAL[K.sacR][1]:S)
    const uR=K.ustR?PAL[K.ustR][1]:TIS, aR=K.altR?PAL[K.altR][1]:PAN; renkle(govde.material,uR); govde.material.map=baskiT(K.baski,KOYU.includes(K.ustR)); renkle(yaka.material,uR); for(const k of kolU){ renkle(k.material,uR); k.visible=K.ust!==2; k.ayar=K.ust===1?UZUN:KISA } for(const k of kolA) k.ayar={...k.ayar,t0:K.ust===2?-.035:K.ust===1?.86:.32}
    for(const b of bac){ renkle(b.material,aR); b.ayar=K.alt?SORT:PANT } for(const b of bacA) b.visible=!!K.alt; for(const a of ayak) renkle(a.children[0].material,PAL[K.ayakR][1]); canta.visible=K.canta===1; sirt.visible=K.canta===2; for(const c of [canta,sirt]) renkle(c.material,PAL[K.cantaR][1])
    if(kd&&!yuzK){ yuzK=[0,1,2].map(h=>{ ti=100+h; return yuzM(h,true) }) } yuz.material.map=(kd?yuzK:yuzT)[0]; kay.sec(K) }
  kafa.scale.setScalar(KO)
  ic.add(...bac,...bacA,...ayak,govde,...kolU,...kolA,...el,kafa); kok.traverse(o=>{ o.castShadow=o.receiveShadow=false })
  const golge=new T.Mesh(new T.CircleGeometry(.85,28),new T.MeshBasicMaterial({color:'#310633',transparent:true,opacity:.34,depthWrite:false})); golge.rotation.x=-PI/2; golge.renderOrder=3
  // poz: kalça, ayaklar, eller kaykay ekseninde verilir; gerisi hesaplanır
  const b=[V(),V()], c=[V(),V()], o=[V(),V()], d=V(), dz=V(), bak=V(), yan=V(), ust=V(), kalcaYan=V(), bilek=V(), kolYon=V(), elY=V(), elZ=V(), elX=V(), elGovde=V(), elM=new T.Matrix4()
  function poz({kalca,ayaklar,eller,don=-1.35,kalcaDon=don,egil=0,yat=0,bas=1.15,basX=0,basZ=0,ayakD=[-1.35,-1.35],ayakE=0,kolSerbest=false,kolDenge=1}){
    Q.setFromEuler(new T.Euler(egil,don,yat,'YXZ')); govde.position.copy(kalca); govde.quaternion.copy(Q); bak.set(0,0,1).applyQuaternion(Q); yan.set(1,0,0).applyQuaternion(Q); ust.copy(UST).applyQuaternion(Q)
    kalcaYan.set(Math.cos(kalcaDon),0,-Math.sin(kalcaDon))
    for(const i of [0,1]){ const s=i?-1:1; b[i].copy(kalca).addScaledVector(kalcaYan,s*.135).addScaledVector(ust,-.1); c[i].copy(ayaklar[i]); c[i].y+=.17; dz.copy(bak).addScaledVector(yan,s*.55); eklem(b[i],c[i],.665,.645,dz,d); bac[i].kur(b[i],d,c[i],dz); bacA[i].kur(b[i],d,c[i],dz); ayak[i].position.copy(ayaklar[i]); ayak[i].rotation.set(i?ayakE:0,ayakD[i],0,'YXZ')
      o[i].copy(kalca).addScaledVector(ust,.515).addScaledVector(yan,s*.255)
      kolYon.subVectors(eller[i],o[i])
      const mesafe=kolYon.length(), azami=kolSerbest?.91:.797
      bilek.copy(o[i]).addScaledVector(kolYon,min(1,azami/max(.0001,mesafe)))
      dz.copy(bak).multiplyScalar(-.84+.21*kolDenge).addScaledVector(yan,s*(.18+.55*kolDenge)).addScaledVector(ust,-.13-.21*kolDenge)
      eklem(o[i],bilek,.39,.415,dz,d)
      kolU[i].kur(o[i],d,bilek,dz); kolA[i].kur(o[i],d,bilek,dz)
      el[i].position.copy(bilek)
      elY.subVectors(bilek,d).normalize()
      elGovde.copy(yan).multiplyScalar(-s).addScaledVector(bak,.32).addScaledVector(ust,-.13)
      elZ.copy(elGovde).addScaledVector(elY,-elGovde.dot(elY))
      if(elZ.lengthSq()<.01) elZ.copy(bak).addScaledVector(elY,-bak.dot(elY))
      if(elZ.lengthSq()<.01) elZ.copy(ust).addScaledVector(elY,-ust.dot(elY))
      elZ.normalize(); elX.crossVectors(elY,elZ).normalize()
      el[i].quaternion.setFromRotationMatrix(elM.makeBasis(elX,elY,elZ))
    }
    kafa.position.copy(kalca).addScaledVector(ust,1.2); kafa.quaternion.copy(Q).multiply(new T.Quaternion().setFromEuler(new T.Euler(basX-egil*.8,bas,basZ-yat*.7,'YXZ'))) }
  HAF=false
  function giysi(ruzgar,darbe,yat){
    if(basK) basK.rotation.x=-.045*ruzgar+.07*darbe
    canta.rotation.z=yat*.23; canta.position.y=.022*ruzgar-.056*darbe
    govde.scale.z=1+.028*ruzgar; govde.scale.x=1+.026*darbe
  }
  return {hazirla,giysi,cepli:()=>!el[1].visible,kok,ic,tahta,kay:kay.g,uc:kay.uc,kis:kay.kis,golge,poz,cep:k=>{ el[1].visible=!k },gor,yuzS:k=>{ const m=(kd?yuzK:yuzT)[k|0]; if(yuz.material.map!==m) yuz.material.map=m }}
}
