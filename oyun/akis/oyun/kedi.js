// Kedi: evde kendi yolunu bulup gezer, önüne çıkınca durup bakar. İskeletli; yürüyüş karesi hızına bağlıdır, pati kaymaz.
import * as T from 'three'
const {sin,cos,max,min,abs,hypot,PI,atan2,floor}=Math, AD=5, X0=-315, Z0=-255, NX=127, NZ=50, K=.6, HIZ=13, YURU=15.6 // YURU: yürüyüş karesi olağan hızda oynarken patinin yerde geri gittiği hız (ölçüldü)
export function kediKur({model,parcalar,sahne,engel,yuzey=()=>0,nokta}){
  model.traverse(o=>{ if(!o.isMesh) return; o.castShadow=false; o.receiveShadow=true; o.frustumCulled=false; if(!o.material.userData.kalsin){ o.material=o.material.clone(); o.material.roughness=.86 } })
  const g=new T.Group(); g.position.copy(model.position); model.removeFromParent(); model.position.set(0,0,0); model.rotation.set(0,0,0); model.scale.setScalar(K*100); g.add(model); sahne.add(g)
  { const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'), r=x.createRadialGradient(64,64,4,64,64,64); r.addColorStop(0,'rgba(30,12,4,.62)'); r.addColorStop(.55,'rgba(30,12,4,.34)'); r.addColorStop(1,'rgba(30,12,4,0)'); x.fillStyle=r; x.fillRect(0,0,128,128); const m=new T.Mesh(new T.PlaneGeometry(15,30),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})); m.rotation.x=-PI/2; m.position.y=.07; g.add(m) }
  // yürünebilir zemin: 5 birimlik kareler, bir kez ölçülür
  const bos=new Uint8Array(NX*NZ); let k=0; for(let j=0;j<NZ;j++) for(let i=0;i<NX;i++) bos[k++]=engel(X0+i*AD,Z0+j*AD)?0:1
  // kopuk küçük cepler yürünmez sayılır: kedi en büyük alanda kalır
  { const no=new Int32Array(NX*NZ), ad=[0]; for(let n=0;n<bos.length;n++){ if(!bos[n]||no[n]) continue; const id=ad.length, q=[n]; no[n]=id; for(let a=0;a<q.length;a++){ const m=q[a],i=m%NX; for(const w of [i<NX-1?m+1:-1,i>0?m-1:-1,m+NX,m-NX]) if(w>=0&&w<bos.length&&bos[w]&&!no[w]){ no[w]=id; q.push(w) } } ad.push(q.length) } let b=0; ad.forEach((q,i)=>{ if(q>(ad[b]||0)) b=i }); for(let n=0;n<bos.length;n++) if(no[n]!==b) bos[n]=0 }
  const kare=(x,z)=>max(0,min(NX-1,Math.round((x-X0)/AD)))+NX*max(0,min(NZ-1,Math.round((z-Z0)/AD))), yer=n=>[X0+n%NX*AD,Z0+floor(n/NX)*AD]
  const yakinBos=n=>{ if(bos[n]) return n; let e=-1,m=1e9; const [x,z]=yer(n); for(let i=0;i<bos.length;i++) if(bos[i]){ const [a,b]=yer(i),d=hypot(a-x,b-z); if(d<m){ m=d; e=i } } return e }
  const acik=(a,b)=>{ const l=hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(l/2.5); for(let i=0;i<=n;i++) if(!bos[kare(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n)]) return false; return true }
  // en az uğradığı bölgeyi seçer: hep aynı yerde dönmez
  const gez=new Map(), bolge=(x,z)=>floor((x-X0)/90)+','+floor((z-Z0)/84)
  function rota(){ const a=yakinBos(kare(g.position.x,g.position.z)), once=new Int32Array(NX*NZ).fill(-1), sira=[a]; once[a]=a; for(let q=0;q<sira.length;q++){ const n=sira[q],i=n%NX,j=floor(n/NX); for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){ const X=i+u,Y=j+v,m=Y*NX+X; if(X<0||Y<0||X>=NX||Y>=NZ||!bos[m]||once[m]>=0) continue; once[m]=n; sira.push(m) } }
    if(sira.length<8) return []; let h=sira.at(-1), en=-1e9; const [ax,az]=yer(a); for(let i=0;i<26;i++){ const n=sira[floor(sira.length*(.12+.88*Math.random()))], [x,z]=yer(n), d=hypot(x-ax,z-az), p=min(d,210)-(gez.get(bolge(x,z))||0)*150+Math.random()*60; if(p>en){ en=p; h=n } } { const b=bolge(...yer(h)); gez.forEach((v,k)=>gez.set(k,v*.86)); gez.set(b,(gez.get(b)||0)+1) } const y=[]; while(h!==a){ y.push(yer(h)); h=once[h] } y.push(yer(a)); y.reverse(); const o=[]; let i=0; while(i<y.length-1){ let j=y.length-1; while(j>i+1&&!acik(y[i],y[j])) j--; o.push(y[j]); i=j } return o }
  const taban=parcalar.map(p=>({p,x:p.x-g.position.x,z:p.z-g.position.z,y0:p.y0,a:p.a,b:p.b})), S={yol:[],dur:3,v:0,yaw:0,dx:0,dz:0,bas:0,g,sira:0}
  function parcaKoy(){ const s=sin(S.yaw),c=cos(S.yaw); const y=g.position.y; for(const {p,x,z,y0,a,b} of taban){ p.y0=y0+y; p.a=a+y; p.b=b+y; p.x=g.position.x+x*c+z*s; p.z=g.position.z-x*s+z*c; p.s=s; p.c=c } }
  { const n=kare(g.position.x,g.position.z); if(!bos[n]){ const [x,z]=yer(yakinBos(n)); g.position.x=x; g.position.z=z } g.position.y=yuzey(g.position.x,g.position.z) }
  let w=0, koku=0, merak=0; const yum=(a,b,q)=>{ q=max(0,min(1,(q-a)/(b-a))); return q*q*(3-2*q) }
  let sonOlay=''; S.olayAl=()=>{ const a=sonOlay; sonOlay=''; return a }
  const POZ={gerin:3.4,otur:7.5,yat:9,silkin:1.3,tis:1.5}; S.poz=''; S.pt=0; S.pozVer=(ad,ses=ad)=>{ S.poz=ad; S.pt=0; S.dur=max(S.dur,POZ[ad]+.6); sonOlay=ses }
  let onceki='', urk=0
  S.adim=(dt,D)=>{ const x=g.position.x,z=g.position.z, ux=D.x-x,uz=D.z-z,u=hypot(ux,uz), on=ux*sin(S.yaw)+uz*cos(S.yaw), yanda=abs(ux*cos(S.yaw)-uz*sin(S.yaw)); let hedef=0, wh=0
    if(S.dur>0){ S.dur-=dt; koku+=dt } else if(!S.yol.length){ S.yol=rota(); S.sira++; S.bx=x; S.bz=z; S.tempo=.72+Math.random()*.4; if(!S.yol.length) S.dur=4 }
    if(S.dur<=0&&S.yol.length){ // yolun üstünde biraz ilerideki noktaya bakar: köşeyi yay çizerek döner
      const [a,b]=S.yol[0], lx=a-S.bx,lz=b-S.bz,L=hypot(lx,lz)||1, t=max(0,min(1,((x-S.bx)*lx+(z-S.bz)*lz)/(L*L))), ka=(1-t)*L, son=S.yol.length===1, il=min(13,ka+(son?0:13)); let hx,hz; if(ka>13||son){ const k=min(1,t+13/L); hx=S.bx+lx*k; hz=S.bz+lz*k } else { const [c,d]=S.yol[1], M=hypot(c-a,d-b)||1, k=min(1,(13-ka)/M); hx=a+(c-a)*k; hz=b+(d-b)*k }
      if(ka<(son?2.5:3)){ S.yol.shift(); S.bx=a; S.bz=b; if(!S.yol.length){ S.dur=3+Math.random()*5; koku=0; const L=['gerin','otur','yat','silkin','gerin'].filter(a=>a!==onceki); if(Math.random()<.85){ onceki=L[floor(Math.random()*L.length)]; S.pozVer(onceki,onceki==='otur'?'yala':onceki==='yat'?'prr':onceki) } } }
      let f=atan2(hx-x,hz-z)-S.yaw; f=atan2(sin(f),cos(f)); wh=max(-1.25,min(1.25,f*1.9)); let kal=ka; for(let i=1;i<S.yol.length;i++) kal+=hypot(S.yol[i][0]-S.yol[i-1][0],S.yol[i][1]-S.yol[i-1][1])
      hedef=HIZ*S.tempo*max(.12,1-abs(f)/1.5)*min(1,.25+kal/14) }
    // hızla dibinden geçilirse irkilir: sırtını kaldırıp tıslar
    urk-=dt; if(urk<0&&u<17&&abs(D.y-g.position.y)<9&&hypot(D.vx||0,D.vz||0,D.v||0)>15&&S.poz!=='tis'){ urk=14; S.pozVer('tis') }
    if(S.poz){ S.pt+=dt; hedef=0; wh=0; if(S.pt>POZ[S.poz]) S.poz='' }
    if(D.y<14&&on>0&&on<23&&yanda<8){ hedef=0; wh=0; merak=1.2 } else merak=max(0,merak-dt) // önündeyken bekler, sonra biraz daha bakar
    if(merak>0&&hedef) hedef*=.35
    w+=(wh-w)*(1-Math.exp(-3.2*dt)); if(!hedef&&!S.v) w*=Math.exp(-6*dt); S.yaw+=w*dt; S.v+=max(-9*dt,min(5.5*dt,hedef-S.v)); if(S.v<.03) S.v=0; S.dx=sin(S.yaw)*S.v*dt; S.dz=cos(S.yaw)*S.v*dt; g.position.x+=S.dx; g.position.z+=S.dz; { const s=sin(S.yaw)*7,c=cos(S.yaw)*7, on2=yuzey(g.position.x+s,g.position.z+c), ar=yuzey(g.position.x-s,g.position.z-c), k=1-Math.exp(-7*dt); g.position.y+=(max((on2+ar)/2,yuzey(g.position.x,g.position.z)-.5)-g.position.y)*k; S.eğ=(S.eğ||0)+(atan2(on2-ar,14)-(S.eğ||0))*k; g.rotation.set(-S.eğ,S.yaw,0,'YXZ') } parcaKoy(); nokta.x=g.position.x; nokta.z=g.position.z; nokta.m.position.x=nokta.x; nokta.m.position.z=nokta.z
    S.w=w; S.t=(S.t||0)+dt
    let b=w*.45, e=.05*sin(S.t*.7); if(u<55&&!(S.v>4&&u>28)){ const q=atan2(ux,uz)-S.yaw, f=atan2(sin(q),cos(q)); if(abs(f)<1.9){ b=max(-1,min(1,f)); e=max(-.3,min(.35,(12-D.y)/max(12,u)*.6)) } } else if(!S.v) b=sin(S.t*.6)*.3
    S.bas+=(b-S.bas)*(1-Math.exp(-3.4*dt)); S.eg=(S.eg||0)+(-e-(S.eg||0))*(1-Math.exp(-4*dt)) }
  // ---- Duruş: dört hareket ağırlıkla karışır; dönüşte omurga ve kuyruk yaya girer, baş ilgisini çekene bakar
  const kem={}; model.traverse(o=>{ if(o.isBone) kem[T.PropertyBinding.sanitizeNodeName(o.name)]=o }); const al=n=>kem[T.PropertyBinding.sanitizeNodeName(n)]
  const mix=new T.AnimationMixer(model), kl=n=>mix.clipAction(T.AnimationClip.findByName(model.userData.klip,n)), Y=kl('cat_walk'), HAR=[kl('cat_idle'),kl('cat_idle2'),kl('cat_act_cute')], ag=[1,0,0]
  for(const a of [Y,...HAR]){ a.play(); a.setEffectiveWeight(0) } HAR[0].setEffectiveWeight(1)
  const q0=new T.Quaternion(), q1=new T.Quaternion(), q2=new T.Quaternion(), ey=new T.Vector3(), OMU=['spine_02','spine2','spine_04','spine_05','chest'].map(al).filter(Boolean), BOY=['neck_01','neck1','head'].map(al).filter(Boolean), KUY=['tail_01','tail1','tail_03','tail2','tail_05','tail4','tail_07'].map(al).filter(Boolean)
  // kemiği modelin kendi ekseninde çevirir (y: sağa sola, x: aşağı yukarı)
  const cevir=(k,x,y,a)=>{ if(abs(a)<1e-4) return; k.parent.getWorldQuaternion(q0).premultiply(q2); q1.setFromAxisAngle(ey.set(x,y,0),a); k.quaternion.premultiply(q1.multiply(q0).premultiply(q0.invert())) }
  let yur=0, is=0, isT=4, don=0
  S.kare=dt=>{ const h=S.v+abs(S.w||0)*5, y=yum(.3,4.5,h); yur+=(y-yur)*(1-Math.exp(-7*dt)); don+=((S.w||0)/1.25-don)*(1-Math.exp(-5*dt))
    isT-=dt; if(isT<0){ is=is?0:Math.random()<.65?1:2; if(is) HAR[is].time=0; isT=is?HAR[is].getClip().duration-.35:3+Math.random()*4 } if((yur>.4||S.poz)&&is){ is=0; isT=3 }
    for(let i=0;i<3;i++){ ag[i]+=((i===is?1:0)-ag[i])*(1-Math.exp(-5*dt)); HAR[i].setEffectiveWeight(ag[i]*(1-yur)) } Y.setEffectiveWeight(yur); Y.setEffectiveTimeScale(max(.25,h/YURU)); mix.update(dt)
    model.updateWorldMatrix(true,false); model.getWorldQuaternion(q2).invert(); for(const k of OMU) cevir(k,0,1,don*.07); for(const k of KUY) cevir(k,0,1,-don*.09+sin(S.t*1.3)*.03)
    const b=S.bas*(1-ag[2]*.8), e=(S.eg||0)*(1-ag[1])*(1-ag[2]); for(const k of BOY){ cevir(k,0,1,b/BOY.length); cevir(k,1,0,e/BOY.length) } }
  // ---- Pozlar: gövde eğilir, dört pati yerinde kalır (pati hedefine üç eklemle uzanır)
  const al2=L=>L.map(al), BAC=[['frontUprL','frontLwrL','frontHorselinkL','frontToeL'],['frontUprR','frontLwrR','frontHorselinkR','frontToeR'],['rearUprL','rearLwrL','rearHorselinkL','rearFootL'],['rearUprR','rearLwrR','rearHorselinkR','rearFootR']].map(al2), tamam=BAC.every(b=>b.every(Boolean)), PA=new T.Vector3(), PB=new T.Vector3(), PC=new T.Vector3(), gA={}, HD=BAC.map(()=>new T.Vector3()), m4=new T.Matrix4()
  const kon=(k,o)=>o.setFromMatrixPosition(k.matrixWorld).applyMatrix4(m4), uzan=(b,h)=>{ for(let n=0;n<7;n++) for(let i=2;i>=0;i--){ kon(b[i],PA); kon(b[3],PB); const a=atan2(-(h.y-PA.y),h.z-PA.z)-atan2(-(PB.y-PA.y),PB.z-PA.z); let d=atan2(sin(a),cos(a)); d=max(-.35,min(.35,d))*(i===1?.8:1); cevir(b[i],1,0,d); b[i].updateWorldMatrix(false,true) } }
  // [gövde y, gövde z, eğim, omurga ön, omurga arka, boyun, kuyruk yukarı, ön pati ileri, arka pati ileri]
  const PZ={gerin:[-.3,-1.5,.26,.42,.12,-.72,-.5,4.6,-.6],tis:[-3.1,-1.6,.10,.10,.0,.02,-.9,1.2,.6],otur:[-2.7,-.6,-.52,.06,.0,.30,.55,-2.4,4.6],yat:[-5.2,0,0,.05,.0,.10,.35,1.7,1.4],silkin:[-.3,0,0,0,0,.1,0,0,0]}, PQ=new Array(9).fill(0)
  const esas=S.kare; let gu=0; const HEP=[...new Set([...OMU,...BOY,...KUY.slice(0,4),...BAC.flat()])].filter(Boolean), ESK=HEP.map(b=>b.quaternion.clone()); S.kare=dt=>{ model.position.set(0,0,0); model.rotation.set(0,0,0); if(S.bozuk) HEP.forEach((b,i)=>b.quaternion.copy(ESK[i])); S.bozuk=false; esas(dt); if(!tamam) return; const p=PZ[S.poz], hz=S.poz==='tis'?14:S.poz==='silkin'?9:S.poz==='yat'||!p?2.6:3.6, k=1-Math.exp(-hz*dt); gu+=((p?1:0)-gu)*k; for(let i=0;i<9;i++) PQ[i]+=((p?p[i]:0)-PQ[i])*k; if(gu<.012) return; HEP.forEach((b,i)=>ESK[i].copy(b.quaternion)); S.bozuk=true
    const E=model.matrixWorld.elements, ol=hypot(E[0],E[1],E[2]); g.updateWorldMatrix(true,false); m4.copy(g.matrixWorld).invert(); model.updateWorldMatrix(false,true); BAC.forEach((b,i)=>{ kon(b[3],HD[i]); HD[i].y=HD[i].y*(1-gu)+gu*(i<2?.6:.9); HD[i].z+=(i<2?PQ[7]:PQ[8]) })
    const t=S.pt, nef=sin(S.t*2.1)*.12; model.position.set(0,PQ[0]+nef*gu,PQ[1]); model.rotation.x=PQ[2]; if(S.poz==='silkin') model.rotation.z=sin(t*34)*.13*max(0,1-abs(t-.6)/.6); if(PQ[2]) model.position.y+=PQ[2]*-4.5*0
    model.updateWorldMatrix(false,true); model.getWorldQuaternion(q2).invert(); { const yq=new T.Quaternion(); g.getWorldQuaternion(yq); q2.copy(yq).invert() }
    const bk=(L,a)=>{ for(const b of L){ cevir(b,1,0,a/L.length); b.updateWorldMatrix(false,true) } }; bk(OMU.slice(0,2),PQ[4]); bk(OMU.slice(2),PQ[3]); bk(BOY,PQ[5]+(S.poz==='otur'&&t>1.6&&t<5.8?.22+.16*sin(t*7.5):0)); bk(KUY.slice(0,4),PQ[6]*-1)
    if(S.poz==='otur'&&t>1.4&&t<6){ const u=min(1,(t-1.4)*2.5,(6-t)*2.5); HD[0].y+=u*(6.2+.8*sin(t*7.5)); HD[0].z+=u*2.4; HD[0].x-=u } if(S.poz==='gerin'){ const u=sin(min(1,t/3.2)*PI); HD[0].z+=.9*u*sin(t*5); HD[1].z-=.9*u*sin(t*5) }
    BAC.forEach((b,i)=>uzan(b,HD[i])) }
  S.bos=bos; return S }
