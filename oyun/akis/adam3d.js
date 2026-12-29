// Umut'un ilk karakteri 3D: diz ve dirsekleri bükülen iskelet, geriye savrulan saç, burnundaki gözlük, gümüş halka küpe.
// Her şey kaykay eksenindedir: +z gidiş yönü, gövde -x'e bakar (yan duruş).
import * as T from 'three'
import {P,R,kutu,sil,top,halka,mesh,tuval,boyali,cizgiM} from './oda.js'
const O={ince:true,canli:true}, {PI,sin,cos,max,min}=Math, V=(x,y,z)=>new T.Vector3(x,y,z), UST=V(0,1,0), S='#24082a', TIS='#17051b', PAN='#33123c', GUM='#dce6f4', Q=new T.Quaternion(), A1=V(), A2=V(), A3=V()
// ---- Yoğurma: yumuşak birleşen kapsüllerden tek parça yüzey (saç, el, ayakkabı)
const yb=(a,b,k)=>{ const h=max(k-Math.abs(a-b),0)/k; return min(a,b)-h*h*k*.25 }
const kap=(a,b,r1,r2)=>{ const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], L=d[0]*d[0]+d[1]*d[1]+d[2]*d[2]||1e-6; return (x,y,z)=>{ x-=a[0]; y-=a[1]; z-=a[2]; const t=max(0,min(1,(x*d[0]+y*d[1]+z*d[2])/L)); return Math.hypot(x-d[0]*t,y-d[1]*t,z-d[2]*t)-r1-(r2-r1)*t } }
const birles=(f,k)=>(x,y,z)=>{ let d=9; for(const g of f) d=yb(d,g(x,y,z),k); return d }
function lule(n,r){ const e=new T.CatmullRomCurve3(n.map(p=>V(...p))), p=e.getPoints(9), f=[]; for(let i=0;i<9;i++){ const q=k=>r*(k<.4?.8+k*.5:max(0,1-(k-.4)/.6))+.004; f.push(kap(p[i].toArray(),p[i+1].toArray(),q(i/9),q((i+1)/9))) } return f } // uca doğru incelen saç lülesi
function yogur(f,a,b,h){ // yüzey ağı: işaret değiştiren her hücreye bir köşe
  const n=[0,1,2].map(i=>Math.ceil((b[i]-a[i])/h)+1), S=n[0]*n[1], F=new Float32Array(S*n[2]), id=new Int32Array(S*n[2]).fill(-1), p=[], N=[], ix=[], at=(i,j,k)=>i+j*n[0]+k*S
  const K=4, UZ=h*K*.87*2.8 // yüzeyden uzak bloklar tek ölçümle geçilir
  for(let k=0;k<n[2];k+=K) for(let j=0;j<n[1];j+=K) for(let i=0;i<n[0];i+=K){ const m=f(a[0]+(i+1.5)*h,a[1]+(j+1.5)*h,a[2]+(k+1.5)*h), uz=Math.abs(m)>UZ; for(let c=k;c<min(k+K,n[2]);c++) for(let b=j;b<min(j+K,n[1]);b++) for(let e=i;e<min(i+K,n[0]);e++) F[at(e,b,c)]=uz?m:f(a[0]+e*h,a[1]+b*h,a[2]+c*h) }
  for(let k=0;k<n[2]-1;k++) for(let j=0;j<n[1]-1;j++) for(let i=0;i<n[0]-1;i++){ let c=0,x=0,y=0,z=0; const g=(A,B,C)=>F[at(i+A,j+B,k+C)]; for(let u=0;u<2;u++) for(let v=0;v<2;v++) for(const [P1,P2] of [[[0,u,v],[1,u,v]],[[u,0,v],[u,1,v]],[[u,v,0],[u,v,1]]]){ const m=g(...P1), q=g(...P2); if(m<0!==q<0){ const t=m/(m-q); x+=P1[0]+(P2[0]-P1[0])*t; y+=P1[1]+(P2[1]-P1[1])*t; z+=P1[2]+(P2[2]-P1[2])*t; c++ } }
    if(!c) continue; id[at(i,j,k)]=p.length/3; const X=a[0]+(i+x/c)*h,Y=a[1]+(j+y/c)*h,Z=a[2]+(k+z/c)*h,e=.012; let nx=f(X+e,Y,Z)-f(X-e,Y,Z),ny=f(X,Y+e,Z)-f(X,Y-e,Z),nz=f(X,Y,Z+e)-f(X,Y,Z-e); const l=Math.hypot(nx,ny,nz)||1; p.push(X,Y,Z); N.push(nx/l,ny/l,nz/l) }
  const yuz=(q,w,e,r,t)=>{ if(min(q,w,e,r)<0) return; t?ix.push(q,w,e,q,e,r):ix.push(q,e,w,q,r,e) }
  for(let k=1;k<n[2]-1;k++) for(let j=1;j<n[1]-1;j++) for(let i=1;i<n[0]-1;i++){ const o=F[at(i,j,k)]<0; if(o!==F[at(i+1,j,k)]<0) yuz(id[at(i,j-1,k-1)],id[at(i,j,k-1)],id[at(i,j,k)],id[at(i,j-1,k)],o); if(o!==F[at(i,j+1,k)]<0) yuz(id[at(i-1,j,k-1)],id[at(i-1,j,k)],id[at(i,j,k)],id[at(i,j,k-1)],o); if(o!==F[at(i,j,k+1)]<0) yuz(id[at(i-1,j-1,k)],id[at(i,j-1,k)],id[at(i,j,k)],id[at(i-1,j,k)],o) }
  const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(p,3)); g.setAttribute('normal',new T.Float32BufferAttribute(N,3)); g.setAttribute('yn',g.attributes.normal); g.setIndex(ix); return g }
// Yüzeye oturan ince çizgi (kıvrım, saç teli)
function ciz3(f,n,r,renk){ const e=new T.CatmullRomCurve3(n.map(p=>V(...p))), pt=e.getPoints(14).map(q=>{ for(let i=0;i<5;i++){ const h=.01,d=f(q.x,q.y,q.z), g=V(f(q.x+h,q.y,q.z)-d,f(q.x,q.y+h,q.z)-d,f(q.x,q.y,q.z+h)-d).normalize(); q.addScaledVector(g,-d+.004) } return q }), c=new T.CatmullRomCurve3(pt), g=new T.TubeGeometry(c,16,r,5,false), p=g.attributes.position; for(let i=0;i<=16;i++){ const m=c.getPointAt(i/16), k=sin(i/16*PI)**.6; for(let j=0;j<=5;j++){ const q=i*6+j; p.setXYZ(q,m.x+(p.getX(q)-m.x)*k,m.y+(p.getY(q)-m.y)*k,m.z+(p.getZ(q)-m.z)*k) } } return P(g,renk) }
const CIZGI=cizgiM(.038), KENAR=cizgiM(.092,'1.,.95,1.',{depthWrite:false}) // koyu kontur + ilk çizimdeki açık çıkartma kenarı
function giydir(m,kontur=true){ m.renderOrder=2; m.frustumCulled=false; for(const c of m.children) c.renderOrder=2; if(kontur){ const c=new T.Mesh(m.geometry,CIZGI); c.renderOrder=2; c.frustumCulled=false; m.add(c) } const k=new T.Mesh(m.geometry,KENAR); k.renderOrder=1; k.frustumCulled=false; m.add(k); return m }
const yogM=(g,renk)=>giydir(new T.Mesh(g,boyali({color:renk},true)))
// Bükülen hortum: kol ve bacak eklemsiz, tek parça kıvrılır
function hortum(yc,t0,t1,mat){ const n=18,m=16,g=new T.BufferGeometry(), N=(n+1)*(m+1), p=new T.BufferAttribute(new Float32Array(N*3),3), nr=new T.BufferAttribute(new Float32Array(N*3),3), uv=new Float32Array(N*2), ix=[]
  for(let i=0;i<=n;i++) for(let j=0;j<=m;j++){ uv[(i*(m+1)+j)*2]=j/m; uv[(i*(m+1)+j)*2+1]=1-i/n; if(i<n&&j<m){ const a=i*(m+1)+j,b=a+m+1; ix.push(a,a+1,b,b,a+1,b+1) } }
  g.setAttribute('position',p); g.setAttribute('normal',nr); g.setAttribute('yn',nr); g.setAttribute('uv',new T.BufferAttribute(uv,2)); g.setIndex(ix); const o=giydir(new T.Mesh(g,mat)), M=V(),C=V(),X=V(),Y=V(),TT=V()
  o.kur=(a,b,c,ref)=>{ M.copy(a).add(c).multiplyScalar(.5); C.copy(b).addScaledVector(V().subVectors(b,M),.45); for(let i=0;i<=n;i++){ const q=i/n, t=t0+(t1-t0)*q, s=1-t; M.set(0,0,0).addScaledVector(a,s*s).addScaledVector(C,2*s*t).addScaledVector(c,t*t); TT.set(0,0,0).addScaledVector(a,-2*s).addScaledVector(C,2*s-2*t).addScaledVector(c,2*t).normalize(); X.copy(ref).addScaledVector(TT,-ref.dot(TT)).normalize(); Y.crossVectors(TT,X); const r=yc(q); for(let j=0;j<=m;j++){ const u=j/m*PI*2,k=cos(u),l=sin(u),w=(i*(m+1)+j)*3; for(let v=0;v<3;v++){ const e=v?v<2?'y':'z':'x', d=X[e]*k+Y[e]*l; p.array[w+v]=M[e]+d*r; nr.array[w+v]=d } } } p.needsUpdate=nr.needsUpdate=true }; return o }
const kumas=(renk,f)=>tuval(512,512,(c)=>{ c.fillStyle=renk; c.fillRect(0,0,512,512); c.strokeStyle='#b08ad6'; c.lineCap='round'; f((x,y,a,b,d,e,w=7)=>{ c.lineWidth=w; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(a,b,d,e); c.stroke() },c) })
const kes=(f,d)=>{ const s=new T.Shape(); f(s); return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.008,bevelThickness:.01,bevelSegments:1,curveSegments:14}) }
function eklem(a,b,l1,l2,yon,out){ A1.subVectors(b,a); let d=A1.length(); const e=min(d,(l1+l2)*.995); A1.normalize(); const c=(l1*l1+e*e-l2*l2)/(2*e), h=Math.sqrt(max(0,l1*l1-c*c)); A2.copy(yon).addScaledVector(A1,-yon.dot(A1)).normalize(); return out.copy(a).addScaledVector(A1,c*(d/e)).addScaledVector(A2,h) }
export function kaykayYap(){
  const g=new T.Group(), w=.66, l=2.35, gd=new T.BoxGeometry(w,.07,l,8,1,22), p=gd.attributes.position
  for(let i=0;i<p.count;i++){ const z=p.getZ(i), u=Math.abs(z)/(l/2), k=u>.7?Math.sqrt(max(0,1-((u-.7)/.3)**2)):1; p.setX(i,p.getX(i)*max(.18,k)); if(u>.62) p.setY(i,p.getY(i)+((u-.62)/.38)**1.5*.24) } gd.computeVertexNormals()
  const ust=gd.clone(); ust.scale(.97,.3,.985); const pr=[P(gd,R.sari),P(ust,'#3b1745',0,.045,0)]
  for(const z of [-.68,.68]){ pr.push(P(kutu(.2,.12,.26),GUM,0,-.09,z),P(sil(.045,.045,.72,10),GUM,0,-.17,z,0,0,PI/2)); for(const s of [-1,1]) pr.push(P(sil(.135,.135,.17,16),R.mercan,s*.32,-.2,z,0,0,PI/2),P(sil(.06,.06,.18,10),R.krem,s*.32,-.2,z,0,0,PI/2)) }
  const E=.13
  g.add(giydir(mesh(pr,O),false)); const uc=mesh([P(new T.CylinderGeometry(.03,.085,.24,12),'#ffffff',0,0,0,-PI/2+E)],O); uc.visible=false
  const sg=new T.BoxGeometry(.8,.09,3.3,10,1,30), q=sg.attributes.position; for(let i=0;i<q.count;i++){ const z=q.getZ(i), u=Math.abs(z)/1.65, k=u>.74?Math.sqrt(max(0,1-((u-.74)/.26)**2)):1-.13*cos(u/.74*PI/2); q.setX(i,q.getX(i)*max(.14,k)); if(u>.7) q.setY(i,q.getY(i)+((u-.7)/.3)**1.7*.34) } sg.computeVertexNormals()
  const su=sg.clone(); su.scale(.95,.3,.985); const kr=[P(sg,R.sari),P(su,R.mor,0,.05,0)]; for(const z of [-.62,.62]) kr.push(P(kutu(.5,.05,.42),R.cam,0,.085,z),P(kutu(.1,.34,.4),R.mercan,.24,.22,z,0,0,-.18),P(kutu(.52,.09,.12),R.pembe,0,.32,z+.1)); for(const z of [-1.12,1.12]) kr.push(P(sil(.15,.15,.03,5),R.sari,0,.085,z))
  const kar=giydir(mesh(kr,O),false), tek=[...g.children]; kar.position.y=-.03; kar.visible=false; g.add(kar); return {g,uc,kis:k=>{ for(const c of tek) c.visible=!k; kar.visible=k }}
}
export function adamYap(){
  const kok=new T.Group(), ic=new T.Group(), kay=kaykayYap(), tahta=new T.Group(); kay.g.position.y=.335; tahta.add(kay.g); kok.add(tahta,ic)
  // bacak: bol paça, dizde kendiliğinden kıvrılır
  const panT=kumas(PAN,l=>{ for(const o of [0,256]){ l(60+o,60,80+o,170,50+o,250); l(150+o,40,140+o,120,165+o,200); l(20+o,300,90+o,335,170+o,290); l(200+o,350,150+o,390,70+o,380); l(30+o,455,90+o,425,150+o,450); l(180+o,470,215+o,445,246+o,462) } })
  const bac=[0,1].map(()=>hortum(q=>q<.04?.12+q*2:q>.96?.245-(q-.96)*2.6:.2+.03*sin(q*PI)+.045*q*q,0,1,boyali({map:panT},true)))
  const ayS=birles([kap([0,.14,-.14],[0,.13,.0],.12,.125),kap([0,.12,.0],[0,.105,.24],.12,.135)],.08), ayG=yogur((x,y,z)=>max(ayS(x*1.02,y,z),.045-y),[-.2,-.03,-.34],[.2,.32,.44],.028)
  const ayak=[0,1].map(()=>{ const g=new T.Group(); g.add(yogM(ayG,'#ffffff'),giydir(mesh([P(sil(.155,.165,.075,18),'#ffffff',0,.035,-.14),P(sil(.158,.168,.075,18),'#ffffff',0,.035,.235),P(kutu(.32,.075,.375),'#ffffff',0,.035,.047),P(kutu(.15,.02,.03),R.lila,0,.265,.02,.35),P(kutu(.15,.02,.03),R.lila,0,.255,.09,.35)],O),false)); return g })
  // gövde: bol tişört, omuzdan yumuşak iner; sırtında UMUT
  const tisT=tuval(1024,512,c=>{ c.fillStyle=TIS; c.fillRect(0,0,1024,512); c.strokeStyle='#b08ad6'; c.lineCap='round'; c.lineWidth=7; for(const [x,y,a,b,d,e] of [[70,150,120,260,90,360],[940,150,900,260,935,360],[190,440,256,470,330,440],[330,250,300,330,240,370],[690,440,760,470,850,445],[590,400,560,440,500,455]]){ c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(a,b,d,e); c.stroke() } c.font='150px Anton'; c.textAlign='center'; c.fillStyle='#f4ff36'; c.fillText('UMUT',512,330,330) })
  const tl=new T.LatheGeometry(new T.SplineCurve([[.02,-.13],[.3,-.13],[.355,-.09],[.35,.08],[.335,.28],[.325,.44],[.27,.57],[.17,.645],[.1,.665]].map(v=>new T.Vector2(...v))).getPoints(26),36,0); tl.scale(1.08,1,.8); { const u=tl.attributes.uv; for(let i=0;i<u.count;i++) u.setX(i,u.getX(i)) } tl.computeVertexNormals(); tl.setAttribute('yn',tl.attributes.normal)
  const govde=giydir(new T.Mesh(tl,boyali({map:tisT},true))); govde.add(giydir(mesh([P(sil(.105,.125,.2,18),R.ten,0,.71,.01),P(new T.TorusGeometry(.128,.032,10,26),PAN,0,.655,.01,PI/2)],O),false))
  const kolT=kumas(TIS,l=>{ for(const o of [0,256]){ l(30+o,440,110+o,410,220+o,445); l(80+o,120,120+o,230,90+o,330) } }), kolU=[0,1].map(()=>hortum(q=>q<.12?.06+q*.85:q>.95?.2-(q-.95)*2.4:.165+.04*q,-.06,.52,boyali({map:kolT},true))), kolA=[0,1].map(()=>hortum(q=>.088-.018*q,.3,1,boyali({color:R.ten},true)))
  const elG=s=>yogur(birles([kap([0,.05,0],[0,.13,0],.078,.082),kap([-.062,.17,0],[-.095,.285,.015],.036,.034),kap([-.005,.19,0],[-.01,.32,.01],.037,.034),kap([.05,.17,0],[.078,.285,.015],.036,.033),kap([s*.05,.07,.02],[s*.15,.15,.05],.038,.034)],.035),[-.22,-.08,-.14],[.22,.42,.16],.022), el=[1,-1].map(s=>yogM(elG(s),R.ten))
  // kafa: yüz çizimi önden düz izdüşümle kürenin üstüne oturur
  const kafa=new T.Group(), hg=new T.SphereGeometry(.5,40,30); { const p=hg.attributes.position; for(let i=0;i<p.count;i++){ let x=p.getX(i),y=p.getY(i),z=p.getZ(i); x*=.98-max(0,-y)*.24; y*=1.08; z*=.95; p.setXYZ(i,x,y,z) } hg.computeVertexNormals() }
  const hat=P(hg.clone(),R.ten), uv=new Float32Array(hat.attributes.position.count*2); for(let i=0;i<uv.length/2;i++){ const x=hat.attributes.position.getX(i),y=hat.attributes.position.getY(i),z=hat.attributes.position.getZ(i); uv[i*2]=z>-.05?x+.5:.01; uv[i*2+1]=z>-.05?(y+.54)/1.08:.01 } hat.setAttribute('uv',new T.BufferAttribute(uv,2))
  const yuzM=(ag)=>tuval(1024,1104,c=>{ c.fillStyle=R.ten; c.fillRect(0,0,1024,1104); const m=R.mor; c.lineCap=c.lineJoin='round'
    for(const x of [372,652]){ c.fillStyle=m; c.beginPath(); c.ellipse(x,430,40,62,0,0,7); c.fill(); c.fillStyle=R.ten; c.beginPath(); c.moveTo(x+2,432); c.lineTo(x-62,404); c.lineTo(x-52,466); c.fill() }
    if(!ag){ c.fillStyle=R.ten; c.fillRect(310,350,404,52); c.strokeStyle=m; c.lineWidth=15; for(const x of [372,652]){ c.beginPath(); c.moveTo(x-52,404); c.quadraticCurveTo(x,392,x+52,402); c.stroke() } } // havalı bakış: kapaklar yarı inik
    c.strokeStyle=m; c.lineWidth=20; c.beginPath(); if(ag){ c.moveTo(324,350); c.quadraticCurveTo(372,310,420,334); c.moveTo(604,334); c.quadraticCurveTo(652,310,700,350) } else { c.moveTo(316,352); c.quadraticCurveTo(370,336,428,356); c.moveTo(600,338); c.quadraticCurveTo(660,284,716,326) } c.stroke()
    c.fillStyle=m; if(ag){ c.beginPath(); c.ellipse(512,838,62,82,0,0,7); c.fill(); c.fillStyle=R.lila; c.beginPath(); c.ellipse(512,884,34,26,0,0,7); c.fill() }
    else { c.beginPath(); c.moveTo(392,838); c.quadraticCurveTo(560,868,716,756); c.quadraticCurveTo(722,872,596,916); c.quadraticCurveTo(470,934,392,838); c.fill(); c.fillStyle='#ffffff'; c.beginPath(); c.moveTo(446,862); c.quadraticCurveTo(580,874,692,798); c.quadraticCurveTo(684,862,590,888); c.quadraticCurveTo(500,898,446,862); c.fill(); c.strokeStyle=m; c.lineWidth=16; c.beginPath(); c.moveTo(690,734); c.quadraticCurveTo(742,740,740,798); c.stroke(); c.beginPath(); c.moveTo(376,818); c.quadraticCurveTo(376,846,402,852); c.stroke() } })
  const gul=yuzM(0), sas=yuzM(1), yuz=new T.Mesh(hat,boyali({map:gul},true)); kafa.add(yuz)
  const cam=x=>P(kes(s=>{ s.moveTo(x-.17,.045); s.lineTo(x+.17,.045); s.bezierCurveTo(x+.17,-.14,x-.17,-.14,x-.17,.045) },.03),R.mor,0,.015,.455,-.1)
  kafa.add(mesh([P(hat.clone().deleteAttribute('uv'),R.ten,0,0,0,0,0,0,.985),cam(-.19),cam(.19),P(kutu(.1,.03,.03),R.mor,0,.05,.48),P(kutu(.03,.035,.5),R.mor,-.452,.05,.23,0,.3),P(kutu(.03,.035,.5),R.mor,.452,.05,.23,0,-.3),P(kutu(.1,.02,.012),'#ffffff',-.21,.03,.495,-.1,0,-.3),P(kutu(.1,.02,.012),'#ffffff',.17,.03,.495,-.1,0,-.3),
    P(kes(s=>{ s.moveTo(0,.03); s.bezierCurveTo(.06,.075,.12,.02,.24,.05); s.bezierCurveTo(.2,-.06,.08,-.06,0,-.015); s.bezierCurveTo(-.08,-.06,-.2,-.06,-.24,.05); s.bezierCurveTo(-.12,.02,-.06,.075,0,.03) },.05),S,0,-.135,.435,.1),P(top(.05),R.ten,0,-.045,.49,0,0,0,1,.9,.9),
    ...[-1,1].flatMap(s=>[P(top(.13,16,12),R.ten,s*.5,-.03,-.02,0,s*.3,0,.55,1.1,.9),P(top(.06),'#e7c9e8',s*.555,-.03,.02,0,0,0,.35,1.1,.8),P(halka(.1,.02,26),GUM,s*.55,-.26,-.01,0,s*.5),P(top(.026),GUM,s*.55,-.15,.0)])],O))
  // ters şapka: siyah, yüksek ve dik tepeli, düz geniş siperli, arkası kapalı; altından kısa saç görünür
  const kep=(r,m)=>(x,y,z)=>(Math.hypot(x/r[0],(y-m[0])/r[1],(z-m[1])/r[2])-1)*.5, KEP='#21092b', DIK='#7a52a6'
  const sapE=(x,y,z)=>(.12+.27*z-y)*.96, us=(v,n)=>Math.abs(v)**n
  const sapF=(x,y,z)=>max(((us(x/.565,2.7)+us((y-.05)/.63,2.7)+us((z+.03)/.565,2.7))**(1/2.7)-1)*.5,sapE(x,y,z))
  const siperY=(x,z)=>.0+.12*(z+.5)-.1*x*x, siperF=(x,y,z)=>max(max(Math.abs(y-siperY(x,z))-.024,((us(x/.5,2.4)+us((z+.46)/.66,2.4))**(1/2.4)-1)*.45),z+.4)
  kafa.add(yogM(yogur((x,y,z)=>yb(sapF(x,y,z),siperF(x,y,z),.02),[-.66,-.3,-1.2],[.66,.76,.62],.024),KEP))
  { const pr=[P(top(.06,14,10),KEP,0,.685,-.03,0,0,0,1,.55,1)]; kafa.add(giydir(mesh(pr,O),false)); const ek=(l)=>{ const m=mesh(l,{canli:true}); m.children[0].removeFromParent(); m.renderOrder=2; kafa.add(m) }
    const u=kes(c=>{ c.moveTo(-.12,.13); c.lineTo(-.045,.13); c.lineTo(-.045,-.03); c.absarc(0,-.03,.045,PI,PI*2,false); c.lineTo(.045,.13); c.lineTo(.12,.13); c.lineTo(.12,-.03); c.absarc(0,-.03,.12,0,-PI,true); c.lineTo(-.12,.13) },.05); u.scale(1.3,1.45,1); ek([P(u,DIK,0,.3,-.55,.16,PI,0)])
    const dik=[]; for(let i=0;i<6;i++){ const a=i/6*PI*2, n=[]; for(let q=0;q<=6;q++){ const t=.12+q/6*1.35; n.push([sin(a)*sin(t)*.56,.05+cos(t)*.62,-.03+cos(a)*sin(t)*.56]) } const l=n.filter(v=>sapE(...v)<-.03&&!(i===3&&v[1]<.52)); if(l.length>2) dik.push(ciz3(sapF,l,.007,DIK)); const g=[sin(a+PI/6)*.36,.55,-.03+cos(a+PI/6)*.36]; dik.push(P(halka(.022,.008,10),DIK,g[0]*1.06,.555,g[2]*1.06,-PI/2+.7*cos(a+PI/6),.7*sin(a+PI/6),0)) }
    for(const r of [.8,.9]){ const n=[]; for(let q=0;q<=12;q++){ const a=(q/12-.5)*2.5, x=sin(a)*.5*r, z=-.46-cos(a)*.66*r; n.push([x,siperY(x,z)+.03,z]) } dik.push(ciz3(siperF,n,.006,DIK)) } ek(dik)
    { const x=-.24, z=-.86; ek([P(sil(.1,.1,.012,22),'#ffd23f',x,siperY(x,z)+.045,z,-.12),P(halka(.074,.007,22),R.mor,x,siperY(x,z)+.053,z,PI/2-.12),P(kutu(.022,.01,.07),R.mor,x-.026,siperY(x,z)+.053,z,-.12),P(kutu(.022,.01,.07),R.mor,x+.026,siperY(x,z)+.053,z,-.12),P(kutu(.07,.01,.02),R.mor,x,siperY(x,z)+.05,z-.03,-.12)]) } }
  const L1=[], u=(n,r)=>L1.push(lule(n,r))
  for(const s of [-1,1]){ L1.push([kap([s*.462,.14,.03],[s*.472,-.09,.075],.055,.016)]); for(const [a,l] of [[.95,.06],[.5,.09],[.14,.07]]){ const X=s*sin(a)*.47, Z0=-.03-cos(a)*.44; u([[X,.0,Z0],[X*1.02,-.14,Z0-.02],[X*1.03,-.2-l*.4,Z0-.02],[X*1.1,-.24-l,Z0-.08]],.085) } }
  const sf=birles(L1.flat(),.05), alt=(x,y,z)=>max(max(kep([.512,.53,.495],[.04,-.02])(x,y,z),-.13-y+Math.abs(x)*.12),max(z-.0,y-.2)); kafa.add(yogM(yogur((x,y,z)=>yb(alt(x,y,z),sf(x,y,z),.05),[-.64,-.46,-.7],[.64,.72,.72],.024),S))
  for(const m of [...kafa.children]) if(m.geometry&&!m.children.some(c=>c.material===KENAR)&&m!==yuz&&m.children.length) giydir(m,false); yuz.renderOrder=2
  ic.add(...bac,...ayak,govde,...kolU,...kolA,...el,kafa); kok.traverse(o=>{ o.castShadow=o.receiveShadow=false })
  const golge=new T.Mesh(new T.CircleGeometry(.85,28),new T.MeshBasicMaterial({color:'#310633',transparent:true,opacity:.34,depthWrite:false})); golge.rotation.x=-PI/2; golge.renderOrder=3
  // poz: kalça, ayaklar, eller kaykay ekseninde verilir; gerisi hesaplanır
  const b=[V(),V()], c=[V(),V()], o=[V(),V()], d=V(), dz=V(), bak=V(), yan=V(), ust=V()
  function poz({kalca,ayaklar,eller,don=-1.35,egil=0,yat=0,bas=1.15,basX=0,basZ=0,ayakD=[-1.35,-1.35]}){
    Q.setFromEuler(new T.Euler(egil,don,yat,'YXZ')); govde.position.copy(kalca); govde.quaternion.copy(Q); bak.set(0,0,1).applyQuaternion(Q); yan.set(1,0,0).applyQuaternion(Q); ust.copy(UST).applyQuaternion(Q)
    for(const i of [0,1]){ const s=i?-1:1; b[i].copy(kalca).addScaledVector(yan,s*.15).addScaledVector(ust,-.1); c[i].copy(ayaklar[i]); c[i].y+=.17; dz.copy(bak).addScaledVector(yan,s*.55); eklem(b[i],c[i],.5,.48,dz,d); bac[i].kur(b[i],d,c[i],dz); ayak[i].position.copy(ayaklar[i]); ayak[i].rotation.set(0,ayakD[i],0)
      o[i].copy(kalca).addScaledVector(ust,.54).addScaledVector(yan,s*.29); dz.copy(bak).multiplyScalar(-.5).addScaledVector(ust,-.8); eklem(o[i],eller[i],.33,.36,dz,d); kolU[i].kur(o[i],d,eller[i],dz); kolA[i].kur(o[i],d,eller[i],dz); el[i].position.copy(eller[i]); el[i].quaternion.setFromUnitVectors(UST,A3.subVectors(eller[i],d).normalize()) }
    kafa.position.copy(kalca).addScaledVector(ust,1.27); kafa.quaternion.copy(Q).multiply(new T.Quaternion().setFromEuler(new T.Euler(basX-egil*.8,bas,basZ-yat*.7,'YXZ'))) }
  return {kok,ic,tahta,kay:kay.g,uc:kay.uc,kis:kay.kis,golge,poz,yuzS:k=>{ const m=k?sas:gul; if(yuz.material.map!==m) yuz.material.map=m }}
}
