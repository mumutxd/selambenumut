import * as T from 'three'
import {akar,TAVAN,tavanY,H,egim,kenar,W,odaBul,ODALAR,cukurS} from './arazi.js'
import {sahne,kati,raylar,R,mesh,P,top,gun,gok,odaG,odaK,odaR} from './oda.js'
import {YOL,yolBul,BAS as EVB,YERLER,RAYLAR} from './yollar.js'; import {tersKur} from './ters.js'
import {evKur} from './ev.js'; import {TEMA,GUNES,OYU,K2} from '../tema.js'
import * as FZ from './fizik.js'
import {KAL,AZ,KABA,sadelestir,dokuKucult,gizle,gizSifirla,gizDurum,uzakMi,kartUyari,oran as pikselOran,kalKare} from '../kalite.js'; import {kediKur} from './kedi.js'; import {calgiKur} from './calgi.js'; import {sesKur} from './ses.js?v=3'; import {tusBas} from '../tus.js'; import {UC as UCANL} from '../k2ev.js'
import {havaKur} from './hava.js'
import {gorevKur} from './gorev.js'
import {NOKTA,HAT,HAT2,parkAdim} from './park.js'
import {adamYap,cevreKur} from './oyuncak.js?v=13'
import {karistir,HAREKET,KUL} from './animasyon.js'
import {ilk,duzelt,KISILIK} from './stil.js'; import {paketKur} from './paket.js?v=7'
import {gonder,efektAdim,temizle} from './efekt.js'
import {dagG,dagK,dagR,dagAdim,isler,kutuAdim,rafKur,kaydet,katlar,katYardim,GIZLI,AKV,icinde,gizliAdim,gizliSifirla,fanlar,halkalar,halkaGec,siradaki,birak,halkaSifirla,parkurSifirla,ucusAdim,yildizAl,yildizSay,yildizlar,YN,altin,altinTut,PARKUR,BOY,orta,gen,KIC} from './kapali.js'
import {kanatYap,kanatDegis} from './kanat.js'
import {muzik,muzikBasla,muzikDegis,muzikSus,klipKur,klipKare} from './muzik.js?v=5'
import {katAkar,katDik} from '../kat.js'
import {nasilKur} from './nasil.js?v=3'
import {mikserKur} from './mikser.js?v=1'
import {agKur} from './ag.js'
const $=i=>document.getElementById(i), {sin,cos,abs,min,max,hypot,PI}=Math, kis=(x,a,b)=>max(a,min(b,x)), kar=(a,b,t)=>a+(b-a)*t, kok=document.documentElement, SURE=90
const dokunmatik=matchMedia('(pointer:coarse)').matches; kok.classList.toggle('dokun',dokunmatik)
// tuval opak: tüy kenarlarının yarım saydamlığı sayfanın rengini sızdırıp açık çizgi yapmasın
const OZL={alpha:true,depth:true,antialias:!KABA,stencil:true,powerPreference:'high-performance'}, ciz=new T.WebGLRenderer({canvas:$('s'),context:$('s').getContext('webgl2',OZL)||undefined,...OZL}); ciz.debug.checkShaderErrors=/[?&]hata/.test(location.search); ciz.shadowMap.enabled=true; ciz.shadowMap.type=AZ?T.BasicShadowMap:T.PCFShadowMap; { const ty=o=>o.userData.gok?2:o.geometry.attributes.aL?1:0; ciz.setOpaqueSort((a,b)=>a.groupOrder-b.groupOrder||(a.renderOrder>0||b.renderOrder>0?a.renderOrder-b.renderOrder:0)||ty(a.object)-ty(b.object)||(KAL.yazilim||a.object.geometry.attributes.aL?a.z-b.z:a.material.id-b.material.id||a.z-b.z)||a.id-b.id) } /* önce düz yüzeyler, sonra tüyler, yakından uzağa: arkada kalan tüy hiç boyanmaz */ ciz.shadowMap.autoUpdate=false; ciz.shadowMap.needsUpdate=true
const kam=new T.PerspectiveCamera(60,1,.4,1400); let dpr=1
function boyut(){ dpr=pikselOran(innerWidth,innerHeight,dokunmatik); ciz.setPixelRatio(dpr); ciz.setSize(innerWidth,innerHeight,false); kam.aspect=innerWidth/innerHeight; kam.fov=kam.aspect<1?76:62; kam.updateProjectionMatrix() } addEventListener('resize',boyut); boyut(); KAL.degisti=boyut
cevreKur(ciz); const A=adamYap(), KAR=(()=>{ const oku=k=>{ try{ return JSON.parse(localStorage.getItem(k)) }catch{} }; if(K2) return duzelt(KISILIK[oku('akis-kisi')|0]||KISILIK[0]); const y=oku('akis-stil'); if(y) return duzelt(y); const e=oku('akis-kar'), t=oku('akis-tahta-v1'), o=ilk(); if(e){ o.kirpik=e.kadin?1:0; if(e.kadin){ o.sac=4; o.biyik=0 } if(e.sapka===false) o.bas=0; if(e.canta===false) o.canta=0; if(e.gozluk===false) o.goz=0 } if(t?.sec) o.desen=t.sec; return o })(); A.gor(KAR)
 A.kok.rotation.order='YXZ'; sahne.add(A.kok); const EV=await evKur({ciz,sah:sahne,kam,gun,yari:gok,adam:A.kok}); odaK.push(...EV.kati); odaR.push(...EV.raylar); ciz.shadowMap.needsUpdate=true; { A.kok.traverse(o=>{ if(o.isMesh){ o.castShadow=false; o.receiveShadow=true } }) } const kanat=kanatYap(A.ic)
const RENK=[R.cam,R.pembe,R.sari,R.mercan,R.mavi,'#a06bff'].map(c=>new T.Color(c)), KARR=new T.Color('#a98ad4'), HEX=[R.cam,R.pembe,R.sari,R.mercan,R.mavi,'#a06bff']; RENK.push(new T.Color('#ffffff')); const dag=()=>W.ad==='dag'
// ---- Karakterin gerçek gölgesi: gövdesi ışık yönünde zemine yatırılır
const ISIK=GUNES, GO={p0:{value:new T.Vector3()},n0:{value:new T.Vector3(0,1,0)},L:{value:ISIK}}
const golgeKur=(()=>{ const m=new T.ShaderMaterial({uniforms:GO,transparent:true,depthWrite:false,side:T.DoubleSide,stencilWrite:true,stencilRef:1,stencilFunc:T.NotEqualStencilFunc,stencilZPass:T.ReplaceStencilOp,vertexShader:'#include <common>\n#include <skinning_pars_vertex>\nuniform vec3 p0,n0,L;void main(){\n#include <skinbase_vertex>\nvec3 transformed=position;\n#include <skinning_vertex>\nvec3 w=(modelMatrix*vec4(transformed,1.)).xyz;w-=L*max(0.,dot(w-p0,n0)/dot(L,n0));w+=n0*.045;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:TEMA?'void main(){gl_FragColor=vec4(.16,.04,.2,.4);}':'void main(){gl_FragColor=vec4(.07,.035,.02,.5);}'}); return ()=>{ const l=[]; A.kok.traverse(o=>{ if(o.isMesh&&!o.userData.gg&&!o.material?.isShaderMaterial&&!o.material?.transparent) l.push(o) }); for(const o of l){ o.userData.gg=1; const g=o.isSkinnedMesh?new T.SkinnedMesh(o.geometry,m):new T.Mesh(o.geometry,m); g.userData.gg=1; if(o.isSkinnedMesh) g.bind(o.skeleton,o.bindMatrix); g.frustumCulled=false; g.renderOrder=1.5; o.add(g) } } })(); let golgeS=0 // karakter ya da kaykay sonradan değişirse yeni parçalar da gölge alır
// ---- Kalem izi: ince, birkaç saniyede incelip silinir; yolu yalnız sondaki poster hatırlar
const IZN=170, IZS=2.4, izP=new Float32Array(IZN*18), izC=new Float32Array(IZN*18), izG=new T.BufferGeometry(); izG.setAttribute('position',new T.BufferAttribute(izP,3).setUsage(T.DynamicDrawUsage)); izG.setAttribute('color',new T.BufferAttribute(izC,3).setUsage(T.DynamicDrawUsage))
const izM=new T.Mesh(izG,new T.MeshBasicMaterial({vertexColors:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,side:T.DoubleSide})); izM.frustumCulled=false; izM.renderOrder=1; sahne.add(izM)
const izler=[]; let son=null
function iz(x,y,z,yaw){ if(son&&hypot(x-son.x,z-son.z)<.45) return; const bag=son&&hypot(x-son.x,z-son.z)<2.6&&abs(y-son.y)<2.4, k=bag?son.k:(son?.k||0)+1, q={x,y,z,nx:cos(yaw),nz:-sin(yaw),k,t:0,r:D.renk,yer:abs(y-H(x,z))<.4}
  son=q; if(dag()) izler.push(q); if(izler.length>IZN) izler.shift() }
function izCiz(dt){ for(const q of izler) q.t+=dt; while(izler[0]?.t>IZS) izler.shift(); let n=0; const kose=(q,s)=>{ const w=s*.36*min(1,(1-q.t/IZS)*2.2), X=q.x+q.nx*w, Z=q.z+q.nz*w, c=KARR; izP[n]=X; izP[n+1]=(q.yer?H(X,Z):q.y)+.12; izP[n+2]=Z; izC[n]=c.r; izC[n+1]=c.g; izC[n+2]=c.b; n+=3 }; for(let i=1;i<izler.length;i++){ const a=izler[i-1], b=izler[i]; if(a.k!==b.k) continue; kose(a,-1); kose(a,1); kose(b,1); kose(a,-1); kose(b,1); kose(b,-1) } izG.setDrawRange(0,n/3); izG.attributes.position.needsUpdate=izG.attributes.color.needsUpdate=true }
// ---- Damlacıklar
// ---- Yüzey
function ustu(k,x,z,pay=0){ if(k.yol) return null; if(k.f){ if(abs(x-k.x)>k.hx+pay||abs(z-k.z)>k.hz+pay) return null; const s=k.f.s(x,z); return s>pay?null:{h:k.f.y(x,z),s} } const X=x-k.x,Z=z-k.z,u=X*k.c-Z*k.s,v=X*k.s+Z*k.c; if(abs(u)>k.hx+pay||abs(v)>k.hz+pay||k.r&&hypot(u,v)>k.r+pay) return null; const q=kis((v/k.hz+1)/2,0,1); if(k.egri){ const r=q*2*k.hz; return {h:k.y0+k.egri-Math.sqrt(k.egri*k.egri-r*r),u,v,e:r/Math.sqrt(k.egri*k.egri-r*r)} } return {h:k.a+(k.b-k.a)*q,u,v,e:(k.b-k.a)/(2*k.hz)} }
let altK=null; const YR={yol:1}, KT={esya:1,h:0,get es(){ return EV.ad(D.x,D.z,this.h) },get n(){ return this.es?.n||'eşya' },get zipla(){ return this.es?.zipla||0 }}
function yuk(x,z,y){ const h0=H(x,z); let h=h0; altK=null; for(const k of EV.yakin(x,z)){ const o=ustu(k,x,z); if(o&&o.h<=y&&(o.h>h||k.egri&&h===h0&&!altK)){ h=o.h; altK=k } } if(!dag()){ const u=FZ.ust(x,z,y); if(u>h+.03){ h=u; altK=KT; KT.h=u } const r=yolBul(x,z,y+.8); if(r&&r.h>h){ h=r.h; altK=YR; Object.assign(YR,r) } } return h }
const S={h:0,gx:0,gz:0}
function yuz(x,z,y){ S.h=yuk(x,z,y); if(altK===YR){ S.gx=YR.gx; S.gz=YR.gz; return S } if(altK===KT){ const g=(a,b)=>{ const p=FZ.ust(x+a,z+b,S.h+.8),q=FZ.ust(x-a,z-b,S.h+.8); return abs(p-S.h)<.7&&abs(q-S.h)<.7?kis((p-q)/1.6,-.8,.8):0 }; S.gx=g(.8,0); S.gz=g(0,.8); return S } const o=altK&&ustu(altK,x,z); if(altK?.f){ const e=.06,q=altK.f; S.gx=(q.y(x+e,z)-q.y(x-e,z))/(2*e); S.gz=(q.y(x,z+e)-q.y(x,z-e))/(2*e) } else if(o){ S.gx=o.e*altK.s; S.gz=o.e*altK.c } else egim(x,z,S); return S } // yükseklik + eğim
const KEDI=kediKur({model:EV.model,parcalar:EV.kedi,sahne,nokta:NOKTA.find(q=>q.ad==='Kedi'),yuzey:(x,z)=>H(x,z),engel:(x,z)=>{ const h=H(x,z); if(kenar(x,z)>-9||h<-.5||h>7) return true; for(const [a,b] of [[5,0],[-5,0],[0,5],[0,-5]]) if(abs(H(x+a,z+b)-h)>3.6) return true; if(!!FZ.itme(x,z,h+2.4,h+14,5.4)) return true; if(EV.yakin(x,z).some(k=>{ const o=k.f&&ustu(k,x,z,5); return o&&o.h>h+.9&&(k.alt??(k.ince?o.h-k.ince:-9))<h+13 })) return true; return [[0,0],[5,0],[-5,0],[0,5],[0,-5]].some(([a,b])=>{ const r=yolBul(x+a,z+b,h+15); return r&&r.h>h+.9 }) }})
const HAVA=havaKur(sahne,dokunmatik)
const kedide=k=>/^kedi/.test(k?.n||'')
const zem=(x,z,y)=>{ let h=H(x,z); const r=yolBul(x,z,y); if(r) h=max(h,r.h); for(const k of EV.yakin(x,z)) if(k.f){ const o=ustu(k,x,z); if(o&&!(o.h>y)) h=max(h,o.h) } return h } // y'nin üstünde kalan kat zemin sayılmaz, yoksa altına girince kamera yukarı fırlar
const ileriYuzey=(x,z,tavan)=>{
  const yol=yolBul(x,z,tavan)
  let h=max(H(x,z),yol?.h??-Infinity,FZ.ust(x,z,tavan))
  for(const k of EV.yakin(x,z)){
    const o=ustu(k,x,z)
    if(o&&o.h<=tavan) h=max(h,o.h)
  }
  return h
}
function tepedenAyrilir(x,y,z,vx,vy,vz){
  for(const t of [.035,.065,.10,.145]){
    const y1=y+vy*t-.5*YC*t*t
    const h=ileriYuzey(x+vx*t,z+vz*t,max(y+.75,y1+.65))
    if(y1-h<.086+t*.62) return false
  }
  return true
}
const egimi=yaw=>{ yuz(D.x,D.z,D.y+.3); return S.gx*sin(yaw)+S.gz*cos(yaw) }
const CN=[0,0]
// Katı kuralı: görünen her şeyin gövdesi vardır. Teker yalnız alçak eşiği aşar (halı, kapı eşiği); gerisi duvardır.
const CP=.85, CK=.62, BOY_=2.7 // gövde yarıçapı, tekerin aşabildiği eşik, boy
// Alçak eşyaya yaklaşırken gövde kenara gelmeden yükselir: karakter eşyanın içinden değil üstünden geçer. Yalnız görüntüyü kaydırır, sürüşe karışmaz.
function kaldir(dt){ let hd=0; if(D.yer&&!D.dus&&!D.ray){ const v=hypot(D.vx,D.vz); if(v>.5){ const a=altK, ux=D.vx/v, uz=D.vz/v, yol=1.5+v*.075, eg=S.gx*ux+S.gz*uz; for(let i=1;i<=6;i++){ const s=yol*i/6, h=yuk(D.x+ux*s,D.z+uz*s,D.y+.6+max(0,eg)*s), h2=yuk(D.x+ux*s,D.z+uz*s,D.y+CK), q=altK===YR?h:h2, e=q-D.y-eg*s; if(altK&&e>.2&&e<=CK+.05) hd=max(hd,e*min(1,1.25*(1-(s-yol/6)/yol))) } altK=a } } D.bas=kar(D.bas||0,hd,1-Math.exp(-(hd>D.bas?34:16)*dt)) }
function it(d,nx,nz,p,c){ d.x+=nx*p; d.z+=nz*p; const v=d.vx*nx+d.vz*nz; if(v>=0) return c; if(-v>=c){ CN[0]=nx; CN[1]=nz } d.vx-=nx*v*1.05; d.vz-=nz*v*1.05; return max(c,-v) }
function carp(d){ let c=0; CN[0]=CN[1]=0; const yol=d.yer&&altK===YR
  if(!dag()&&!d.ray){ // eşya: görünen yüzeyin kendisi
    if(!d.yer&&d.vy>0){ const t=FZ.tavan(d.x,d.z,d.y+1.2,.3); if(t<d.y+BOY_&&t>d.y+1.2){ d.y=t-BOY_; d.vy=min(0,-.15*d.vy) } }
    for(let i=0;i<3;i++){ const q=FZ.itme(d.x,d.z,d.y+(d.yer?CK:.45),d.y+BOY_,CP,d.yer?S.gx:0,d.yer?S.gz:0); if(!q) break; const c0=c; if(!q.nx&&!q.nz) break; c=it(d,q.nx,q.nz,min(q.p,.6)+.002,c); if(c>c0) window.CARPS?.({n:EV.ad(d.x-q.nx,d.z-q.nz,q.y)?.n||'eşya'},c) }
    if(!(d.rayAra>0)) for(const r of raylar){ const ax=r.b[0]-r.a[0],az=r.b[2]-r.a[2],L=hypot(ax,az)||1,u=kis(((d.x-r.a[0])*ax+(d.z-r.a[2])*az)/L,0,L),h=kar(r.a[1],r.b[1],u/L); if(h<d.y+.5||h>d.y+BOY_) continue; const X=d.x-r.a[0]-ax/L*u,Z=d.z-r.a[2]-az/L*u,l=hypot(X,Z),R=CP*.7+.46; if(l<R&&l>1e-3){ const c1=c; c=it(d,X/l,Z/l,R-l,c); if(!d.yer&&d===D&&c>c1&&c>3&&!d.dus) takil(c/16,sin(D.yaw+D.don)*-X/l+cos(D.yaw+D.don)*-Z/l) } } }
  for(const k of EV.yakin(d.x,d.z)){ if(abs(d.x-k.x)>k.hx+k.hz+1||abs(d.z-k.z)>k.hx+k.hz+1) continue; const o=ustu(k,d.x,d.z,CP); if(!o||o.h<=d.y+.6||k.ince&&d.y+BOY_<(k.alt??o.h-k.ince)) continue
    if(k.f&&o.s<-.9){ const al=k.alt??o.h-k.ince, gir=d.y+BOY_-al; if(gir<1.5){ d.y-=gir; d.vy=min(d.vy,0) } else if(!d.yer) d.y=o.h; continue } // altından zıplayınca başı tavana değer, yana fırlamaz
    let nx,nz,p; if(k.f){ const e=.05,s=k.f.s; nx=(s(d.x+e,d.z)-s(d.x-e,d.z))/(2*e); nz=(s(d.x,d.z+e)-s(d.x,d.z-e))/(2*e); const l=hypot(nx,nz)||1; nx/=l; nz/=l; p=CP-o.s } else { const du=k.hx+CP-abs(o.u), dv=k.hz+CP-abs(o.v); if(du<dv){ const s=Math.sign(o.u)||1; nx=k.c*s; nz=-k.s*s; p=du }else{ const s=Math.sign(o.v)||1; nx=k.s*s; nz=k.c*s; p=dv } }
    const c0=c; c=it(d,nx,nz,p,c); if(c>c0) window.CARPS?.(k,c) }
  // yüksek hattın altı ve yanı da katı: yandan gelince kenara, alçalan altına girince geri iter
  if(!dag()&&!d.ray){ let r=yolBul(d.x,d.z,d.y+3.3), on=.9; if(!r){ const v=hypot(d.vx,d.vz); if(v>.5){ r=yolBul(d.x+d.vx/v*.9,d.z+d.vz/v*.9,d.y+3.3); on=.05 } } if(r&&r.h>d.y+1.45){ const acik=d.y+2.4-(r.h-.9); if(acik>0){ if(!d.yer&&d.vy>0) d.vy=-1; const p=r.w+on-abs(r.u), s=Math.sign(r.u)||1; if(p<1.3||abs(r.m)<.03) c=it(d,r.tz*s,-r.tx*s,min(p,1.3),c); else { const g=Math.sign(r.m); c=it(d,r.tx*g,r.tz*g,min(1.3,acik/abs(r.m)),c) } } } }
  { const q=kenar(d.x,d.z)+(dag()?d.yer?0:.25:d.yer?.35:.35+min(.65,(d.hav||0)*4)); if(q>0){ const e=.05, nx=(kenar(d.x+e,d.z)-kenar(d.x-e,d.z))/(2*e), nz=(kenar(d.x,d.z+e)-kenar(d.x,d.z-e))/(2*e); d.x-=nx*q; d.z-=nz*q; const v=d.vx*nx+d.vz*nz; if(v>0){ d.vx-=nx*v; d.vz-=nz*v } } } if(!dag()&&!d.ray) cikar(d); return c }
// Dik yan yüz duvardır: zemin bir karede tekerin aşamayacağı kadar yükselirse (rampanın yanı, sırtın ucu) karakter tepeye ışınlanmaz, çarpar
function basamak(d,ox,oy,oz,c){ const adimL=hypot(d.x-ox,d.z-oz); if(H(d.x,d.z)-max(H(ox,oz),oy)<=CK+2.6*adimL) return c; let sx=0,sz=0; for(let i=0;i<16;i++){ const a=i*PI/8,x=sin(a),z=cos(a); if(H(ox+x*.9,oz+z*.9)>oy+.9*1.9) { sx-=x; sz-=z } } let l=hypot(sx,sz); if(l<.01){ sx=-d.vx; sz=-d.vz; l=hypot(sx,sz)||1 } d.x=ox; d.z=oz; return it(d,sx/l,sz/l,.05,c) }
// son güvence: gövdenin ortası bir eşyanın içinde kaldıysa son boş yere, olmazsa en yakın boş yere alınır
const IYI={x:0,y:0,z:0,n:0}, icte=(x,y,z,r)=>FZ.itme(x,z,y+.95,y+BOY_-.2,r)
function cikar(d){ if(!icte(d.x,d.y,d.z,.4)){ if(IYI.n>0) IYI.n-=.25; IYI.x=d.x; IYI.y=d.y; IYI.z=d.z; return } IYI.n++; if(IYI.n<4&&hypot(d.x-IYI.x,d.z-IYI.z)<2){ d.x=IYI.x; d.z=IYI.z; d.vx*=.3; d.vz*=.3; return }
  if(IYI.n<8) return; for(let r=.8;r<14;r+=.8) for(let i=0;i<16;i++){ const a=i*PI/8,x=d.x+sin(a)*r,z=d.z+cos(a)*r; if(kenar(x,z)>-.9||icte(x,d.y,z,CP)||EV.egriler(x,z).some(k=>ustu(k,x,z,CP))) continue; d.x=x; d.z=z; d.vx=d.vz=0; IYI.n=0; return } }
// ---- Ses
let ses, sessiz=false; const pent=[0,2,4,7,9]
let SS=null; const SES=new Proxy({},{get:(_,ad)=>(...a)=>{ if(SS&&!sessiz) return SS[ad](...a) }})
function cal(f,s=.18,tip='triangle',g=.12,k=1){ if(!ses||sessiz) return; if(SS){ SS.cal(f,s,tip,g,k); return } if(SS&&tip!=='sine'&&tip!=='triangle'){ tip='triangle'; g*=1.2 } const o=ses.createOscillator(),a=ses.createGain(),t=ses.currentTime; o.type=tip; o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f*k,t+s); a.gain.setValueAtTime(g,t); a.gain.exponentialRampToValueAtTime(.001,t+s); o.connect(a).connect(SS?SS.cikis:ses.destination); o.start(); o.stop(t+s) }
const CALGI=calgiKur({ses:()=>ses,sessiz:()=>sessiz})
// ---- Durum
const D={mod:'giris'}, T0={}, IN={x:0,g:0,y:0,bas:false,birak:false,hiz:false,z:false,xx:false,c:false}
function sifirla(){ Object.assign(D,{hk:null,tersX:null,sek:null,sekK:null,boru:null,tkl:null,kayma:0,denge:0,rayAra:0,ozel:0,otoG:null,ozT:0,kaydi:false,inisG:0,kos:0,bakis:0,omuz:0,kalcaDon:0,inise:0,inisEg:0,inisYan:0,x:EVB.x,y:EVB.y,z:EVB.z,vx:0,vz:0,vy:0,yaw:EVB.yaw,kyaw:EVB.yaw,yolB:null,yollar:new Set(),odaN:0,turOda:0,turT:0,turN:0,yer:true,renk:0,sure:SURE,puan:0,don:0,donP:0,ray:null,ez:0,vez:0,egim:0,egG:0,boyanan:0,yat:0,num:[],kp:0,kt:0,enIyi:0,hav:0,com:0,isl:null,roll:0,shv:0,tut:null,tek:0,dus:0,on:0,otoB:0,sev:0,cok:0,fr:0,puls:0,gR:0,roS:0,bo:false,itt:0,itb:0,itk:0,sx:0,buf:0,bas:0,tak:0,px:EVB.x,py:EVB.y,pz:EVB.z,pyw:EVB.yaw,kv:0,kz:1,ky:0,hs:0,bic:0,rayN:0}); izler.length=0; dunya('oda'); temizle(); $('is').getAnimations().forEach(a=>a.cancel()); D.acik=isler.filter(o=>o.boya).length; yeni.length=0; rafKur(); halkaSifirla(); D.uc=D.firla=0; D.ucZ=0; D.kc=false; D.kes=new Set(); D.oner=0; D.agir=0; D.yildi=0; son=null; murRenk(); komboYaz() }
const murRenk=()=>A.uc.material.color.copy(RENK[D.renk])
const oran=()=>(D.yollar?.size||0)/NOKTA.length
function pop(s,k){ const e=$('pop'); e.textContent=s; e.className='yazi'+(k?' kotu':''); e.getAnimations().forEach(a=>a.cancel()); e.animate([{opacity:0,transform:'translateX(-50%) scale(.4) rotate(-6deg)'},{opacity:1,transform:'translateX(-50%) scale(1.12) rotate(-3deg)',offset:.16},{opacity:1,transform:'translateX(-50%) scale(1) rotate(-3deg)',offset:.75},{opacity:0,transform:'translateX(-50%) translateY(-30px) rotate(-3deg)'}],{duration:1300}) }
function ufak(s){ const e=$('ufak'); e.textContent=s; e.getAnimations().forEach(a=>a.cancel()); e.animate([{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.7},{opacity:0}],{duration:1500}) }
const yeni=[]
function boya(o){ if(o.boya) return; o.boya=1; yeni.push(o); kaydet(o); D.acik++; D.puan+=500;  D.sars=max(D.sars||0,.12); is(o); [0,4,7,12].forEach((k,i)=>setTimeout(()=>cal(392*2**((k+pent[D.acik%5])/12),.35,'triangle',.14),i*70)); if(D.acik===isler.length) setTimeout(()=>pop('Bütün işler rafta!'),900) }
const ACH=()=>!dag()?[]:isler.filter(o=>!o.boya&&!o.yolda)
function is(o){ const e=$('is'); e.innerHTML='<img alt=""><div><b></b><span></span></div>'; e.firstChild.src=o.resim; e.querySelector('b').textContent=o.ad; e.querySelector('span').textContent=o.marka; e.getAnimations().forEach(a=>a.cancel()); e.animate([{opacity:0,transform:'translateY(16px) rotate(-3deg) scale(.8)'},{opacity:1,transform:'translateY(0) rotate(-2deg) scale(1.06)',offset:.08},{opacity:1,transform:'translateY(0) rotate(-2deg)',offset:.88},{opacity:0,transform:'translateY(0) rotate(-2deg)'}],{duration:3000}) }
// Havalı iniş: güç numaraya göre; yeterliyse en yakın kapalı işlere yıldız yollar
// Tutuşlar. el: tutan el (0 ön, 1 arka), p: tahtada tutulan yer [yan, boy], p2: öteki el de tutar, h: çömelme, e: öne eğilme, s: boştaki el, a: ayakların tahtadan ayrılışı
const GR={'Melon tutuş':{el:0,p:[.33,.05]},'Indy tutuş':{el:1,p:[-.33,.05]},'Nose tutuş':{el:0,p:[0,1.05]},'Tail tutuş':{el:1,p:[0,-1.08]},'Stalefish':{el:1,p:[.33,-.45]},'Mute':{el:0,p:[-.33,.3]},'Crail':{el:1,p:[-.25,1],e:.85},'Seatbelt':{el:0,p:[.2,-1],e:.82,h:.9},
 'Roket':{el:0,p:[.12,1.05],p2:[-.12,1.02],h:.9,e:.95},'Japan':{el:0,p:[.33,.35],h:.84,e:.5,s:[-.15,1.3,-.55]},'Çift tutuş':{el:0,p:[0,1.05],p2:[0,-1.08],h:.86,e:.8},'Airwalk':{el:0,p:[0,1.05],h:1.08,e:.5,s:[.1,1.3,-.7],a:[.3,.45,.25,-.45]},'Judo':{el:0,p:[.33,.05],e:.45,s:[-.2,1.2,-.7],a:[.32,.6,0,0]},'Method':{el:0,p:[.33,.1]},'Madonna':{el:0,p:[0,1.02]},'Benihana':{el:1,p:[0,-1.05]},'İsa duruşu':{el:1,p:[-.33,0]},'Superman':{el:0,p:[0,1.05]}}
const SERB=['Airwalk','Judo','Madonna','Benihana','İsa duruşu','Superman']
const GT={'Melon tutuş':'melon','Indy tutuş':'indy','Nose tutuş':'nose','Tail tutuş':'tail','Stalefish':'stale','Mute':'mute','Crail':'crail','Seatbelt':'seat','Roket':'roket','Japan':'japan','Çift tutuş':'cift','Airwalk':'airwalk','Judo':'judo','Method':'method','Madonna':'madonna','Benihana':'benihana','İsa duruşu':'christ','Superman':'superman'}
const OTOG=['Melon tutuş','Indy tutuş','Nose tutuş','Tail tutuş','Stalefish','Mute','Crail','Seatbelt'], SOVG=['Superman','Roket','Method','Japan','İsa duruşu','Çift tutuş','Airwalk','Benihana','Judo','Madonna'], ELG=['Nose tutuş','Mute','Crail','Seatbelt','Stalefish'], sira={}, sec=L=>L[(sira[L[0]]=(sira[L[0]]??-1)+1)%L.length]
const HAVALI=[420,1300,3200]; function sov(n){ const p=D.kp*min(n,CAR), kat=D.num.every(a=>a==='Ollie')?0:HAVALI.filter(q=>p>=q).length; if(!kat) return; D.renk=(D.renk+1)%HEX.length; murRenk(); D.sars=max(D.sars||0,.02+kat*.03); cal(70,.4,'sine',.22+kat*.05,.5) // söz, halka ve ışın yok: iniş kendisi konuşur
  const g=.1+kat*.3, r=20+g*60, l=ACH().map(o=>[o,(()=>{ const x=o.t[0]-D.x, z=o.t[1]-D.z, u=hypot(x,z)||1, v=hypot(D.vx,D.vz)||1; return u*(1.7-.7*(x*D.vx+z*D.vz)/(u*v)) })()]).filter(q=>q[1]<r*1.25).sort((a,b)=>a[1]-b[1]).slice(0,g>.9?3:g>.6?2:1); l.forEach(([o],i)=>{ o.yolda=1; const tur=D.tur; gonder({x:D.x,y:D.y+1.5,z:D.z},o,()=>{ o.yolda=0; if(D.mod==='oyun'&&tur===D.tur&&dag()) boya(o) },.08+i*.12) }) }
function yakin(x,y,z,r){ if(dag()) for(const o of isler) if(!o.boya){ const t=o.t; if(y>=t[3]&&y<=t[4]&&hypot(x-t[0],z-t[1])<t[2]+r) boya(o) } }
// ---- Kombo: numaralar havada, rayda ve arka tekerde zincirlenir; düz gidince puana döner
const CAR=10; let kyz='', kSon=0; function komboYaz(){ if(kSon&&!D.num.length){ if(performance.now()>kSon||D.mod!=='oyun'){ kSon=0; $('kombo').classList.remove('var') } return } kSon=0; const n=D.num.length, s=n?n+'|'+Math.round(D.kp):''; if(s===kyz) return; const o=+kyz.split('|')[0]||0; kyz=s; const K=$('kombo'); K.classList.toggle('var',!!n); if(!n) return
  K.classList.remove('bitti'); $('kad').textContent=D.num[n-1]; $('kpu').textContent=Math.round(D.kp).toLocaleString('tr-TR'); $('kca').textContent=n>1?'×'+min(n,CAR):''; if(n>o&&n>1&&n<=CAR) $('kca').animate([{transform:'translateY(-5px)'},{transform:'none'}],{duration:160,easing:'ease-out'}) }
// Kombo bitince aynı hap toplam puanı gösterir, sonra sessizce kapanır
function komboBit(p){ kyz=''; kSon=performance.now()+1100; const K=$('kombo'); K.classList.add('var','bitti'); $('kad').textContent=D.num.length>1?D.num.length+' numara':D.num[0]; $('kpu').textContent='+'+p.toLocaleString('tr-TR') }
const nokN=()=>NOKTA.length
const KAYIT=(()=>{ try{ const k=JSON.parse(localStorage.getItem('akis-kayit'))||{}; return {gorev:Array.isArray(k.gorev)?k.gorev:[],yildiz:Array.isArray(k.yildiz)?k.yildiz:[],kombo:+k.kombo||0,yaris:+k.yaris||0} }catch{ return {yildiz:[],kombo:0,yaris:0} } })(), kayitYaz=()=>{ try{ localStorage.setItem('akis-kayit',JSON.stringify(KAYIT)) }catch{} }
function noktaVer(ad){ if(D.yollar.has(ad)) return; D.yollar.add(ad); if(!sureli){ KAYIT.yildiz=[...D.yollar]; kayitYaz() } D.puan+=500; const n=D.yollar.size, q=NOKTA.find(o=>o.ad===ad);  [0,4,7,12].forEach((k,i)=>setTimeout(()=>cal(392*2**(k/12),.3,'triangle',.14),i*70)); setTimeout(()=>ufak(n<nokN()?ad+' tamam · '+n+'/'+nokN():'Bütün noktalar senin! +3000'),500); if(n===nokN()) D.puan+=3000 }
function noktaBak(ad){ return; if(ad==='Ollie'||ad==='Powerslide'||ad==='Çift zıplama') return; let e=null, m=1; for(const q of NOKTA) if(!q.yol&&!D.yollar.has(q.ad)&&abs(D.y-q.y)<26){ const u=hypot(D.x-q.x,D.z-q.z)/q.r; if(u<m){ m=u; e=q } } if(e) noktaVer(e.ad) }
const GV=gorevKur({sahne,KAYIT,kaydet:kayitYaz,D,cal:(...a)=>cal(...a),$})
function ekle(ad,p,b){ if(!dag()) GV.olay(ad); const t=D.num.filter(n=>n===ad).length; D.num.push(ad); D.kp+=p/(1+t*.5); if(b!==undefined) D.bic=b; D.kt=0; cal(330*2**(min(14,D.num.length*2)/12),.16,'square',.045,1.3) }
function topla(){ if(!D.num.length) return; const n=D.num.length, p=Math.round(D.kp*min(n,CAR)/10)*10; if(!D.demo) komboKaydet(n,p); GV.kombo(n); D.puan+=p; D.enIyi=max(D.enIyi,p); if(p>KAYIT.kombo&&!D.demo){ KAYIT.kombo=p; kayitYaz() } komboBit(p); [0,4,7].forEach((k,i)=>setTimeout(()=>cal(392*2**(k/12),.25),i*60)); D.num=[]; D.kp=0; D.rayN=0 }
const AG=()=>dag()?1.75:1, TAKLA=[['Ters takla',220],['Çift ters takla',520],['Üçlü ters takla',900]] // karda ayaklar tahtaya bağlı: bütün gövde döner
const FLIP=[['Kickflip',100],['Çift kickflip',260],['Üçlü kickflip',500]]
// Dönüşe göre numara: sola basınca kick, sağa basınca heel ailesi; basılmıyorsa sırayla. fy yan, sy düz, imp boyuna dönüş yönü
const ISL={'10':[['kickflip',1],['heel',-1]],'20':[['kick2',1],['heel2',-1]],'30':[['kick3',1]],'01':[['shove',0,1],['fsShove',0,-1]],'02':[['shove2',0,1],['impossible',0,0,1]],'11':[['varial',1,1],['varialHeel',-1,-1],['hardflip',1,-1],['inward',-1,1]],'12':[['treflip',1,1],['laser',-1,-1]]}
function islSec(q){ const k=''+q.f+q.s; if(q.k===k) return q; q.k=k; const L=ISL[k]||[['cilgin',1,1]], n=sira[k]=(sira[k]??-1)+1; let i=n%L.length; if(!dag()&&IN.x&&L.length>1) i=(IN.x<0?0:1)+(L.length>2&&n%2?2:0); if(dag()) i=0; const v=k==='10'&&!dag()&&D.hav>.42&&q.p<.05?['gec',1]:L[i]; q.t=v[0]; q.fy=v[1]||1; q.sy=v[2]??1; q.imp=v[3]||0; return q }
function flip(){ const q=D.isl; if(q) q.oto=false; if(q&&q.f&&q.p<.45&&q.f<3){ q.f++; q.sure+=.16; q.p*=.72 } else if(q&&!q.f&&q.p<.45){ q.f=1; q.sure+=.1 } else if(!q&&!D.tut) D.isl={f:1,s:0,p:0,sure:.42*AG()}; else return; cal(420,.12,'square',.04,1.7) }
function shove(){ const q=D.isl; if(q) q.oto=false; if(q&&q.p<.45&&q.s<2){ q.s++; q.sure+=.12; q.p*=.78 } else if(!q&&!D.tut) D.isl={f:0,s:1,p:0,sure:.38*AG()}; else return; cal(360,.12,'triangle',.08,1.6) }
function islBitti(q){ D.isl=null; if(dag()){ if(q.f&&q.s) ekle(q.f>1||q.s>1?'Çift burgulu takla':'Burgulu takla',q.f*q.s*260+160,1); else if(q.f) ekle(...TAKLA[q.f-1],1); else ekle(q.s>1?'Çift burgu':'Burgu',q.s>1?380:170,3); return } const ad=HAREKET[islSec(q).t].ad; if(q.f&&q.s) ekle(ad,q.f*q.s*180+100,1); else if(q.f) ekle(ad,FLIP[q.f-1][1]+(q.t==='gec'?80:0),1); else ekle(ad,q.s>1?240:90,3) }
const YG=44, YS=21; let YC=YG, suda=false; const OT=[[1,0,.52],[0,1,.48],[1,1,.6],[2,0,.7],[1,2,.72]], havaS=()=>{ const h=max(0,D.y-yuk(D.x,D.z,D.y+.3)); return (D.vy+Math.sqrt(max(0,D.vy*D.vy+2*YC*h)))/YC }
const SEV=[null,[[1,0,.41],[0,1,.38]],[[1,1,.52],[2,0,.54]],[[1,2,.62],[2,0,.6],[1,1,.56]]] // ne kadar basılı tutulursa o kadar büyük numara
function oto(sev=0){ if(D.isl||D.tut) return false; const k=havaS(); for(let n=sev||(k>1.05?3:k>.8?2:1);n>0;n--){ const L=SEV[n]; for(let i=0;i<L.length;i++){ const [f,s,t]=L[(D.on++)%L.length]; if(t*AG()+.1<k){ D.isl={f,s,p:0,sure:t*AG(),oto:true}; cal(400,.14,'triangle',.07,1.7); return true } } } return false }
const DRAY=['ray','nosegrind','smith','crooked','besSifir','feeble'], YRAY=['boardslide','tailslide','noseslide'], RP={nosegrind:[.3,0],besSifir:[-.32,0],smith:[.2,.2,1],feeble:[-.2,-.24,1],crooked:[.27,.34]} // [burun eğimi, tahta açısı]
const KUT=['yumruk','kollar','alkis','selam','dab','gitarH'], BOS=['elSalla','esne','saat','dans','kasi','silk','alin','isin','bagcik'], SUS=['geri','gozluk','toz'], GOV={gitarH:1}
function zipla(g=0){ if(D.dus) return; const ry=!!D.ray; if(D.ray){ D.rayAra=.24; D.ray=null; D.vy=12.8 } else if(D.yer){ const c=1/hypot(1,D.egG), v=D.vx*sin(D.yaw)+D.vz*cos(D.yaw); D.vy=dag()||suda?8.4+g*4.6+max(0,v*c*D.egG)*.85:12.7+g*4.4+max(0,v*c*D.egG)*.85; D.vx*=c; D.vz*=c } else return; D.v0=D.vy; D.gk=1; D.y+=.03; D.yer=false; D.hav=0; D.cift=0; D.tek=0; D.itt=0; D.kos=0; D.buf=0; D.vez=5; D.inisG=D.cok=0; D.sicr=1; D.sev=!ry&&!dag()&&!suda?(g>.97?3:g>.55?2:1):0; D.otoB=D.sev?.05:0; if(!D.sev) ekle('Ollie',30); son=null; SES.pop(g) }
// Duvar: düşmez, takılmaz. Kaykay düz kalır, duvardan öteye döner, gövde dikleşir; dönüş bitince kendini iter.
function duvar(c,vx,vz){ const v=hypot(vx,vz); if(v<1.5||c<1) return; const s=kis(-(vx*CN[0]+vz*CN[1])/v,0,1); if(s<.1) return
  const geri=vx*sin(D.yaw)+vz*cos(D.yaw)<0; let tx=CN[1],tz=-CN[0], y=vx*tx+vz*tz; if(abs(y)<v*.12) y=D.sek?D.sek.yon*(tx*D.sek.tx+tz*D.sek.tz):-(IN.x||((D.sekN=(D.sekN||0)+1)%2?1:-1)); const yn=y<0?-1:1; tx*=yn; tz*=yn
  const ac=.1+.52*s**3, X=tx*cos(ac)+CN[0]*sin(ac), Z1=tz*cos(ac)+CN[1]*sin(ac), y0=Math.atan2(X,Z1)+(geri?PI:0); let fr=y0-D.yaw; fr=Math.atan2(sin(fr),cos(fr)); if(abs(fr)<.05) return
  const yeni=!D.sek||D.sek.t>.12; D.sek={t:0,s:yeni?s:max(s,D.sek.s),fr,yapi:0,sure:max(.09,abs(fr)/9.6),X,Z:Z1,tx,tz,yon:1,v0:v,v1:v*(1-.72*s**1.6),it:0,taraf:CN[0]*cos(D.yaw)-CN[1]*sin(D.yaw)>0?1:-1}; D.itt=0; D.itb=.45+.3*s; D.tek=0
  if(yeni){ D.sekK={s,t:0,taraf:D.sek.taraf,fr,nx:CN[0],nz:CN[1]}; D.sars=.03+.07*s; SES.duvar(s); if(s<.6) surt();  } }
// Duvara dayanıp kaldıysa (ileri basılı, yol yok): elleriyle duvarı iter, en açık yöne dönüp yeniden kayar
function dayanma(dt,ox,oz){ if(c0n(D)){ D.dnx=CN[0]; D.dnz=CN[1]; D.dnT=.2 } else D.dnT=max(0,(D.dnT||0)-dt)
  if(!D.yer||D.ray||D.dus||D.sek||suda||IN.g<=0||IN.bas||!D.dnT||hypot(D.x-ox,D.z-oz)>2.8*dt){ D.dyn=max(0,(D.dyn||0)-dt*2); return } if((D.dyn=(D.dyn||0)+dt)<.38) return
  D.dyn=0; const a0=altK; let en=-1e9, Y=D.yaw; for(let i=0;i<16;i++){ const y=D.yaw+i*PI/8, X=sin(y), Z1=cos(y); let m=0; for(let r=1.2;r<=12;r+=1.2){ const x=D.x+X*r, z=D.z+Z1*r, h=yuk(x,z,D.y+1.2); if(kenar(x,z)>-1.1||abs(h-D.y)>.5+r*.5||FZ.itme(x,z,h+CK,h+BOY_,CP)) break; m=r } const p=m+2.2*cos(y-D.yaw)+2.5*(X*D.dnx+Z1*D.dnz); if(p>en){ en=p; Y=y } } altK=a0
  let fr=Y-D.yaw; fr=Math.atan2(sin(fr),cos(fr)); if(abs(fr)<.2) return; const X=sin(Y), Z1=cos(Y), taraf=D.dnx*cos(D.yaw)-D.dnz*sin(D.yaw)>0?1:-1
  D.sek={t:0,s:.85,fr,yapi:0,sure:abs(fr)/7.4,X,Z:Z1,tx:X,tz:Z1,yon:1,v0:1.2,v1:8.5,it:0,taraf}; D.sekK={s:.85,t:0,taraf,fr,nx:D.dnx,nz:D.dnz}; D.itt=0; D.itb=.3; cal(150,.14,'square',.07,1.5); surt() }
const c0n=d=>d.yer&&hypot(CN[0],CN[1])>.5
function sekAdim(dt){ const q=D.sek; if(!D.yer||D.ray||D.dus||suda||dag()){ D.sek=null; return } q.t+=dt; const e=yum(0,1,q.t/q.sure), d=q.fr*(e-q.yapi); q.yapi=e; D.yaw+=d
  let v=kar(q.v0,q.v1,yum(0,1,q.t/(q.sure+.04))); if(q.t>q.sure){ const u=(q.t-q.sure)/.26; if(IN.g>0) q.it+=q.s*24*dt*sin(PI*min(1,u)); v=q.v1+q.it; if(u>=1){ D.vx=q.X*v; D.vz=q.Z*v; D.sek=null; return } } D.vx=q.X*v; D.vz=q.Z*v }
// Havada bir yere çarpınca destek alır: kaykayın tekerleri yüzeye basar, dizler yükü alır, gövde kendini iter.
// Eşyanın üstü yakınsa ve ileri basılıysa iterek üstüne çıkar.
const DTUT=.14
function destek(c,vx,vz,istek=0){ if(D.yer||D.ray||D.dus||D.uc||D.firla||D.boru||dag()||suda||D.des?.t<.3||(D.desN||0)>=3) return false
  const nx=CN[0], nz=CN[1], l=hypot(nx,nz); if(l<.5) return false; const vn=-(vx*nx+vz*nz), v=hypot(vx,vz); if(!istek&&(vn<2.4||D.hav<.07)) return false
  let ust=0; if(IN.g>0||istek){ const a=altK; for(const m of [1.3,2]){ const X=D.x-nx*m, Z1=D.z-nz*m, h=yuk(X,Z1,D.y+3), u=h-D.y; if(u>.35&&u<2.9&&FZ.tavan(X,Z1,h+.3,.4)>h+BOY_+.3){ ust=u; break } } altK=a }
  const tx=vx+nx*vn, tz=vz+nz*vn, geri=ust?-min(9,max(5.5,vn*.75)):4.6+min(6,max(0,vn)*.34), X=tx*(ust?.8:.9)+nx*geri, Z1=tz*(ust?.8:.9)+nz*geri, B=D.yaw+D.don+D.donP
  let ny=Math.atan2(X,Z1), fr=B-ny; fr=Math.atan2(sin(fr),cos(fr)); D.desN=(D.desN||0)+1; if(D.isl){ if(D.isl.p>.5) islBitti(D.isl); else D.isl=null; D.roll=D.shv=0 } D.tut=null; D.otoB=0; D.otoG=''
  D.des={t:0,nx,nz,X,Z:Z1,fr,ust,it:0,vy:ust?Math.sqrt(2*YC*(ust+.55)):max(6.6,11.4-1.9*(D.desN-1)),s:kis(.55+v/30,.6,1)}; D.don=0; D.yaw=ny; D.donP=fr; D.vx=tx*.5; D.vz=tz*.5; D.sars=.03+.02*min(3,vn/8); SES.duvar(.4); surt();  return true }
function destekAdim(dt){ const q=D.des; q.t+=dt; if(D.yer||D.ray||D.dus||D.uc||D.boru||q.t>.62){ D.des=null; return }
  if(!q.it){ D.vy=max(D.vy,-3)*Math.exp(-22*dt)+YC*dt; if(IN.birak){ q.zip=1; IN.birak=false } if(q.t>=DTUT){ q.it=1; D.vx=q.X; D.vz=q.Z; D.vy=q.vy+(q.zip&&!q.ust?2.8:0); D.vez=4; ekle('Destek',80); SES.pop(.3) } }
  D.donP=q.fr*(1-yum(.08,.48,q.t)) }
// Duvarda kayma: havadayken duvara yandan değerse tekerler duvara basar ve kayar. Mıknatıs yok; dik çarpan yine duvardan seker.
const DKS=1.05
function duvarKay(c,vx,vz){ if(D.yer||D.ray||D.dus||D.uc||D.firla||D.boru||D.des||D.sal||dag()||suda||D.hav<.07||D.dkAra>0||(D.dkN||0)>=4) return false
  const l=hypot(CN[0],CN[1]); if(l<.5) return false; const nx=CN[0]/l, nz=CN[1]/l, vn=-(vx*nx+vz*nz), tx=vx+nx*vn, tz=vz+nz*vn, v=hypot(tx,tz); if(vn<.8||v<8||vn>v*1.15) return false
  for(const h of [.6,2,3.4]) if(!FZ.dolu(D.x-nx*(CP+.6),D.y+h,D.z-nz*(CP+.6),.3)) return false // alçak kenar duvar sayılmaz
  const B=D.yaw+D.don+D.donP, y=Math.atan2(tx,tz); let fr=B-y; fr-=PI*Math.round(fr/PI); if(D.isl){ if(D.isl.p>.5) islBitti(D.isl); else D.isl=null } D.roll=D.shv=0; D.tut=null; D.otoB=0; D.otoG=''
  D.dkN=(D.dkN||0)+1; D.dk={t:0,nx,nz,tx:tx/v,tz:tz/v,v:min(VB,hypot(vx,vz)*.97),vy:kis(D.vy*.4+9,7.5,10.5)}; D.don=0; D.yaw=y; D.donP=fr; D.gk=1; D.desN=0; D.sars=.03; SES.duvar(.5);  ekle('Duvar kayışı',140); return true }
function duvarBirak(zip){ const q=D.dk; D.dk=null; D.dkAra=.28; D.hav=.02; if(!zip) return; const X=q.tx*q.v*.94+q.nx*9, Z1=q.tz*q.v*.94+q.nz*9, B=D.yaw+D.donP; D.vx=X; D.vz=Z1; D.vy=12.8; D.yaw=Math.atan2(X,Z1); D.donP=Math.atan2(sin(B-D.yaw),cos(B-D.yaw)); D.vez=5; D.otoB=0; SES.pop(.5) }
function duvarAdim(dt){ const q=D.dk; q.t+=dt; D.don=0; D.otoB=0; D.kp+=dt*200; D.kt=0; if(D.ray||D.dus||D.yer){ D.dk=null; return } if(IN.birak){ IN.birak=false; duvarBirak(1); return }
  const w=FZ.itme(D.x,D.z,D.y+.6,D.y+2.2,CP+.45), a=w&&w.nx*q.nx+w.nz*q.nz; if(!w||a<.8||q.t>DKS||q.vy<-8){ D.vy=q.vy; duvarBirak(0); return }
  q.vy-=YC*.34*dt; q.v=max(6,q.v-1.6*dt); D.vx=q.tx*q.v-q.nx*1.2; D.vz=q.tz*q.v-q.nz*1.2; D.vy=q.vy }
function dustu(){ D.hk=null; D.des=D.dk=null;  D.ozel=0; D.sal=null; D.salA=0; D.uc=D.firla=0; D.dus=1.15; D.dusN=((D.dusN||0)%3)+1; D.kut=null; D.isl=null; D.tut=null; D.num=[]; D.kp=0; D.tek=0; D.don=D.donP=0; D.sars=.4; D.vx*=.5; D.vz*=.5; pop('Ah!',1); SES.dus();  }
function kesfet(ad){ if(D.kes.has(ad)) return; D.kes.add(ad); D.puan+=500; const n=[...D.kes].filter(a=>katlar.some(k=>k.kat===a)).length, m=katlar.length; pop(ad); setTimeout(()=>ufak(n<m?'Yukarı kat '+n+'/'+m:'Yukarı katın tamamı senin'),250); if(n===m){ D.puan+=3000; D.sars=.3 }  [0,4,7,12].forEach((k,i)=>setTimeout(()=>cal(330*2**(k/12),.35,'triangle',.14),i*80)) }
function kon(vy){ D.ozel=0; if(D.sal){ const u=(D.sal.n+1)*2*PI-D.sal.a, y=D.sal.y; if(u<.95) ekle(y<0?'Arka takla':'Ön takla',260,2); D.salA=u<.95?-y*u:D.sal.a<.95?y*D.sal.a:0; const kotu=u>=.95&&D.sal.a>=.95; D.sal=null; if(kotu){ D.yer=true; return dustu() } } const ks=altK, g=-vy; D.yer=true; D.oner=0; if(ks?.kat) kesfet(ks.kat); D.egG=egimi(D.yaw); const imp=max(0,(D.vx*S.gx+D.vz*S.gz)-vy)/Math.sqrt(1+S.gx*S.gx+S.gz*S.gz); if(ks?.zipla&&g>11.6){ D.vy=min(26,max(10+ks.zipla*11.5,g*.75*ks.zipla+7)); D.yer=false; D.hav=0; D.vez=9; D.tut=null; if(ks.zipla>.5) ekle(ks.n+' sekişi',60); cal(170,.35,'sine',.25,2.4); yakin(D.x,D.y,D.z,.6); return }
  if(D.isl){ if(D.isl.p<.5&&!D.isl.oto) return dustu(); if(D.isl.p>=.5) islBitti(D.isl); else D.isl=null } D.roll=D.shv=0; if(D.tut) D.tut=null; D.otoG=null; D.cift=0; D.desN=D.dkN=0; D.des=D.dk=null
  const tur=Math.round(abs(D.don)/PI); if(tur) ekle(tur*180+'',tur*tur*60+40,2); D.donP+=D.don-Math.sign(D.don)*(tur-tur%2)*PI; D.don=0
  let vh=D.vx*sin(D.yaw)+D.vz*cos(D.yaw); { const hz=hypot(D.vx,D.vz); if(hz>4&&!dag()){ let a=Math.atan2(D.vx,D.vz)-D.yaw+(vh<0?PI:0); a=Math.atan2(sin(a),cos(a)); if(abs(a)<.6){ D.yaw+=a*.5; vh=Math.sign(vh)*hz*(1-.2*(1-cos(a))) } } } // hafif yamuk inişte fark ettirmeden yardım: açı yarı yarıya düzelir, hız kaybolmaz
  const c=1/hypot(1,D.egG), s=D.egG*c, v=kis(vh*c+vy*s,-6,dag()?46:VB+3); D.vx=sin(D.yaw)*v; D.vz=cos(D.yaw)*v; D.vy=0; if(!dag()&&!suda){
    // Darbe anında tabanlar tahtada kalır. Dizler yükü kademeli alır.
    const darbe=yum(1,15,imp)
    D.inisG=max(D.cok||0,1.04*darbe+.12*yum(0,4,imp)); D.inT=tur?'inisYalpa':imp>18?'inisSert':'inis'
    D.inisT=0; D.vez=-min(3,imp*.19)
    D.itb=max(D.itb||0,.08+.17*darbe)
  }else{ D.vez=-min(6,imp*.36); D.cok=min(1,max(D.cok||0,imp/13+(D.num.length?.25:0))) }
   if(imp>14) D.sars=max(D.sars||0,.13*yum(14,28,imp)); if(imp>2.5||D.num.length) SES.inis(min(1,.12+imp/24),SES.yuzey(D.x,D.y,D.z,bastigi())); const n=D.num.length; if(n) sov(n); if(n||imp>17) yakin(D.x,D.y,D.z,2+min(8,n*2)); D.bic=0; D.kt=0; D.sicr=0; son=null; if(D.buf>0) zipla(D.com) }
// Gizli oda: ilk girişte adı ve puanı; akvaryumda her şey yavaş ve yüzerek
function odaGir(){ const g=dag()?null:icinde(D.x,D.z); if(g===D.gz) return; const su=g===AKV; if(su!==suda){ suda=su; YC=su?8.5:YG;  cal(su?520:240,.5,'sine',.2,su?.35:2.4) } D.gz=g; if(!g) return; D.uc=D.firla=0; const yeni=!D.kes.has(g.ad); if(yeni){ D.kes.add(g.ad); D.puan+=750 } pop(g.ad); if(yeni){ const n=GIZLI.filter(q=>D.kes.has(q.ad)).length; setTimeout(()=>ufak(n<GIZLI.length?'Gizli oda '+n+'/'+GIZLI.length:'Bütün gizli odalar senin! +3000'),350); if(n===GIZLI.length) D.puan+=3000; [0,4,7,12].forEach((k,i)=>setTimeout(()=>cal(330*2**(k/12),.35,'triangle',.14),i*80)) } if(su) setTimeout(()=>ufak(dokunmatik?'Suda Zıpla ile yüzersin':'Suda Boşluk ile yüzersin'),1900) }
// Bahçe göleti: suda kayılmaz. Batar, ekran kısa süre kapanır, kıyıdaki son sağlam yerden devam edilir
const GOL=[-215,164,45.6]; let perde=null
function golPerde(a){ if(!perde){ perde=document.createElement('div'); perde.style.cssText='position:fixed;inset:0;pointer-events:none;background:#1d5a63;opacity:0;transition:opacity .35s;z-index:1'; document.querySelector('canvas').after(perde) } perde.style.opacity=a }
function batAdim(dt){ const b=D.bat; b.t+=dt; D.px=D.x; D.py=D.y; D.pz=D.z; D.pyw=D.yaw+D.don+D.donP; D.vx*=Math.exp(-5*dt); D.vz*=Math.exp(-5*dt); D.x+=D.vx*dt; D.z+=D.vz*dt; D.y=max(-6.2,D.y-dt*(b.t<.35?6:2.6)); D.vy=0
  if(b.t>.75) golPerde(1); if(b.t>1.3){ const [x,y,z,yaw]=D.kara||b.yedek; D.bat=null; koy(x,y,z,yaw,6); D.yer=true; golPerde(0) } }
function golBak(dt){ const u=hypot(D.x-GOL[0],D.z-GOL[1]); if(u<GOL[2]&&D.y<-2.2&&!D.ray){ const a=Math.atan2(D.x-GOL[0],D.z-GOL[1]); D.bat={t:0,yedek:[GOL[0]+sin(a)*(GOL[2]+14),0,GOL[1]+cos(a)*(GOL[2]+14),a]}; D.dus=0; D.tek=0; D.itt=0; D.don=0; D.yer=false; cal(150,.5,'sine',.22,.4); cal(620,.25,'triangle',.08,2.2); return }
  D.karaT=(D.karaT||0)+dt; if(D.yer&&!D.dus&&!D.ray&&D.karaT>.6&&u>GOL[2]+16){ D.karaT=0; D.kara=D.karaS; D.karaS=[D.x,D.y,D.z,D.yaw] } }
function suAdim(dt){ D.vx*=Math.exp(-.12*dt); D.vz*=Math.exp(-.12*dt); if(!D.yer) for(const [a,b] of AKV.pinar){ const [x,z]=AKV.dun(a,b); if(hypot(D.x-x,D.z-z)<3.4&&D.vy<12) D.vy+=34*dt } else for(const [a,b] of AKV.pinar){ const [x,z]=AKV.dun(a,b); if(hypot(D.x-x,D.z-z)<2.8){ D.yer=false; D.hav=0; D.vy=11; D.y+=.1; son=null; ekle('Baloncuk',60); cal(300,.5,'sine',.2,2.6) } } if(D.y>34){ D.y=34; D.vy=min(D.vy,0) } }
const bastigi=()=>altK===YR?'yol:'+YR.ad.m:altK===KT?'esya:'+KT.n:altK?'kedi':''
function surt(){ if(!ses||sessiz) return; SES.kay() }
const KS=.74, TY=26, VM=21, VB=30, ITS=.56
// İtişin temas evresi süreyle değil, tahtanın aldığı yolla ilerler.
const BAS=.31, SON=.63, ADIM=1.42, ITG=7.9
function itis(v,dt){
  const p=1-D.itt/ITS
  let yeni=p+dt/ITS
  if(p<BAS && yeni>=BAS){ yeni=BAS+1e-8; surt() }
  else if(p>=BAS && p<SON){
    const a=(p-BAS)/(SON-BAS)
    const b=min(1,a+max(5.2,v)*dt/ADIM)
    // Temas süresi değişse de toplam itme aynı kalır.
    if(IN.g>0){ const e=(yum(0,1,b)-yum(0,1,a))*ITG*max(.2,1-max(0,v)/36); v+=D.itGoster?min(e,max(0,VM+1.2-v)):e; D.itk=min(1.6,(D.itk||0)+e*.42) } // D.itk: kamera ve ses itişi buradan duyar
    yeni=b===1?SON+1e-8:BAS+b*(SON-BAS)
  }
  D.itt=max(0,1-yeni)*ITS
  return v
}
// ---- Flysuit: burun kalkınca yavaşlar, dalınca hızlanır; halkalar hız verir
function firlat(){ Object.assign(D,{yer:false,ray:null,hav:0,vy:46,uc:0,firla:1,tek:0,itt:0,isl:null,tut:null,roll:0,shv:0,num:[],kp:0}); D.y+=.1; { const [ox,oz]=ODALAR[odaBul(D.x,D.z)].o, v=min(9,hypot(D.vx,D.vz)*.5); D.don=0; D.yaw=Math.atan2(ox-D.x,oz-D.z); D.vx=sin(D.yaw)*v; D.vz=cos(D.yaw)*v } D.sars=.2; son=null; pop('Uç!'); cal(110,.9,'sawtooth',.1,6); cal(420,.7,'sine',.1,2.4);  }
function tulum(){ D.uc=1; D.firla=0; D.ucT=0; D.isl=D.tut=null; D.roll=D.shv=0; D.yaw+=D.don; D.don=0; D.pit=.15; D.hv=max(21,hypot(D.vx,D.vz)); cal(260,.25,'sawtooth',.07,2.2); if(!D.ucBil){ D.ucBil=1; ufak(dokunmatik?'Yukarı yüksel, aşağı dal, Zıpla kapatır, Kanat rengi değiştirir':'Yukarı ok yüksel, aşağı ok dal, Boşluk kapat, C kanat rengi') } }
// Boru havasında yarım dönüş: ağızdan çıkınca yavaşça başlar, bütün uçuşa eşit yayılır, inişten hemen önce biter
const boruDon=u=>{ const a=.05,b=.93,r=.28; u=kis((u-a)/(b-a),0,1); const v=1/(1-r); return u<r?v*u*u/(2*r):u>1-r?1-v*(1-u)*(1-u)/(2*r):v*(u-r/2) }
// Karakter duvara yaslıyken dönüş yatayda değil duvarın düzleminde eşit hızla ilerler (yoksa ortada iki kat hızlanır)
function boruAci(q,u){ if(u>=1) return 0; const c=1/hypot(1,q.gx,q.gz), yk=Math.atan2(q.gx,q.gz), b1=D.yaw-yk, duz=b=>Math.atan2(sin(b)*c,cos(b)), p1=duz(b1); let p0=duz(b1+q.fr)-p1; if(q.fr>0&&p0<-.01) p0+=2*PI; if(q.fr<0&&p0>.01) p0-=2*PI; const p=p1+p0*(1-u); let d=Math.atan2(sin(p),cos(p)*c)-b1; while(q.fr>0&&d<-.02) d+=2*PI; while(q.fr>0&&d>2*PI-.02) d-=2*PI; while(q.fr<0&&d>.02) d-=2*PI; while(q.fr<0&&d<-2*PI+.02) d+=2*PI; return d }
function ucus(dt){ D.ucT+=dt; D.pit=kar(D.pit,D.hv<13?-.55:IN.y*.6-.09,1-Math.exp(-3.4*dt)); D.hv=kis(D.hv+((22-D.hv)*(D.hv>22?.2:.5)-sin(D.pit)*15+(IN.hiz&&D.hv<36?12:0))*dt,11,46); D.yaw-=D.sx*2.15*dt; D.yat=kar(D.yat,D.sx*.85,1-Math.exp(-6*dt))
  { const q=kenar(D.x,D.z)+14; if(q>0){ const [ox,oz]=ODALAR[odaBul(D.x,D.z)].o; let fr=Math.atan2(ox-D.x,oz-D.z)-D.yaw; fr=Math.atan2(sin(fr),cos(fr)); D.yaw+=kis(fr,-1,1)*min(1.2,q/12)*2.6*dt } } // duvara yaklaşınca içeri kıvrılır
  const c=cos(D.pit)*D.hv; D.vx=sin(D.yaw)*c; D.vz=cos(D.yaw)*c; D.vy=sin(D.pit)*D.hv-1; D.x+=D.vx*dt; D.y+=D.vy*dt; D.z+=D.vz*dt; katYardim(D,dt); if(D.y>TAVAN-6){ D.y=TAVAN-6; D.pit=min(D.pit,0) } if(carp(D)>12&&kenar(D.x,D.z)<-1){ if(D.y<H(D.x,D.z)+TY) return dustu(); D.uc=0; D.hav=0; D.oner=1; birak(); return }
  if(D.y<67&&fanlar.some(q=>hypot(q.x-D.x,q.z-D.z)<6)){ D.y+=20*dt; D.pit=kar(D.pit,.35,1-Math.exp(-5*dt)) } // vantilatörün sütunu yukarı taşır
  { const h=siradaki(); if(h){ const u=hypot(h.x-D.x,h.z-D.z); let fr=Math.atan2(h.x-D.x,h.z-D.z)-D.yaw; fr=Math.atan2(sin(fr),cos(fr)); if(u<38&&u>3&&abs(fr)<.8){ D.yaw+=fr*1.5*dt; D.y+=kis(h.y-1.3-D.y,-7,7)*.9*dt } } } // sıradaki halkaya hafif yardım
  D.ucZ=(D.ucZ||0)+dt; const g=halkaGec(D,D.ucZ); if(g){ const {h,pk,say}=g; D.puan+=100; D.hv=min(42,D.hv+5);  cal(330*2**(pent[(say-1)%5]/12+((say-1)/5|0)*.5),.4,'triangle',.16); ufak(pk.ad+' '+say+'/'+pk.n)
    if(g.sure){ D.puan+=2000; D.sars=.3; pop(pk.ad+' tamam! '+g.sure.toFixed(1)+' sn'); [0,4,7,12,16].forEach((k,i)=>setTimeout(()=>cal(392*2**(k/12),.4,'triangle',.14),i*90)); setTimeout(()=>ufak(g.kanat?'Yeni kanat: '+g.kanat:g.yeni?'Yeni rekor':'Rekorun '+g.rekor.toFixed(1)+' sn'),700); setTimeout(()=>parkurSifirla(pk),2500) } }
  { const q=yildizAl(D); if(q){ D.puan+=50; cal(660*2**(pent[q.say%5]/12),.16,'triangle',.1); if(q.hepsi){ D.puan+=5000; pop('Bütün yıldızlar!'); setTimeout(()=>ufak(q.kanat?'Yeni kanat: '+q.kanat:'Yıldızlar yeniden asılıyor'),900) } } }
  if(altinTut(D)){ D.puan+=1000; D.hv=46; pop('Altın uçak! +1000');  cal(520,.5,'square',.06,2.5) }
  if(IN.c&&!D.kc) ufak(kanatDegis()); D.kc=IN.c
  if(IN.birak){ D.uc=0; D.hav=.2; cal(300,.2,'triangle',.08,.5); return } const y=yuk(D.x,D.z,D.y+.6); if(D.y<=y){ D.y=y; const g=max(-9,D.vy); D.uc=0; birak(); D.yat=0; D.vy=0; ekle('Uçuş',min(600,60+D.ucT*30)); kon(g) } }
// İniş hattıyla uyumlu en yakın rayı seç. Kesişimlerde liste sırası belirleyici olmasın.
// Kaykayın gövdesi demiri nerede kesiyor: burun, orta, kuyruk ya da dingil. Kötü girişte uç takılır.
const RYT={tip:'ray',yan:0,tak:0,uc:0}
function rayYan(r,ax,az,v,t){ const y=Math.sign(v), L=hypot(ax,az)||1, ux=ax/L*y, uz=az/L*y, B=D.yaw+D.don+D.donP, bx=sin(B), bz=cos(B), dik=bx*uz-bz*ux, duz=bx*ux+bz*uz
  const X=D.x-r.a[0]-ax*t, Z1=D.z-r.a[2]-az*t, yan=X*uz-Z1*ux, uc=abs(dik)>.12?kis(-yan/dik,-1.1,1.1):0, hiz=hypot(D.vx,D.vz)||1, uy=abs(D.vx*ux+D.vz*uz)/hiz
  RYT.uc=uc; RYT.yan=0; RYT.tak=0
  if(abs(dik)>.5){ RYT.yan=Math.sign(dik); RYT.tip=uc>.36?'noseslide':uc<-.36?'tailslide':'boardslide'; RYT.tak=abs(uc)>.8||uy<.6?.5+.5*(1-uy):0 }
  else if(IN.g<0) RYT.tip='besSifir'
  else if(abs(dik)>.13) RYT.tip=uc>.25?(IN.g>0?'crooked':'nosegrind'):uc<-.25?(dik*yan>0?'smith':'feeble'):'ray'
  else RYT.tip=IN.g>0&&D.com>.02?'nosegrind':'ray' }
// Kaykayın bir ucu takılır: tahta duraklar, gövde öne savrulur, kollar toparlar
function takil(s,uc){ s=kis(s,.25,1); if(D.tkl&&D.tkl.t<.2) return; D.tkl={t:0,s,uc:uc<0?-1:1,yon:Math.sign(sin(D.yaw*7+D.x))||1}; D.sars=.03+.05*s; cal(120,.1+.08*s,'square',.05+.04*s,.6); surt(); if(D.ray) D.ray.v*=1-.42*s }
// Demiri kesip geçerken kaykay demirin hizasındaysa ucu takılır, tahta hop eder, hız düşer
function ucTakil(oy){ const vx=D.vx, vz=D.vz, v=hypot(vx,vz); if(v<3) return
  for(const r of raylar){ const ax=r.b[0]-r.a[0], az=r.b[2]-r.a[2], L=hypot(ax,az); if(L<.01) continue; const ux=ax/L, uz=az/L, X=D.x-r.a[0], Z1=D.z-r.a[2], t=X*ux+Z1*uz; if(t<0||t>L) continue; const yan=X*uz-Z1*ux, yv=vx*uz-vz*ux; if(abs(yan)>.55||yan*yv>0||abs(yv)<v*.55) continue
    const h=kar(r.a[1],r.b[1],t/L); if(h<D.y-.12||h>D.y+.5) continue
    D.y=max(D.y,h+.05); D.vy=max(D.vy,3.4); D.vx*=.6; D.vz*=.6; D.rayAra=.3; D.isl=null; D.tut=null; takil(.55+.45*min(1,v/22),1); ufak(r.n); return } }
// Demire binme: yardım yok. Kaykayın altı bu karede demirin üstüne iniyor ve demir gerçekten kaykayın altından geçiyorsa biner. Yanından geçen geçip gider.
const TAHTA={boy:.98,en:.30,demir:.12}
function raySec(d,ox,oy,oz){
  if(d.rayAra>0) return null
  const hiz=hypot(d.vx,d.vz); if(hiz<2) return null
  const B=d.yaw+d.don+d.donP, bx=sin(B), bz=cos(B); let secim=null, en=Infinity
  for(const r of raylar){
    const ax=r.b[0]-r.a[0], az=r.b[2]-r.a[2], L=hypot(ax,az); if(L<.01) continue
    const ux=ax/L, uz=az/L, X=d.x-r.a[0], Z1=d.z-r.a[2], u=X*ux+Z1*uz; if(u<0||u>L) continue
    const v=d.vx*ux+d.vz*uz; if(abs(v)<2||abs(v)<hiz*.5||r.kop&&(d.vy<-10||abs(v)<7)) continue
    const yan=abs(X*uz-Z1*ux); if(yan>TAHTA.boy*abs(bx*uz-bz*ux)+TAHTA.en*abs(bx*ux+bz*uz)+TAHTA.demir) continue
    const u0=(ox-r.a[0])*ux+(oz-r.a[2])*uz, h=kar(r.a[1],r.b[1],u/L), h0=kar(r.a[1],r.b[1],u0/L); if(oy-h0<-.12||d.y-h>.05||d.y-h>=oy-h0) continue
    if(yan<en){ en=yan; secim={r,t:u/L,ax,az,v} }
  }
  return secim
}
function yolSay(){ const r=D.yer&&altK===YR?YR:null; if(!r) return; const a=r.ad; if(!a.kapali&&D.yolB?.ad!==a&&r.s>30&&r.s<a.L-30){ D.yolB={ad:a,az:r.s,en:r.s,bit:0}; ufak(a.ad) }
  if(D.yolB?.ad===a&&!D.yolB.bit){ const b=D.yolB; b.az=min(b.az,r.s); b.en=max(b.en,r.s); if(b.en-b.az>a.L*.35){ b.bit=1; ekle(a.ad,300); noktaVer(a.ad) } } }
// Oda sırası ve tam tur: oda, salon, mutfak, yine oda
function odaSay(){ const o=odaBul(D.x,D.z); if(o===D.odaN) return; D.odaN=o; ufak(ODALAR[o].ad) }
// Takla: havadayken geri tuşu arkaya, ileri tuşuna yeniden basmak öne çevirir. Tuş basılıysa ve süre yetiyorsa bir tur daha atar.
function taklaAdim(dt){ const g=IN.g, bas=g!==0&&g!==D.g0; D.g0=g; const hv=!D.yer&&!D.ray&&!D.dus&&!D.uc&&!D.firla&&!suda&&!dag()
  if(!hv) return
  const h=max(0,D.y-yuk(D.x,D.z,D.y+.3)), kal=(D.vy+Math.sqrt(D.vy*D.vy+2*YC*h))/YC
  if(!D.sal){ if(bas&&D.hav>.05&&D.isl?.oto&&D.isl.p<.3){ D.isl=null; D.roll=D.shv=0 } if(bas&&D.hav>.05&&!D.isl&&!D.tut&&!D.ozel&&kal>.4) D.sal={y:g<0?-1:1,a:0,w:0,n:0}; else return }
  const q=D.sal, son=(q.n+1)*2*PI
  q.w=kar(q.w,kis((son-q.a)/max(.12,kal*.8),7,17),1-Math.exp(-14*dt)); q.a+=q.w*dt; D.kp+=dt*200
  if(q.a>=son){ q.n++; ekle((q.n>1?q.n+' kat ':'')+(q.y<0?'Arka takla':'Ön takla'),q.n*260,2); if(!((q.y<0?g<0:g>0)&&kal>.5)){ D.salA=q.y*(q.a-son); D.sal=null } } }
function adim(dt){ if(D.bat){ batAdim(dt); return } if(!dag()) golBak(dt); if(D.bat) return; GV.adim(dt); KEDI.adim(dt,D); CALGI.adim(dt,D); if(D.yer&&!D.ray&&kedide(altK)){ D.x+=KEDI.dx; D.z+=KEDI.dz } if(!dag()){ odaSay(dt); kaldir(dt) } D.px=D.x; D.py=D.y; D.pz=D.z; D.pyw=D.yaw+D.don+D.donP; W.y=D.y; odaGir(); if(suda&&!D.dus&&!D.ray) suAdim(dt); const yerde=D.yer&&!dag()&&!D.ray&&!D.dus&&!suda
  const direksiyon=yerde?IN.x:0
  D.bakis=kar(D.bakis||0,direksiyon,1-Math.exp(-24*dt))
  D.omuz=kar(D.omuz||0,D.bakis,1-Math.exp(-15*dt))
  D.kalcaDon=kar(D.kalcaDon||0,D.omuz,1-Math.exp(-10*dt))
  // Ters komutta tahta önce düze döner.
  // Direksiyon yaylıdır: hızı da süreklidir, viraja yumuşak girer ve taşmadan oturur.
  const tepki=yerde?(D.sx*IN.x<0?44:IN.x?38:34):(abs(IN.x)>abs(D.sx)?12:14)
  // Önce ağırlık kayar (D.ag), kaykay o yatışın peşinden döner (D.sx). İterken ayak yerdeyse ağırlık sınırlı kayar.
  if(yerde){ const yerAyak=D.itt>0?yum(.12,.3,1-D.itt/ITS)*(1-yum(SON,.8,1-D.itt/ITS)):0, h=IN.x*(1-.45*yerAyak), r=tepki*1.45; D.agv=((D.agv||0)+(h-(D.ag||0))*r*r*dt)/(1+2*r*dt+r*r*dt*dt); D.ag=kis((D.ag||0)+D.agv*dt,-1,1); const s0=D.sx; D.sx=kis(D.sx+(D.ag-D.sx)*(1-Math.exp(-tepki*1.15*dt)),-1,1); D.sxv=(D.sx-s0)/dt }
  else { D.sxv=((D.sxv||0)+(IN.x-D.sx)*tepki*tepki*dt)/(1+2*tepki*dt+tepki*tepki*dt*dt); D.sx=kis(D.sx+D.sxv*dt,-1,1); D.ag=D.sx; D.agv=0 } D.buf=max(0,D.buf-dt)
  D.rayAra=max(0,(D.rayAra||0)-dt); D.denge=(D.denge||0)*Math.exp(-5*dt)
  if(!yerde){ D.kayma=0; D.kaydi=false }
  if(D.inisG){
    if(!yerde||D.kos){ D.inisG=D.cok=0 }
    else{
      const t=D.inisT+=dt, g=D.inisG, dip=.055+.035*g, son=dip+.25+.13*g
      D.cok=g*yum(0,dip,t)*(1-yum(dip,son,t))
      if(t>=son) D.inisG=0
    }
  }
  if(D.dus){ D.dus-=dt; D.vx*=Math.exp(-2.6*dt); D.vz*=Math.exp(-2.6*dt); D.x+=D.vx*dt; D.z+=D.vz*dt; carp(D); if(!D.yer){ D.vy-=YC*dt; D.y+=D.vy*dt } const h=yuk(D.x,D.z,D.y+.6); if(D.y<=h||D.yer&&h>D.y-.3){ D.y=h; D.yer=true; D.vy=0 } else D.yer=false; if(D.dus<=0){ D.dus=0; D.vx=D.vz=0; if(dag()) D.yaw=Math.atan2(orta(-D.z+14)-D.x,-14); else { yuz(D.x,D.z,D.y+.3); if(hypot(S.gx,S.gz)>.3) D.yaw=Math.atan2(-S.gx,-S.gz) } } return }
  { const a=IN.g<0&&!IN.bas&&yerde&&!D.kos&&!D.tek&&D.vx*sin(D.yaw)+D.vz*cos(D.yaw)>.6; D.fr=kar(D.fr||0,a?1:0,1-Math.exp(-(a?18:10)*dt)); if(D.fr<.002) D.fr=0 } D.itk=(D.itk||0)*Math.exp(-3.2*dt)
  // Kenarda asılma: çukur ağzında tutuş basılıysa tepede asılı kalır, bırakınca ya da 0,9 saniyede içeri döner
  if(D.asi){ const a=D.asi; if(!D.boru||D.yer||D.ray||D.dus) D.asi=null; else if(D.vy<=0||a.ad){ if(!a.ad){ a.ad=1; a.vx=D.vx; a.vz=D.vz; ekle('Kenarda asılma',180) } a.t+=dt; if(IN.c&&a.t<.9){ D.vx=D.vz=0; D.vy=0; D.boru.t-=dt } else { D.vx=a.vx; D.vz=a.vz; D.asi=null } } }
  if(D.boru){ if(D.yer||D.ray||D.dus) D.boru=null; else { const q=D.boru; q.t+=dt; D.donP=boruAci(q,boruDon(q.t/q.sure)) } } else if(!D.des) D.donP*=D.dk?Math.exp(-dt*12):Math.exp(-dt*(D.ray?14:D.yer?9:2.6)); D.com=IN.bas&&(D.yer||D.ray)?min(1,D.com+dt*2.4):max(0,D.com-dt*6)
  if(D.isl){ const q=D.isl; q.p+=dt/q.sure; const e=min(1,q.p); { const k=dag()?e:yum(.05,.86,e); islSec(q); D.roll=q.f*PI*2*k*q.fy } D.shv=q.imp?0:q.s*PI*(dag()?2:1)*e*q.sy; D.imp=q.imp*PI*2*yum(.08,.9,e); if(q.p>=1){ D.roll=D.shv=0; islBitti(q) } }
  if(!dag()){ if(D.hk) return TR.adim(dt); if(TR.gir()) return }
  if(!dag()&&!D.firla&&D.y<18&&fanlar.some(q=>hypot(q.x-D.x,q.z-D.z)<4.2)) return firlat(); if(D.firla&&D.vy<17) tulum(); if(D.uc) return ucus(dt)
  const f=[sin(D.yaw),cos(D.yaw)]
  if(D.ray){ const q=D.ray, a=q.r.a, b=q.r.b, L=hypot(b[0]-a[0],b[2]-a[2]); q.t+=q.y*q.v*dt/L
    const tut=yum(0,.105,q.s+dt)
    D.x=kar(a[0],b[0],q.t)+q.dx*(1-tut); D.z=kar(a[2],b[2],q.t)+q.dz*(1-tut)
    D.y=kar(a[1],b[1],q.t)-.1+q.dy*(1-tut); D.kp+=dt*220; q.s+=dt; if(!q.r.kop) q.v-=.7*dt; if(IN.birak){ const g=D.com; zipla(g); D.vx=(b[0]-a[0])/L*q.y*q.v; D.vz=(b[2]-a[2])/L*q.y*q.v; D.vx+=-cos(D.yaw)*IN.x*3; D.vz+=sin(D.yaw)*IN.x*3; return } { const e=(b[1]-a[1])/L*q.y; q.v=min(34,max(0,q.v-YC*.55*e*dt)); D.egim=e/.8 } if(q.r.kop||q.r.zin){ if(q.r.kop) q.v-=2.4*dt; const n=q.t>1?q.r.ileri:q.t<0?q.r.geri:null; if(n){ const L1=hypot(n.b[0]-n.a[0],n.b[2]-n.a[2]), as=abs(q.t>1?q.t-1:q.t)*L; q.t=q.t>1?as/L1:1-as/L1; q.r=n } { const c=q.r, w=Math.atan2((c.b[0]-c.a[0])*q.y,(c.b[2]-c.a[2])*q.y); let fr=w-D.yaw; fr=Math.atan2(sin(fr),cos(fr)); D.yaw+=fr*(1-Math.exp(-14*dt)) } } if(q.v<(q.r.kop?7:2)){ D.rayAra=.25; D.ray=null; D.vx=sin(D.yaw)*q.v; D.vz=cos(D.yaw)*q.v; D.vy=q.r.kop?3:0; D.yer=false; D.hav=0; return } if(q.t<0||q.t>1){ D.vx=(b[0]-a[0])/L*q.y*q.v; D.vz=(b[2]-a[2])/L*q.y*q.v; D.rayAra=.22; D.gk=1; D.vy=max(-12,(b[1]-a[1])/L*q.y*q.v); D.yer=false; D.hav=0; D.ray=null } else { iz(D.x,D.y,D.z,D.yaw); yakin(D.x,D.y,D.z,.6) } return }
  if(D.yer){ let v=D.vx*f[0]+D.vz*f[1], yan=D.vx*cos(D.yaw)-D.vz*sin(D.yaw); const donus=1.1*D.sx*kis(2.45-abs(v)*.04,1.5,2.45)*dt*kis(abs(v)/3+.4,0,1)
    // Yüksek hızda sert direksiyon, frenle daha geniş arka teker kayması.
    const fren=IN.g<0
    const kay=yerde&&fren&&!D.tek&&!D.kos&&!D.com?yum(.36,.86,abs(D.sx))*yum(5.5,12,v):0
    D.kayma=kar(D.kayma||0,kay,1-Math.exp(-dt*(kay>D.kayma?9:13)))
    if(D.kayma>.47&&!D.kaydi){ D.kaydi=true; surt(); ekle('Powerslide',65) }
    if(D.kayma<.12) D.kaydi=false
    if(D.kayma>.2){
      v*=Math.exp(-.18*D.kayma*dt)
    }
    D.yaw-=donus*(1+.36*D.kayma)
    // Arka tekerler virajda önceki doğrultuyu kısa süre korur.
    if(yerde&&v>0) yan+=v*sin(donus)*(.39+.95*D.kayma)*yum(3,14,v)
    yuz(D.x,D.z,D.y+.6); { const gR=-S.gx*cos(D.yaw)+S.gz*sin(D.yaw), c2=1/(1+S.gx*S.gx+S.gz*S.gz); D.gR=gR; const etki=dag()?(v>9?.42:.8):0; if(etki) D.yaw+=kis(gR*YC*c2/max(abs(v),7)*etki,-2.6,2.6)*dt*(v<0?-1:1) } // yönü yalnız oyuncu verir
    // üst katların dik duvarında hız bitince burun aşağı döner, yoksa kaykay duvarda asılı kalır
    if(katDik&&D.yer&&!dag()&&!D.tek&&abs(v)<5&&hypot(S.gx,S.gz)>.8&&katDik(D.x,D.y,D.z)){ let fr=Math.atan2(-S.gx,-S.gz)-D.yaw; fr=Math.atan2(sin(fr),cos(fr)); D.yaw+=fr*min(1,dt*7) }
    const yolda=altK===YR; const F=[sin(D.yaw),cos(D.yaw)]; D.egG=S.gx*F[0]+S.gz*F[1]
    if(fren){ if(dag()){ if(v>3) v-=17*dt } else if(v>.05){ v=max(0,v-kar(8+17*(D.fr||0)**1.5,9,D.kayma)*dt); D.frT=.45; if(D.fr>.5&&D.kayma<.3&&Math.random()<dt*34){ const c=cos(D.yaw)*(Math.random()-.5)*.5, s=-sin(D.yaw)*(Math.random()-.5)*.5;  } } else if((D.frT=(D.frT||0)-dt)<=0) v=max(-4,v-7*dt); D.itt=0 } if(!dag()&&!IN.g&&!IN.hiz&&abs(v)<15&&abs(D.egG)<.12) v-=Math.sign(v)*min(abs(v),(.45+2.4*(1-yum(0,4,abs(v))))*dt); v-=dag()?v*abs(v)*(IN.g>0?.0058:.0092)*(1+abs(D.sx)*.5)*dt:v*(yerde?.052:.075)*dt+Math.sign(v)*.15*dt; const c=1/hypot(1,D.egG); D.egim=kar(D.egim,D.egG,.25)
    if(dag()){ if(v<9&&IN.g>=0) v+=5*dt;  }
    else if(IN.g>0&&!D.tek&&v<VM) v+=(v<4?9:2.2)*dt
    
    if(D.kos>0){ const e=D.kos/KS; D.kos-=dt; D.itt=0; const p=1-D.kos/KS; if(p<.8&&v<12) v+=21*dt; if(e>.08&&D.kos/KS<=.08) { D.cok=.5; D.vez=-3.2; surt(); cal(120,.12,'square',.12,.6);  } if(D.kos<=0) D.kos=0 } // kaykay önde koşar, tahtayı atıp üstüne atlar
    else if(dag()) D.itt=0; else if(D.itt>0) v=itis(v,dt); else if(IN.g>0&&!D.tek&&D.com<.05){ if(abs(D.egG)>.35||abs(D.gR)>.45){ if(v<VM) v+=9*dt } else { D.itb-=dt; if(D.itb<=0&&!(D.inisG&&D.cok>.32)&&!IN.hiz&&D.egG>-.055){
        const seyir=v>=VM-1.5
        if(!seyir||v<=VM+1.5&&abs(D.egG)<.08&&abs(D.gR)<.24){
          D.itGoster=seyir
          D.itt=ITS; setTimeout(()=>{ if(D.yer&&!D.ray) SES.itis() },110)
          D.itb=seyir?1.18:max(.04,kar(.02,.62,yum(6,24,v)))
        }
      } } } else D.itb=0 // asıl hız ayak yeri iterken gelir
    v-=YC*D.egG*c*(D.egG>0&&v>0&&IN.g>0?.58:yerde&&D.egG<0?.70:.92)*dt; if(D.com>.2&&D.egG<-.15) v+=6*dt
    if(yolda&&IN.g>0&&D.egG>.03&&v<18) v+=(YC*.58*D.egG*c+9)*dt // yokuş yukarı gazı bırakmazsan yol taşır
    { const q=EV.hiz(D.x,D.z,D.y); if(q){ const b=tusBas(D.x+f[0]*.9,D.z+f[1]*.9,q.ky); if(b?.ilk){ D.tusS=D.serit?min(2,(D.tusS||0)+1):0; SES.tus(D.tusS); D.vez-=1.6; if(v>0&&v<VB) v=min(VB,v+4.6); if(D.tusS===2) ekle('Tuşlar',40) } D.serit=.25 } else D.serit=max(0,(D.serit||0)-dt) } // tuşlar yalnız iter, yönü oyuncu verir
    { const b=IN.hiz&&IN.g>=0&&!D.tek; if(b&&!D.bo){ cal(150,.45,'sawtooth',.05,3); D.vez-=2.5 } D.bo=b; if(b){ if(v<(dag()?40:VB)) v+=(v<0?30:17)*dt;  } else if(!dag()&&v>VM+2) v-=(v-VM-2)*(yerde&&D.egG<-.1?.08:.31)*dt } v=kis(v,-5,dag()?46:VB+3); yan*=Math.exp(-(yerde?10-7*D.kayma:6)*dt)
    if(v<-2.6&&D.egG>.12){ D.yaw+=PI; D.donP-=PI; v=-v; F[0]*=-1; F[1]*=-1; yan=0; D.egG*=-1 } // yokuşta durunca geri dönüp iner
    D.vx=F[0]*v+cos(D.yaw)*yan; D.vz=F[1]*v-sin(D.yaw)*yan; D.yat=dag()?kar(D.yat,D.sx*.72*kis(v/11,0,1),1-Math.exp(-9*dt)):kar(D.yat,Math.atan(max(0,v)*kis(2.45-abs(v)*.04,1.5,2.45)*(1+.36*(D.kayma||0))*D.ag/YS)*.36,1-Math.exp(-34*dt)) // yatış savrulma kuvvetinden gelir: hızla ve direksiyonla büyür
    if(IN.c&&v>2){ if(!D.tek){ ekle(dag()?'Kuyruk':'Arka teker',40); D.tek=.01 } D.tek+=dt; D.kp+=dt*110; if(D.tek>4){ D.tek=0; IN.c=false } } else D.tek=0
    if(!D.tek){ D.kt+=dt; if(D.kt>.68&&D.num.length) topla() }
    if(IN.birak){ zipla(D.com); return } }
  else { D.dkAra=max(0,(D.dkAra||0)-dt); if(D.dk) duvarAdim(dt); if(!dag()&&!D.firla&&!D.dk&&D.y>TY&&D.y-yuk(D.x,D.z,D.y)>TY-4){ if(IN.birak) return tulum(); if(!D.oner&&D.vy<0&&D.hav>.3){ D.oner=1; ufak(dokunmatik?'Zıpla tulumu açar':'Boşluk tulumu açar') } } if(suda&&IN.birak&&D.hav>.2){ D.vy=min(10,max(D.vy,0)+7.5); cal(420,.22,'sine',.12,1.8);  if(!D.isl&&!D.tut&&D.vy>6) oto(); IN.birak=false } if(IN.birak){ if(D.hav<.16&&D.vy<=0){ D.yer=true; zipla(D.com); return } const yq=!dag()&&!suda&&FZ.itme(D.x,D.z,D.y+.45,D.y+BOY_,1.9,0,0); if(D.des&&!D.des.it) ; else if(yq&&(yq.nx||yq.nz)&&(CN[0]=yq.nx,CN[1]=yq.nz,destek(0,D.vx,D.vz,1))) ; else if((dag()||suda)&&!D.cift){ D.cift=1; D.vy=max(D.vy*.35,0)+8.8; D.hav=.02; D.otoG=null; D.sicr=1; D.vez=5; ekle('Çift zıplama',40); cal(260,.1,'square',.14,.7); cal(420,.18,'triangle',.1,2.2);  } else if(!(havaS()>.62&&oto())) D.buf=.2 } if(D.otoB>0){ D.otoB-=dt; if(D.otoB<=0) oto(D.sev) } D.don-=D.sx*7.7*dt; D.vx+=-cos(D.yaw)*IN.x*3*dt+f[0]*IN.g*3*dt; D.vz+=sin(D.yaw)*IN.x*3*dt+f[1]*IN.g*3*dt; if(!D.dk) D.vy-=YC*(D.gk||1)*dt; D.hav+=dt; if(D.des) destekAdim(dt); D.yat*=.96; D.egim*=.985
    const yukS=D.y-H(D.x,D.z); if(!D.ozel&&D.otoG==null&&D.hav>.1){ D.otoG='' } // numarayı yalnız oyuncu yapar
    const otoT=!!D.otoG&&!D.sal&&D.hav>.14&&yukS>.9&&(D.vy>-3||yukS>2.2)
    if(IN.c&&D.gz&&!D.ozel&&D.hav>.08&&!D.isl){
      D.otoG=''; D.otoB=0; D.ozel=GIZLI.indexOf(D.gz)+1; D.ozT=0
      ekle(['Mercan dalışı','Fare kapanı','Kısa devre','Sayfa çevir'][D.ozel-1],240,2)
    }
    if(D.ozel){ D.ozT+=dt; D.tut=null }
    else if((IN.c||otoT)&&!D.isl&&!D.sal){ if(!D.tut){ const ad=!IN.c?D.otoG:IN.x<-.4?'Melon tutuş':IN.x>.4?'Indy tutuş':IN.g<-.4?'Tail tutuş':ELG[(D.gn=(D.gn||0)+1)%ELG.length]; D.tut={ad,t:0}; ekle(ad,SOVG.includes(ad)?160:IN.c?80:50,2) } D.tut.t+=dt; D.kp+=dt*320 } else D.tut=null }
  if(D.sek) sekAdim(dt)
  const gvx=D.vx, gvz=D.vz, v0c=hypot(D.vx,D.vz), ox=D.x, oz=D.z, oy=D.y, cs=D.yer?1/hypot(1,D.egG):1; D.x+=D.vx*cs*dt; D.z+=D.vz*cs*dt; const vy0=D.yer?hypot(D.vx,D.vz)*cs*D.egG*(D.vx*f[0]+D.vz*f[1]<0?-1:1):0, dudak=D.yer&&D.egG>.9&&kenar(D.x,D.z)>(dag()?-.06:-.41)&&D.vx*S.gx+D.vz*S.gz>0; let c=dudak?0:carp(D); if(!dag()&&!dudak) c=basamak(D,ox,oy,oz,c); if(c&&D.yer){ if(dag()){ const n=f[0]*CN[0]+f[1]*CN[1]; if(abs(n)>.72&&c>2){ const h=min(3.4,c*.22); D.vx=CN[0]*h; D.vz=CN[1]*h } } else duvar(c,gvx,gvz) } else if(c&&!D.dk){ if(!duvarKay(c,gvx,gvz)) destek(c,gvx,gvz) } if(!dag()) dayanma(dt,ox,oz)
  if(dag()&&D.yer&&IN.g>0&&hypot(D.x-ox,D.z-oz)<1.2*dt){ D.tak=(D.tak||0)+dt; if(D.tak>.35){ const y=dag()?Math.atan2(orta(-D.z+14)-D.x,-14):D.gz?(([x,z])=>Math.atan2(x-D.x,z-D.z))(D.gz.dun(0,4+D.gz.dep/2)):Math.atan2(-D.x,-D.z); let fr=y-D.yaw; fr=Math.atan2(sin(fr),cos(fr)); if(abs(fr)<.5) fr+=PI*.6; D.yaw+=fr; D.donP-=fr; D.vx=sin(D.yaw)*6; D.vz=cos(D.yaw)*6; D.tak=0 } } else D.tak=0 // köşede kalırsa döner
  if(c>13&&dag()&&!D.dus) return dustu(); if(c>4&&D.yer&&!dag()) D.denge=kis(c/18,0,1)*(CN[0]*cos(D.yaw)-CN[1]*sin(D.yaw)||.5)
  if(c>8&&D.yer){ D.vez=-3; D.sars=.095; SES.duvar(1) }
  if(D.yer){ const eG=D.egG, n0=[S.gx,S.gz], v=hypot(D.vx,D.vz); yuz(D.x,D.z,D.y+.6); let ak=0; const h=S.h, yG=S.gx*sin(D.yaw)+S.gz*cos(D.yaw), vy1=v*yG/hypot(1,yG); const gir=!dag()&&yG<-.3&&v<21&&(q=>q>-3&&q<.5)(cukurS(D.x,D.z)); if(!gir&&(dudak||h<D.y+min(0,vy0*dt)-.3||v>6&&(dag()?eG>-.05:eG>-.12)&&(vy0-vy1)/dt>YC*(eG>.045?2.1:1.5)&&(dag()||tepedenAyrilir(D.x,D.y,D.z,D.vx*cs,max(0,vy0)*(1+.08*yum(.2,.9,eG)),D.vz*cs)))){ D.gk=dag()||suda||eG>.9?1:.70; D.yer=false; D.hav=0; D.tek=0; D.itt=0; son=null; D.vy=min(dag()?18:26,max(0,vy0)*(suda||dag()?1:1+.08*yum(.2,.9,eG))); D.vx*=cs; D.vz*=cs; if(0){ const r=yolBul(D.x+D.vx*.1,D.z+D.vz*.1,D.y+.4); if(r&&D.y-r.h<6&&r.h>H(D.x,D.z)+1) D.vy=min(D.vy,r.gx*D.vx+r.gz*D.vz-3.5) } // kenardan rampaya süzülerek iner
        if(eG>.9&&IN.hiz&&!dudak){ ekle('Dudak uçuşu',90) } else if(eG>.9&&!dudak&&!dag()&&!suda&&!IN.c&&(ak=D.y-H(D.x,D.z)>6?katAkar(D.x,D.y,D.z):akar(D.x,D.z))){ const q=ak/cs, ku=ak<.6?.70:.58; D.vx*=q; D.vz*=q; D.vy=min(D.vy,ku*v); D.gk=.85; ekle('Dudak geçişi',60) } else if(eG>.9){ const l=hypot(...n0), n=[n0[0]/l,n0[1]/l], hn=f[0]*n[0]+f[1]*n[1], vn=D.vx*n[0]+D.vz*n[1]; D.vx-=n[0]*(vn+1); D.vz-=n[1]*(vn+1); const ny=Math.atan2(f[0]-2*hn*n[0],f[1]-2*hn*n[1]); let fr=D.yaw-ny; fr=Math.atan2(sin(fr),cos(fr)); D.vy=min(D.vy,.76*v); D.asi=IN.c?{t:0}:null; if(D.asi){ D.vy=min(D.vy,8); const y=max(D.y,H(D.x,D.z)+.05); D.bas-=y-D.y; D.y=y } D.gk=D.asi?1:.8; const sure=max(.35,2*D.vy/(YC*D.gk)+.12); D.boru={t:0,fr:fr+D.donP,sure,gx:n0[0]*min(1.6,2.1/l),gz:n0[1]*min(1.6,2.1/l),k:1}; D.donP=D.boru.fr; D.yaw=ny; D.egim=0; ekle('Boru havası',70) } }
      else { { const b=h-D.y-vy0*dt; if(abs(b)>.05&&(altK||abs(b)<.4)) D.bas-=b } D.y=h; const X=D.x-f[0]*1*cs,Z=D.z-f[1]*1*cs; iz(X,yuk(X,Z,D.y+.9),Z,D.yaw); yakin(D.x,D.y,D.z,.3) } }
  else { D.y+=D.vy*dt; yakin(D.x,D.y+1,D.z,.4); const aday=(!D.isl||D.isl.oto||D.isl.p>.78)&&D.vy<=2?raySec(D,ox,oy,oz):null
    if(aday){ const {r,t,ax,az,v}=aday
      if(D.isl){ if(D.isl.p>.78) islBitti(D.isl); else D.isl=null }
      D.ozel=0; D.otoG=''; D.otoB=0; D.itt=0; D.yat=0
      D.dk=null; D.dkN=D.desN=0; rayYan(r,ax,az,v,t); D.ray={r,t,dx:D.x-r.a[0]-ax*t,dz:D.z-r.a[2]-az*t,dy:D.y-kar(r.a[1],r.b[1],t)+.1,y:Math.sign(v),v:abs(v)*.96,s:0,yan:RYT.yan}; SES.ray(); D.ray.tip=RYT.tip; if(RYT.tak) takil(RYT.tak,RYT.uc); const eB=D.yaw+D.don+D.donP; D.yaw=Math.atan2(ax*Math.sign(v),az*Math.sign(v)); const tur=Math.round(abs(D.don)/PI); if(tur&&!RYT.yan) ekle(tur*180+'',tur*tur*60+40); D.don=0; { const f=eB-D.yaw-RYT.yan*PI/2; D.donP=f-PI*Math.round(f/PI) } D.tut=null; D.roll=D.shv=0; son=null; ekle(HAREKET[D.ray.tip].ad.replace(' ray',''),120,3); ufak(r.n); cal(700,.25,'sawtooth',.05,.7); return }
    if(!dag()&&!suda&&!(D.rayAra>0)) ucTakil(oy)
    const h=yuk(D.x,D.z,D.vy<=0?max(oy,D.y+.5):D.y); if(D.vy<=0&&h-D.y>.3+(abs(D.vy)+1.3*hypot(D.vx,D.vz))*dt&&!dag()&&!suda&&!D.boru) takil(.3+.4*min(1,(h-D.y-.3)/.5),1); if(D.y<=h&&(D.vy<=0||D.y<H(D.x,D.z)-.03)){ D.y=h; const g=D.vy; D.vy=0; kon(g) } }
}
const TR=tersKur({D,IN,YC:YG,VM,VB,kis,dustu,bitti:(q,hal)=>{ const tam=(q.g>0)===(q.s>q.e.L/2); if(hal==='kop'){ const v=D.vy; dustu(); D.yer=false; D.vy=v; return } if(tam&&q.en>1.6){ ekle(q.e.ad,q.e.tur>1?600:400,2); D.vez-=2 } else if(hal==='zip') D.vez=4 } }), TX=new T.Vector3(), TY1=new T.Vector3(), TZ=new T.Vector3(), TQ=new T.Quaternion(), TM=new T.Matrix4(), TK1=new T.Vector3(), TB1=new T.Vector3()
// ---- Görüntü
const LX=new T.Vector3().crossVectors(new T.Vector3(0,1,0),ISIK).normalize(), LY=new T.Vector3().crossVectors(ISIK,LX), GK={a:1e9,b:0}
const GP=new T.Vector3(); function golgeTasi(){ return; const q=230/4096*64; GP.set(D.x,D.y,D.z); const a=Math.round(GP.dot(LX)/q)*q, b=Math.round(GP.dot(LY)/q)*q; if(hypot(a-GK.a,b-GK.b)<9) return; GK.a=a; GK.b=b; const c=GP.dot(ISIK); gun.target.position.copy(LX).multiplyScalar(a).addScaledVector(LY,b).addScaledVector(ISIK,c); gun.position.copy(ISIK).multiplyScalar(170).add(gun.target.position); gun.target.updateMatrixWorld(); ciz.shadowMap.needsUpdate=true } // gölge haritası oyuncuyla, titremeden kayar
const KP=new T.Vector3(8,6,16), KB=new T.Vector3(3,2,4), h1=new T.Vector3(), h2=new T.Vector3(), V3=()=>new T.Vector3(), Z={kalca:V3(),ayaklar:[V3(),V3()],eller:[V3(),V3()]}, HP={kalca:V3(),ayaklar:[V3(),V3()],eller:[V3(),V3()],don:-1.35,egil:0,yat:0,bas:1.1,basX:0,basZ:0}, E=new T.Euler(), TU=.39, TK=[0,1].map(()=>({y:V3(),u:V3(),n:V3(),k:1,g:0,h:0})), SEKB=[2.35,2.42,2.3,2.6,1.98].map(v=>v*.76), SEKA=[.68,.7,.64,.92,.56].map(v=>v*.76), SEKR=[.135,.16,.165,.17,.17].map(v=>.335+(v-.335)*.76), SEKW=[.66,.76,.84,.7,.58].map(v=>v*.72), KTA=V3(), KQ=new T.Quaternion(), HQ=new T.Quaternion(), SY={'Melon tutuş':[-0.13,-0.57],'Indy tutuş':[0.09,0.57],'Nose tutuş':[0.42,0.16],'Tail tutuş':[-0.46,-0.11],Stalefish:[-0.11,-0.68],Mute:[0.22,0.84],Method:[-0.24,-0.97],Japan:[0.13,0.89],Superman:[0.33,0.2],Airwalk:[-0.13,0.27]}, k0=t=>t.t>.06, DB=V3(), DX=V3(), DZ=V3(), DQ=new T.Quaternion(), DM=new T.Matrix4()
const YV=[V3(),V3()], yum=(a,b,q)=>{ const k=kis((q-a)/(b-a),0,1); return k*k*(3-2*k) }
function inisBak(dt){
  let pay=0, eg=0, yan=0, sure=0
  if(D.mod==='oyun'&&!dag()&&!D.yer&&!D.ray&&!D.dus&&!D.uc&&!D.firla&&!suda&&D.hav>.075&&D.vy<1.5){
    for(let i=1;i<=11;i++){
      const t=i*.04, x=D.x+D.vx*t, z=D.z+D.vz*t
      const y=D.y+D.vy*t-.5*YC*(D.gk||1)*t*t
      const h=ileriYuzey(x,z,max(D.y+.6,y+.75))
      if(y>h+.12) continue
      const a=sin(D.yaw), b=cos(D.yaw), e=.6
      eg=kis((ileriYuzey(x+a*e,z+b*e,h+.75)-ileriYuzey(x-a*e,z-b*e,h+.75))/(2*e),-.9,.9)
      yan=kis((ileriYuzey(x+b*e,z-a*e,h+.75)-ileriYuzey(x-b*e,z+a*e,h+.75))/(2*e),-.6,.6)
      sure=t
      pay=1-yum(.08,.42,t)
      if(D.isl) pay*=yum(.65,.96,D.isl.p)
      if(D.tut) pay*=.45
      break
    }
  }
  D.inise=kar(D.inise||0,pay,1-Math.exp(-13*dt))
  D.inisEg=kar(D.inisEg||0,eg,1-Math.exp(-14*dt))
  D.inisYan=kar(D.inisYan||0,yan,1-Math.exp(-14*dt))
  return sure
}
function adamPoz(t,dt){ if(!D.yer||D.dus||D.ray) D.kos=0; const g=D.mod==='giris', hiz=hypot(D.vx,D.vz), hav=!D.yer&&!D.ray&&!g, q=D.isl, f0=HP.ayaklar[0], f1=HP.ayaklar[1], e0=HP.eller[0], e1=HP.eller[1]
  const w=kis(hiz/17,0,1), dur=1-kis(hiz/2.5,0,1), sx=D.sx, ac=q?sin(min(1,q.p)*PI):0, pop=hav?Math.exp(-D.hav*9):0, inen=hav?yum(1,-7,D.vy):0; if(!D.inisG) D.cok*=Math.exp(-2.7*dt);  const cok=D.inisG?D.cok:yum(0,.8,D.cok)
  HP.kalcaDon=null; const pompa=D.yer&&!D.dus&&!g&&!dag()?.2*yum(.15,.9,abs(D.egS||0)):0 // eğimde çöker, düzlükte uzar
  { const k=D.yer&&!D.ray&&!D.dus&&!g&&!dag()?min(1,abs((D.egG||0)-(D.egS||0))*1.5):0; D.gec=max(k,(D.gec||0)*Math.exp(-3.5*dt)); D.gecS=kar(D.gecS||0,D.gec,1-Math.exp(-14*dt)) } // yokuşa girip çıkarken dizler kırılır, gövde geride kalır
  const toparla=D.yer&&!D.ray&&!D.dus&&!g&&!dag()?Math.atan(D.egS||0)*(window.TY??.35):0
  let hh=(dag()?1.38-w*.1:1.6-w*.03)-D.com*.46-kis(-D.ez*.9,-.1,.4)-cok*(dag()?.34:.5)-pompa, hx=.02+sin(t*1.1)*.03*dur, hz=-.02, r=30
  if(dag()) hh-=.16+w*.12+(IN.g>0?.16:0); HP.don=dag()?-1.32-sx*.2:kar(-1.15,-.92,w)-sx*.24; HP.egil=.06+w*(dag()?.16:.06)+D.com*.34+cok*.42-(D.gecS||0)*.1; hh-=(D.gecS||0)*.42; HP.yat=toparla; HP.bas=kar(.95,.84,w)-sx*.38; HP.basX=.02+sin(t*2)*.02-cok*.12; HP.basZ=-sx*.08
  f0.set(0,TU,.45); f1.set(0,TU,-.49); const ne=sin(t*2)*.02
  // kollar: dururken salık, hızda hafif açık, dönüşte denge, inişte geniş
  const kolDenge=yum(.06,.72,abs(sx)), yx=cos(HP.don), yz=-sin(HP.don)
  e0.set(kar(yx*.33,.24+w*.065,kolDenge),kar(hh-.31+ne,hh-.13+w*.06+ne,kolDenge),kar(yz*.40+.055,.36+w*.09,kolDenge))
  e1.set(kar(-yx*.34,-.31-w*.07,kolDenge),kar(hh-.35-ne,hh-.075+w*.045-ne,kolDenge),kar(-yz*.41-.075,-.42-w*.115,kolDenge))
  { const a=abs(sx)*w
    e0.y+=max(0,sx)*w*.09; e1.y+=max(0,-sx)*w*.1
    e0.z+=a*.14; e1.z-=a*.11
    e0.x-=sx*w*.13; e1.x-=sx*w*.13
    if(dag()){ e0.y+=.24*w; e1.y+=.3*w; e0.z+=.2*w; e1.z-=.2*w }
  }
  // Dönüşe bakışla gir, ağırlığı dizlere al, dış kolla dengele.
  if(!g&&D.yer&&!D.dus&&!D.ray&&!D.kos&&!D.tek&&!dag()&&!suda){
    const agirlik=yum(1,13,hiz)*(1-D.com)*(1-cok)
    const yuk=(D.ag||0)*agirlik, viraj=abs(yuk)
    const omuz=D.omuz*agirlik, bakis=D.bakis*yum(0,6,hiz)
    hh-=.06*viraj; hz+=.03*viraj; hx+=.1*yuk
    HP.bas-=.39*bakis-.28*sx; HP.basZ+=.18*yuk
    HP.egil+=.07*viraj; HP.don-=.24*omuz
    HP.kalcaDon=HP.don+.26*omuz-.19*yuk
    e0.x+=.19*yuk; e1.x+=.19*yuk
    e0.y+=.11*yuk; e1.y-=.09*yuk
  }
  if(!g&&D.yer&&!D.dus&&!D.ray&&!D.kos&&!dag()){
    const al=cok<.65?yum(13,28,hiz)*(1-D.com)*(1-D.fr):0, k=D.kayma||0, b=D.denge||0
    hh-=.05*al+.12*k; HP.egil+=.1*al; HP.basX-=.16*al
    HP.don+=sx*k*.48; HP.yat-=b*.23; hx+=b*.18
    e0.z-=.25*al; e1.z-=.23*al
    e0.y+=.39*abs(b)+k*.14; e1.y+=.31*abs(b)+k*.16
    e0.x-=b*.48; e1.x-=b*.35
  }
  if(D.boru&&hav&&!D.isl&&!D.tut&&!D.sal){ const q=D.boru, k=D.boruK=yum(.05,.3,q.t/q.sure)*(1-yum(.72,1,q.t/q.sure)), y=q.fr>0?1:-1 // tepede toplanır, bir eli kaykayın kenarında, öteki açık
    hh=kar(hh,.8,k); HP.egil=kar(HP.egil,.8,k); HP.don+=y*.34*k*(1-yum(.35,.9,q.t/q.sure)); HP.bas+=y*.5*k; HP.basX-=.2*k; e0.lerp(h1.set(.34,TU+.06,.16),k); e1.lerp(h1.set(-.3,hh+.72,-.86),k); f0.lerp(h1.set(0,TU,.45),k); f1.lerp(h1.set(0,TU,-.47),k) }
  if(D.sekK){ const q=D.sekK; q.t+=dt; if(q.t>.75||!D.yer||D.dus||D.ray) D.sekK=null; else { const k=yum(0,.09,q.t)*(1-yum(.3,.75,q.t))*(.45+.55*q.s), i=yum(.24,.36,q.t)*(1-yum(.42,.7,q.t))*q.s, y=q.fr>0?1:-1
    hh+=.12*k-.3*i; HP.yat-=q.taraf*.16*k; HP.egil+=.12*k+.3*i; HP.don+=y*.34*k; HP.bas+=y*.42*k; HP.basX+=.1*k; hz-=.07*k; hz+=.1*i // gövde duvardan geri çekilir, omuz ve bakış yeni yöne önce gider
    const dis=q.taraf>0?e0:e1, ic=q.taraf>0?e1:e0; dis.y-=.3*k; dis.z-=.22*k; ic.y+=.26*k; ic.x+=(q.taraf>0?-1:1)*.2*k; e0.z-=.34*i; e1.z-=.3*i; const a=(1-yum(.2,.42,q.t))*yum(0,.07,q.t)*yum(.15,.5,q.s), nx=-(q.nx*cos(D.yaw)-q.nz*sin(D.yaw)), nz=-(q.nx*sin(D.yaw)+q.nz*cos(D.yaw)); dis.lerp(h1.set(nx*.98,hh+.12,nz*.98),a) } }
  if(D.com>.01){ e0.lerp(h1.set(.2,hh+.05,.1),D.com*.7); e1.lerp(h1.set(.25,hh+.3,-.85),D.com*.7) } // kurulurken kollar geriye
  if(cok>.01){ e0.lerp(h1.set(-.1,hh+.08,.56),cok); e1.lerp(h1.set(.0,hh+.12,-.58),cok) }
  if(D.tek){ D.kuy=0; hz=-.3; hh-=.12; HP.egil=.1; e0.y+=.34; e1.y+=.4; e0.x=.1 }
  if(hav){ r=q?26:16; hh=kar(1.0,1.3,inen)+pop*.4+ac*.36; HP.egil=kar(.46,.2,inen)-pop*.2; HP.don=-1.05-sx*.6; HP.bas=.95-sx*.5; HP.basX=.12*(1-inen) // yükselirken toplanır, inerken yere uzanır
    if(dag()){ hh-=.26*max(ac,q?.8:0); HP.egil+=.3*ac } else { f0.y+=D.puls*.5+ac*.56; f1.y-=D.puls*.34-ac*.5; f0.z+=ac*.14; f1.z-=ac*.14; f0.x=-ac*.12; f1.x=ac*.06 }
    e0.set(-.05,hh+.2+ac*.1+inen*.08,.56+ac*.06); e1.set(.02,hh+.22+ac*.1+inen*.08+pop*.08,-.58-ac*.06)
    const hazir=D.inise||0
    if(hazir>.02){
      hh-=.17*hazir
      HP.egil=(HP.egil+.21*hazir)+D.inisEg*.14*hazir
      HP.basX+=.23*hazir
      if(!q&&!D.tut){
        f0.y=kar(f0.y,TU,hazir); f1.y=kar(f1.y,TU,hazir)
        e0.x-=.21*hazir; e1.x+=.16*hazir
      }
    }
  }
  if(D.tut){ const k=min(1,D.tut.t*7), g=GR[D.tut.ad]||GR['Melon tutuş'], el=g.el; hh=kar(hh,g.h||.98,k); HP.egil=g.e||.72; HP.eller[el].lerp(h1.set(g.p[0],TU-.02,g.p[1]),k); if(g.p2) HP.eller[1-el].lerp(h1.set(g.p2[0],TU-.02,g.p2[1]),k); else if(g.s) HP.eller[1-el].set(g.s[0],hh+g.s[1],g.s[2]); else HP.eller[1-el].set(.25,hh+.95,el?.75:-.75); if(g.a&&!dag()){ f0.y+=g.a[0]*k; f0.z+=g.a[1]*k; f1.y+=g.a[2]*k; f1.z+=g.a[3]*k } }
  if(D.des&&hav){ const q=D.des, k=yum(0,.05,q.t)*(1-yum(.34,.6,q.t)), it=yum(DTUT-.02,DTUT+.09,q.t); hh=kar(hh,kar(.74,1.42,it),k); HP.egil=kar(HP.egil,kar(.62,.16,it),k); HP.bas+=.3*k*(q.fr>0?1:-1)*(1-it)
    f0.lerp(h1.set(0,TU,.47),k); f1.lerp(h1.set(0,TU,-.5),k); e0.lerp(h1.set(kar(.2,-.1,it),hh+kar(.05,.42,it),kar(.7,.86,it)),k); e1.lerp(h1.set(kar(.2,-.1,it),hh+kar(.1,.36,it),kar(-.74,-.88,it)),k) }
  if((D.dkS||0)>.02&&hav){ const k=D.dkS; hh=kar(hh,1.18,k); HP.egil=kar(HP.egil,.34,k); f0.lerp(h1.set(0,TU,.47),k); f1.lerp(h1.set(0,TU,-.5),k); e0.lerp(h1.set(.1,hh+.1,.78),k); e1.lerp(h1.set(.05,hh+.22,-.82),k) }
  if(D.ozel&&hav&&!D.uc){
    const i=D.ozel, a=yum(0,.14,D.ozT)*(1-yum(-3,-10,D.vy)), dir=i%2?1:-1
    HP.don+=a*dir*(i<3?.5:1.3); HP.egil+=a*(i===1?.62:.25)
    hh-=a*(i===2?.29:.12)
    e0.lerp(h1.set(-.3,i===1?.48:i===3?2.3:1.15,i===2?-.63:.88),a)
    e1.lerp(h1.set(.36,i===4?2.2:i===2?.5:1.7,i===1?.86:-.78),a)
    HP.yat+=a*dir*.36
  }
  if(D.ray){ hh=1.12+sin(t*13)*.02; HP.egil=.3; e0.set(-.1,hh+.6+sin(t*5)*.14,.92); e1.set(-.1,hh+.6-sin(t*5)*.14,-.92) }
  const itiyor=D.itt>0&&D.yer&&!D.dus&&!g&&!D.ray
  // Art arda iterken kaykaycı yana dönmez: yüzü yolda, dik, arka ayak ön ayağın yanında bekler.
  { const v=!IN.hiz&&D.yer&&!D.dus&&!D.ray&&!D.tek&&!g&&!dag()&&!suda&&!window.POZ&&D.com<.05&&cok<.2&&abs(sx)<.55&&(IN.g>0?!D.itGoster&&hiz<VM-1.5&&(D.itt>0||D.itb>0&&D.itb<.6):IN.g===0&&hiz<9&&abs(D.egG)<.2&&!D.sek); D.itGov=kar(D.itGov||0,v?1:0,1-Math.exp(-(v?9:6)*dt)) }
  const gv=D.itGov
  if(gv>.01&&!itiyor){ f1.z=kar(f1.z,-.14,gv); f0.z=kar(f0.z,.4,gv); hh+=.05*gv; HP.don=kar(HP.don,-.38,gv); HP.bas=kar(HP.bas,.3,gv); HP.egil+=.06*gv; const n=sin(t*2.3)*.04*gv; e0.lerp(h1.set(.4,hh+.02,.1+n),gv); e1.lerp(h1.set(-.4,hh+.02,.06-n),gv) }
  let adimDon=0, topuk=0, ayA=-1.08, ayB=-1.42
  if(itiyor){
    const p=1-D.itt/ITS, uzan=yum(0,BAS,p), bas=kis((p-BAS)/(SON-BAS),0,1)
    const cek=yum(SON,1,p), don=yum(.74,1,p), agir=yum(0,.29,p)*(1-yum(.62,1,p))
    // Ön ayak sabit. Arka ayak önce tahtanın dışına çıkar, dönüşte topuk yükselir.
    const uzun=yum(3,16,hiz), dis=yum(0,.18,p)*(1-don), savur=sin(PI*cek)
    const temas=yum(.17,BAS,p)*(1-yum(SON,.82,p))
    f1.set(-.59*dis,kar(TU,.038,temas)+.30*savur+.15*sin(PI*uzan),
      kar(kar(kar(-.49,-.14,gv),.53,uzan)-ADIM*bas,kar(-.49,-.14,gv),don)-(.06+.13*uzun)*savur)
    if(temas>.3){
      A.kok.updateWorldMatrix(true,false)
      const ayakYeri=A.kok.localToWorld(h1.copy(f1))
      const taban=ileriYuzey(ayakYeri.x,ayakYeri.z,D.y+1.3)+.038
      if(abs(taban-ayakYeri.y)<1) f1.y=kar(f1.y,A.kok.worldToLocal(h1.set(ayakYeri.x,taban,ayakYeri.z)).y,temas)
    }
    f0.z=kar(f0.z,.4,max(gv,dis)); adimDon=max(dis,gv); topuk=(.28+.32*uzun)*savur
    hh-=agir*(.14+.08*bas); hx=kar(hx,.03,agir); hz=kar(hz,.19-.23*bas,agir)
    HP.don=kar(kar(HP.don,-.38,gv),-.2,agir); HP.egil+=agir*(.22+.13*bas+.14*uzun)
    HP.bas=kar(kar(HP.bas,.3,gv),.16,agir); HP.basX-=.15*agir
    const kol=2*yum(.26,.74,p)-1
    e0.lerp(h1.set(.29,hh+.045+.08*abs(kol),.04-kol*.34),agir)
    e1.lerp(h1.set(-.32,hh-.035+.07*abs(kol),.02+kol*.40),agir)
  }
  if(D.inisG&&D.yer&&!D.dus&&!g){
    hz-=.14*cok; HP.basX+=.17*cok
    HP.egil+=.10*cok
    hh=max(.78,hh)
    e0.x-=.16*cok; e1.x+=.16*cok
  }
  if(g){ hh=1.4+sin(t*2.2)*.012; HP.don=-1.2; HP.egil=0; HP.bas=.15; f0.z=.42; f1.z=-.42; e0.set(-.12,.97+hh*.02,.42); e1.set(-.38,2.72+sin(t*7)*.05,-.62+sin(t*7)*.14); HP.basZ=sin(t*1.3)*.06 }
  // ana kare tabloları (animasyon.js) hazır pozun üstüne biner
  if(!g&&!D.dus&&!dag()&&!D.uc&&!D.firla){ const o={hh,hx,hz,a0:-1.08,a1:-1.42}, sakin=(1-abs(sx))*(1-cok)*(1-D.fr)*(1-gv)
    if(D.yer&&!D.ray&&!D.kos){ if(!itiyor&&!D.tek){ const hz2=yum(11,24,hiz); { const c=yum(-.12,.12,sin(t*.42)); karistir('surus',t*.38,sakin*(1-hz2)*(1-D.com),o,HP); const tur=sin(t*.17)+sin(t*.11+2), ag=sakin*(1-hz2)*(1-D.com)*yum(1,3,hiz)*(1-yum(9,13,hiz)); karistir('surus2',t*.3,ag*c,o,HP); karistir('surus3',t*.26,ag*(1-c)*yum(.7,.95,tur),o,HP); karistir('surus4',t*.42,ag*(1-c)*yum(.7,.95,-tur),o,HP)
        // düz giderken arada omzunun üstünden bakar, gözlüğünü düzeltir, omzunu silkeler
        if(D.sus){ if(sakin<.5||hiz<3) D.sus=null; } if(D.sus){ D.sus.t+=dt/1.7; if(D.sus.t>=1) D.sus=null; else karistir(D.sus.ad,D.sus.t,sakin*yum(0,.15,D.sus.t)*(1-yum(.85,1,D.sus.t)),o,HP,HP.don) } } if(D.bo) karistir('turbo',t*1.4,yum(12,20,hiz)*(1-abs(sx)*.6)*(1-cok),o,HP); { const v=yum(.35,.95,abs(sx))*yum(4,10,hiz)*(1-D.com)*(1-cok), k=yum(.12,.5,D.kayma||0); karistir(sx>0?'saga':'sola',t*.6,.34*v*(1-k),o,HP); karistir('kayis',t*1.1,.8*k*(1-cok),o,HP) } karistir('hizli',t*.9,.45*sakin*hz2*(1-D.com),o,HP) } if(itiyor){ const p=1-D.itt/ITS; karistir(hiz>8.5?'itis2':'itis',p,.85*yum(0,.15,p)*(1-yum(.85,1,p)),o,HP) } if(D.com>.01) karistir('kurulma',1,yum(0,1,D.com),o,HP); D.cokM=cok<.03?0:max(D.cokM||0,cok); if(cok>.03) karistir(D.inT||'inis',1-cok/D.cokM,yum(.03,.14,cok)*(.6+.4*D.cokM),o,HP); if(D.tek) karistir('manual',t*.7,.9*yum(0,.2,D.tek),o,HP); if(D.kut&&!itiyor&&cok<.4&&D.com<.1) karistir(D.kut.ad,D.kut.t/1.5,yum(0,.15,D.kut.t)*(1-yum(1.3,1.5,D.kut.t)),o,HP,GOV[D.kut.ad]?HP.don:undefined) }
    else if(D.ray) karistir(D.ray.tip,t*.9,1,o,HP)
    else if(hav&&(D.des||(D.dkS||0)>.3||D.boru&&!q&&!D.tut&&!D.sal)) ; else if(hav&&D.ozel) karistir('ucus',yum(6,-6,D.vy),.6,o,HP)
    else if(hav){ const yak=1-(D.inise||0)*.8; if(q){ const p=min(1,q.p); karistir(islSec(q).t,p,yum(0,.1,p),o,HP) } else if(D.tut) karistir(GT[D.tut.ad],min(1,D.tut.t*3.2),1,o,HP); else { const yer=D.y-D.yh, k=.5-D.vy/(2*max(8.5,D.v0||0)); karistir('ollie',k,.8*yak,o,HP); karistir(D.yh<-1.5?'ucus':'yuksek',k,yak*yum(2.4,4.2,yer),o,HP); karistir('dusus',t*1.5,yak*yum(5,10,yer)*yum(-5,-9,D.vy),o,HP); karistir(D.don>0?'donusSol':'donusSag',min(1,abs(D.don)/PI),yak*yum(.5,1.1,abs(D.don)),o,HP) } }
    if(window.POZ) karistir(POZ.ad,POZ.p,1,o,HP,HAREKET[POZ.ad].g?HP.don:undefined)
    hh=o.hh; hx=o.hx; hz=o.hz; ayA=o.a0; ayB=o.a1 }
  { const q=D.sal, k=D.salK=kar(D.salK||0,q?yum(.15,1.2,q.a-q.n*2*PI)*(1-yum(4.6,6.1,q.a-q.n*2*PI)):0,1-Math.exp(-20*dt)); if(k>.01&&!D.dus){ hh=kar(hh,.68,k); hz=kar(hz,-.02,k); HP.egil=kar(HP.egil,.92,k); HP.basX=kar(HP.basX,D.sal?.y<0?.38:-.3,k); e0.lerp(h1.set(-.42,hh+.02,.3),k); e1.lerp(h1.set(-.42,hh+.02,-.36),k); f0.lerp(h1.set(0,TU,.42),k); f1.lerp(h1.set(0,TU,-.46),k) } }
  Z.ayakP=0; if(D.frK>.003&&!g){ // kuyruğa basar: ağırlık arka ayakta, ön bacak uzanır, kollar öne açılıp dengeler
    const k=D.frK, p=D.frP, a=SEKA[KAR.tahta], r=SEKR[KAR.tahta], yr=(z,o)=>{ const Y=TU-r, S=z+a; return o.set(0,r+Y*cos(p)+S*sin(p),-a+S*cos(p)-Y*sin(p)) }, v=yum(3,14,hiz)
    f0.lerp(yr(.34,h1),k); f1.lerp(yr(-.9,h1),k); Z.ayakP=-p*k
    hh=kar(hh,1.12-.1*v,k); hz=kar(hz,-.5-.08*v,k); hx=kar(hx,.04,k); HP.don=kar(HP.don,-.92,k); HP.egil=kar(HP.egil,.3+.1*v,k); HP.bas=kar(HP.bas,.86,k); HP.basX=kar(HP.basX,.06,k)
    e0.lerp(h1.set(-.1,hh+.06,.34),k); e1.lerp(h1.set(-.12,hh+.2,-1.02),k) }
  if(D.tut&&!dag()&&!D.dus&&!D.uc){ const k=yum(0,.16,D.tut.t)*(1-.85*(D.inise||0)), g=GR[D.tut.ad]; D.tutK=k; if(g&&!SERB.includes(D.tut.ad)){ hh=kar(hh,.72,k); hz=kar(hz,g.p[1]*.16,k); if(!g.p2&&!g.s){ const u=1-g.el, sl=sin(D.tut.t*5.2)*.07; HP.eller[u].lerp(h1.set(.34,hh+1.22+sl,u?-.98:.98),yum(.05,.3,D.tut.t)*k) } const eg=abs(g.p[1])>.85?Math.sign(g.p[1])*.15:0; f0.lerp(h1.set(0,TU+.04+eg,.44),k); f1.lerp(h1.set(0,TU+.04-eg,-.48),k); HP.egil=kar(HP.egil,.86,k); HP.basX-=.35*k } else if(g&&(D.tut.ad==='Judo'||D.tut.ad==='Madonna')){ hh=kar(hh,.84,k); f1.lerp(h1.set(0,TU+.02,-.48),k); HP.egil=kar(HP.egil,.8,k); HP.basX-=.3*k } } else D.tutK=0
  if(D.sus&&(!D.yer||D.ray||itiyor||D.dus)) D.sus=null
  if(D.tkl){ const q=D.tkl; q.t+=dt; if(q.t>.8||D.dus) D.tkl=null; else { const k=q.s*yum(0,.07,q.t)*(1-yum(.16,.8,q.t)), sl=sin(q.t*15)*k; hh-=.24*k; hz+=.2*k; HP.egil+=.5*k; HP.yat+=.26*sl*q.yon; HP.basX+=.24*k; e0.lerp(h1.set(.72,hh+.42+.3*sl,.62),k*.85); e1.lerp(h1.set(-.72,hh+.56-.36*sl,-.5),k*.85) } }
  if(D.ray&&RP[D.ray.tip]){ const [p,y]=RP[D.ray.tip], c=cos(y), s=sin(y); for(const f of [f0,f1]){ const X=f.x,Z1=f.z; f.x=X*c+Z1*s; f.z=-X*s+Z1*c; f.y+=abs(sin(p))*.45-sin(p)*Z1 } } // ayaklar yatık tahtayla birlikte
  if(D.dus){ hh=.55; const o={hh,hx,hz,a0:-1.08,a1:-1.42}; karistir('dus'+(D.dusN||1),1-D.dus/1.15,1,o,HP); hh=o.hh; hx=o.hx; hz=o.hz }
  { const a=itiyor?-1.2+.85*adimDon:kar(ayA,-.35,gv), b=itiyor?-1.35+1.27*adimDon:kar(ayB,-.4,gv), k=1-Math.exp(-(itiyor?24:16)*dt); D.ayA=kar(D.ayA??a,a,k); D.ayB=kar(D.ayB??b,b,k) } Z.ayakD=[D.ayA,D.ayB]; if(D.durS){ const a=kar(-1.35,Z.ayakH,D.durS); Z.ayakD=[a+.25*D.durS,a-.3*D.durS] } if(D.uc){ const s=sx*.16, ti=sin(t*15)*.02; hh=1.38; hx=hz=0; HP.don=HP.yat=HP.bas=HP.egil=0; HP.basX=-.95; HP.basZ=-sx*.25; Z.ayakD=[.15,-.15]; f0.set(.44,.32+ti,-.12); f1.set(-.44,.32-ti,-.12); e0.set(.95,1.62+s+ti,-.04); e1.set(-.95,1.62-s-ti,-.04) } else if(D.firla){ hh=1.45; HP.egil=0; e0.set(-.3,2.6,.45); e1.set(-.1,2.65,-.5) }
  { // boşta: tahtadan iner, kaykayı koltuk altına alır
    const bos=g||D.mod==='oyun'&&D.yer&&hiz<.6&&!IN.g&&!IN.x&&!IN.bas&&!IN.c&&!D.ray&&!D.dus&&!D.itt&&!D.kos&&!D.sek&&!D.uc&&!D.firla&&!suda&&!dag()&&D.egG*D.egG+D.gR*D.gR<.02&&!window.POZ; D.durT=bos?(D.durT||0)+dt:0; const k=D.durS=kar(D.durS||0,D.durT>(g?-1:2)?1:0,1-Math.exp(-(bos?6:15)*dt)); if(k<.8) A.cep(false); if(k<.01) D.durS=0
    { const u=g?0:yum(.35,.7,D.durT||0)*(1-yum(1.85,2.15,D.durT||0)); D.kuy=kar(D.kuy||0,u,1-Math.exp(-(bos?9:18)*dt)); const q=D.kuy; if(q>.01){ // kaykaycı duruşu: arka ayak kuyrukta, burun havada, öndeki elle burundan tutar
      hh-=.2*q; HP.egil+=.3*q; HP.don=kar(HP.don,-.5,q); HP.bas=kar(HP.bas,.35,q); { const yan=(x,y,z)=>h1.set(x*cos(1.05)+z*sin(1.05),y,-x*sin(1.05)+z*cos(1.05)); /* kaykay yana bakar ki arkadan görünsün */ f1.lerp(yan(0,.3,-.62),q); f0.lerp(yan(.34,0,.12),q); e0.lerp(yan(.06,1.12,.66),q); e1.lerp(yan(-.34,1.35,-.5),q); HP.don+=.7*q } } }
    if(D.durS){ const rit=muzik.calar?sin(t*PI*3.2):0, dn=g?-1.2:-2.45, cx=cos(dn), cz=-sin(dn), bx=sin(dn), bz=cos(dn), s=sin(t*.9)*.03, y=1.52+sin(t*2)*.012-abs(rit)*.025; hh=kar(hh,y,k); hx=kar(hx,cx*s,k); hz=kar(hz,cz*s,k); HP.don=kar(HP.don,dn,k); HP.egil*=1-k; HP.bas=kar(HP.bas,g?.12:sin(t*.45)*.35,k); HP.basX=kar(HP.basX,-.04+rit*.05,k); HP.basZ=kar(HP.basZ,.27+sin(t*.8)*.05,k)
      const jeu=g?0:yum(1.5,2.25,D.durT%5)*(1-yum(2.25,3,D.durT%5))
      const tap=max(0,rit)*.05; f0.lerp(h1.set(-cx*.1+bx*.04,0,-cz*.1+bz*.04),k); f1.lerp(h1.set(cx*.2-bx*.3,.2+tap,cz*.2-bz*.3),k); DZ.set(-cx*(.40+.10*jeu)-bx*.05,1,-cz*(.40+.10*jeu)-bz*.05).normalize(); DB.set(cx*(1.20+.12*jeu)+bx*.16,.10,cz*(1.20+.12*jeu)+bz*.16).addScaledVector(DZ,SEKB[KAR.tahta]/2+.02); TK[0].y.copy(DB).addScaledVector(DZ,SEKB[KAR.tahta]/2-.02).add(h2.set(-bx*.10,0,-bz*.10)); TK[0].u.set(bx,-.12,bz); TK[0].n.copy(DZ).negate(); TK[0].k=1.35; TK[0].h=k>.6?1:0; e0.lerp(TK[0].y,k)
      const goz=!g&&D.durT<3&&(t%9)<1.5?yum(0,.35,t%9)*(1-yum(1.1,1.5,t%9)):0; if(!g) e1.lerp(h1.set(-cx*.27+bx*.05,y-.07,-cz*.27+bz*.05),k); if(goz) e1.lerp(h1.set(-cx*.36+bx*.52,y+1.2,-cz*.36+bz*.52),goz*k); A.cep(k>.8&&goz<.02&&!g) // arada gözlüğünü düzeltir
      if(!g){ const s=4.6, n=Math.floor((D.durT-3)/s), u=(D.durT-3)%s/2.3; if(n>=0&&u<1){ const o={hh,hx,hz,a0:0,a1:0}, w=k*yum(0,.12,u)*(1-yum(.88,1,u)); karistir(BOS[n%BOS.length],u,w,o,HP,dn); hh=o.hh; if(w>.05) A.cep(false) } }
      DX.set(-bx,0,-bz).addScaledVector(DZ,bx*DZ.x+bz*DZ.z).normalize(); DQ.setFromRotationMatrix(DM.makeBasis(h1.crossVectors(DX,DZ),DX,DZ)); Z.ayakH=dn } }
  D.kosK=0; if(D.kos>0&&D.yer&&!D.dus&&!g){ // koşu: yüzü yola dönük, kaykay iki elinde göğsünün önünde; sonra tahtayı yere atar, sıçrayıp biner
    const p=1-D.kos/KS, gir=yum(0,.12,p), j=yum(0,1,(p-.64)/.28), birak=yum(.3,.47,p), ar=gir*(1-yum(.1,.75,j)); D.kosF+=dt*(11.5+hiz*.45); const a=D.kosF, se=sin(j*PI); D.kosK=gir*(1-yum(.46,.54,p)); D.kosZ=1.75*yum(.42,.54,p)*(1-yum(.66,.9,p)); const eg=yum(.28,.45,p)*(1-yum(.5,.62,p))
    for(const i of [0,1]){ const b=a+i*PI, s=i?-1:1; HP.ayaklar[i].lerp(h1.set(s*.13,.02+max(0,cos(b))*.42,sin(b)*.6-.05),ar); HP.ayaklar[i].y+=se*.42 }
    hh=kar(hh,1.3+cos(a*2)*.055,ar)+se*.72-eg*.3; hx=kar(hx,0,ar); hz=kar(hz,-.02,ar)+se*.06; HP.don=kar(HP.don,sin(a)*.12,ar); HP.egil=kar(HP.egil,.34,ar)+se*.12+eg*.42; HP.yat=kar(HP.yat,cos(a)*.05,ar); HP.bas=kar(HP.bas,0,ar); HP.basX=kar(HP.basX,-.14,ar); HP.basZ=kar(HP.basZ,0,ar); Z.ayakD=[kar(-1.35,.1,ar),kar(-1.35,-.1,ar)]
    const zi=cos(a*2+.6)*.05; e0.lerp(h1.set(.5,kar(hh+.34+zi,.72,birak),.5+birak*.42),D.kosK); e1.lerp(h1.set(-.5,kar(hh+.22+zi,.66,birak),.5+birak*.42),D.kosK); const uc=se*(1-D.kosK); e0.y+=uc*.45; e1.y+=uc*.5 }
  { // gövdenin ağırlığı: hızlanınca geride kalır, frende öne düşer; çukurda bastırılır, tepede hafifler; baş gidilecek yöne önce döner
    const u=max(dt,.004), son=D.gv||(D.gv={h:hiz,y:D.y,vy:0,yaw:D.yaw,a:0,g:0,d:0}), sar=Math.atan2(sin(D.yaw-son.yaw),cos(D.yaw-son.yaw)), vy=(D.y-son.y)/u, uzak=abs(D.y-son.y)>4||abs(sar)>.9, y1=1-Math.exp(-7*dt); if(uzak){ son.a=son.g=son.d=0; son.vy=0 } else { son.a=kar(son.a,kis((hiz-son.h)/u,-30,30),y1); son.g=kar(son.g,D.yer?kis((vy-son.vy)/u,-60,90):0,y1); son.d=kar(son.d,kis(sar/u,-3,3),1-Math.exp(-9*dt)); son.vy=vy } son.h=hiz; son.y=D.y; son.yaw=D.yaw
    if(!g&&!D.dus&&!D.uc&&!D.firla){ const s=1-(D.durS||0), k=D.yer||D.ray?1:.4; hz-=kis(son.a*.007,-.1,.1)*s*k; HP.egil-=kis(son.a*.009,-.14,.12)*s*k; hh-=kis(son.g*.0032,-.07,.17)*s; HP.egil+=kis(son.g*.0022,-.05,.13)*s; HP.bas+=kis(son.d*.2,-.42,.42)*s; if(hav&&D.vy<-7) HP.basX+=.22*yum(-7,-16,D.vy); const yv=s*(1-yum(5,12,hiz)); HP.yat+=(sin(t*1.3)+sin(t*2.1+1))*.014*yv; e0.y+=sin(t*1.7)*.035*yv; e1.y+=sin(t*1.45+2)*.035*yv; HP.egil+=sin(t*2.1)*.012*s } }
  if(!g&&!D.tut&&!D.ozel&&!D.uc&&!D.firla&&!D.dus&&!D.kos&&!D.des&&!D.dk&&!D.boru&&!dag()&&!window.POZ){ const y=D.gv, k=(1-(D.durS||0))*(itiyor?.35:1)*(1-(D.frK||0)*.5), rz=D.ray?1:0, yer=D.yer&&!D.ray?1:0
    D.sark=(D.sark||0)+dt*(1.7+hiz*.085+rz*3); const a=D.sark, b=sin(a*.37+1)*.5+.5, h=hav?.35:1
    // düz giderken omuzdan sarkar, dirsek hafif açık
    const sal=yer*(1-cok)*(1-yum(.12,.6,abs(sx)))*(1-D.com)*(1-gv)*k; e0.y=kar(e0.y,hh-.40,.62*sal); e1.y=kar(e1.y,hh-.44,.62*sal)
    e0.z+=(sin(a)*.20+sin(a*.53+2)*.09)*k*h; e1.z+=(sin(a+2.5)*.23+sin(a*.47)*.09)*k*h; HP.bas+=sin(a*.41+.6)*.10*sal; HP.egil+=sin(a*.5)*.035*sal; HP.yat+=sin(a*.5+1)*.022*sal; HP.kalcaDon=(HP.kalcaDon??HP.don)+sin(a*.5+.4)*.07*sal
    e0.y+=(abs(sin(a*.5))*.13-.05+rz*sin(a*1.3)*.13)*k*h; e1.y+=(abs(sin(a*.5+1.2))*.14-.05-rz*sin(a*1.3+.5)*.13)*k*h
    e0.x+=(sin(a*.61+b)*.10)*k*h; e1.x+=(sin(a*.57+2+b)*.10)*k*h
    const ivme=kis(y.a*.010,-.20,.20)*k, dn=kis(y.d*.13,-.26,.26)*k*yer, dus2=kis(y.g*.006,-.10,.26)*k // hızlanınca geride kalır, dönüşte dış kol açılır, basınçta aşağı iner
    e0.z-=ivme; e1.z-=ivme*1.15; e0.y+=max(0,dn)*.9-max(0,-dn)*.25-dus2; e1.y+=max(0,-dn)*.9-max(0,dn)*.25-dus2*1.1; e0.z+=abs(dn)*.35; e1.z-=abs(dn)*.35 }
  if(!g&&!D.tut&&!D.ozel&&!D.uc&&!D.firla&&!D.dus&&!D.kos&&!D.durS&&!D.kut&&!D.sus&&!window.POZ) for(const v of HP.eller){ const u=v.y-hh-.42; if(u>0) v.y=hh+.42+.12*(1-Math.exp(-u/.12)) }
  { const e=D.uc?0:.15*(1-(D.durS||0)); hh+=e; if(!D.tut){ e0.y+=e; e1.y+=e } } Z.ayakE=topuk+1.05*(D.durS||0); HP.kalca.set(hx,hh,hz); const k=1-Math.exp(-(D.dus||D.itt>0||D.kos?28:D.inisG?24:r===30?14:r)*dt), kb=1-Math.exp(-11*dt); { const y=Z.kalca.y; Z.kalca.lerp(HP.kalca,k); if(!D.tut&&!D.durS&&!D.kos) for(const z of Z.eller) z.y+=(Z.kalca.y-y)*.65 } // eller gövdeyle iner kalkar, yalnız biraz geride kalır
  for(const i of [0,1]){ Z.ayaklar[i].lerp(HP.ayaklar[i],1-Math.exp(-(D.kos?60:itiyor&&i===1?95:D.inisG?48:D.itt>0||q||pop>.1?34:18)*dt)); const v=YV[i], z=Z.eller[i], n=dt>.025?2:1, h=dt/n; for(let a=0;a<n;a++){ v.addScaledVector(h2.subVectors(HP.eller[i],z),(g?90:D.kosK?420:D.tut?170:118)*h).multiplyScalar(Math.exp(-(g?16:D.kosK?30:D.tut?15:10.5)*h)); z.addScaledVector(v,h) } } // eller yaylı: arkadan gelir, biraz taşar
  for(const s of ['don','egil','yat','bas','basX','basZ']){
    const hiz=s==='bas'||s==='basX'?1-Math.exp(-20*dt):s==='don'?1-Math.exp(-15*dt):kb
    Z[s]=kar(Z[s]??HP[s],HP[s],D.itt>0||D.kos?k*.72:hiz)
  }
  const kalcaDon=itiyor||D.durS||D.kos?HP.don:HP.kalcaDon??HP.don
  Z.kalcaDon=kar(Z.kalcaDon??kalcaDon,kalcaDon,1-Math.exp(-10*dt))
  Z.kolSerbest=!!(D.kosK||D.tut||D.durS||D.uc||D.firla||D.ozel||D.dus)
  Z.kolDenge=max(kolDenge,itiyor?.9:0)
  // kaykayı tutan el: havada tahtanın kenarını, koşarken alttan iki elle, dururken burnunu kavrar
  if(D.tut&&k0(D.tut)){ const g=GR[D.tut.ad]||GR['Melon tutuş'], el=g.el, q=A.tahta.quaternion, B=A.tahta.position; for(const [i,p] of [[el,g.p],g.p2?[1-el,g.p2]:[0,null]]) if(p){ const uz=abs(p[1])>.85, w=SEKW[KAR.tahta]/2-.04, L=SEKB[KAR.tahta]/2-.1; TK[i].y.set(uz?0:Math.sign(p[0]||1)*w,.335-.05+(uz?.2:0),uz?Math.sign(p[1])*L:p[1]).applyQuaternion(q).add(B); TK[i].u.set(uz?0:-Math.sign(p[0]||1),0,uz?-Math.sign(p[1]):0).applyQuaternion(q); TK[i].n.set(0,1,0).applyQuaternion(q); TK[i].k=.9; TK[i].h=1 } }
  if(D.kosK){ const w=SEKW[KAR.tahta]/2; DZ.subVectors(Z.eller[0],Z.eller[1]).normalize(); DX.set(0,.3,-.95); DX.addScaledVector(DZ,-DX.dot(DZ)).normalize(); KQ.setFromRotationMatrix(DM.makeBasis(h1.crossVectors(DX,DZ),DX,DZ)); const en=h1.set(1,0,0).applyQuaternion(KQ).y<0?1:-1 // tahtanın aşağı bakan kenarı
    KTA.copy(Z.eller[0]).add(Z.eller[1]).multiplyScalar(.5).sub(h2.set(en*w,.335,0).applyQuaternion(KQ))
    if(D.kosK>.2) for(const i of [0,1]){ const q=TK[i]; q.y.set(en*(w+.01),.335-.02,i?-.46:.46).applyQuaternion(KQ).add(KTA); q.u.set(0,-1,0).applyQuaternion(KQ); q.n.set(-en,0,0).applyQuaternion(KQ); q.k=1.45; q.h=1 } }
  for(const i of [0,1]){ const q=TK[i]; q.g=kar(q.g,q.h,1-Math.exp(-(q.h?14:22)*dt)); q.h=0 } Z.tutus=TK
  A.poz(Z)
  const vent=w*(.65+.35*sin(t*14)), choc=cok+.45*abs(D.ez)
  A.giysi(vent,choc,D.yat)
  kanat(Z,D.ucS||0,t); { // göz kırpma: düzensiz aralıklarla, arada çift
    D.kr=(D.kr??2)-dt; if(D.kr<-.16){ D.krN=(D.krN||0)+1; D.kr=D.krN%4===0?.09:1.6+(D.krN*53%37)/10 } const p=D.kr<0?abs(D.kr/.08+1):1; A.yuzS(D.yzN=D.dus?2:hav&&!D.uc&&D.y-D.yh>4.5?1:0,D.dus?1:min(1,p)) } }
const ag=agKur({A,Z,D,dag,KAR,sahne,yer:(x,z,y)=>{ const a=altK, h=yuk(x,z,y); altK=a; return h }}) // sitede aynı anda oynayanlar
function goster(t,dt,al=1){ A.dt=dt
  const G=[D.x,D.y,D.z]; let dy=D.yaw+D.don+D.donP; if(D.mod==='oyun'){ if(hypot(D.x-D.px,D.z-D.pz)<1){ D.x=kar(D.px,D.x,al); D.y=kar(D.py,D.y,al); D.z=kar(D.pz,D.z,al) } if(abs(dy-D.pyw)<1) dy=kar(D.pyw,dy,al) } if(dag()) D.bas*=Math.exp(-16*dt); D.hs=kar(D.hs,hypot(D.vx,D.vz),1-Math.exp(-4*dt)); if(D.gH&&D.yer&&!D.ray&&!dag()){ D.egS=D.gX; D.roS=D.gZ } D.gH=!D.yer&&!D.ray; { const q=D.boru, X=q?q.gx*sin(dy)+q.gz*cos(dy):0; D.egS=kar(D.egS||0,q?X:D.yer?D.egG:D.ray?.yan?0:D.egim*.8,1-Math.exp(-(q?30:D.yer?7:18)*dt)) }  // yerde eğime yumuşak girer
  D.vez+=(-D.ez*120-D.vez*12)*dt; D.ez+=D.vez*dt; const g=D.mod==='giris', hiz=hypot(D.vx,D.vz), dq=D.dus?1-D.dus/1.15:0; yuz(D.x,D.z,D.y+.3); D.yh=S.h; D.platform=!!altK; D.roS=kar(D.roS,D.boru?Math.atan(-(-D.boru.gx*cos(dy)+D.boru.gz*sin(dy))/hypot(1,D.boru.gx*sin(dy)+D.boru.gz*cos(dy))):D.ray?.yan?-Math.atan(D.egim*.8*D.ray.yan):D.yer?Math.atan(-D.gR):0,1-Math.exp(-(D.boru?30:D.yer||D.ray?.yan?16:4)*dt)); GO.p0.value.set(D.x,D.yh+(D.z>4&&D.yh<.4?.42:0),D.z); GO.n0.value.set(-S.gx,1,-S.gz).normalize(); if((golgeS-=dt)<0){ golgeS=.5; golgeKur() } golgeTasi()
  const inisSure=inisBak(dt), inis=D.yer?0:D.inise
  A.kok.position.set(D.x,D.y+D.bas+(D.dus?sin(min(1,dq*1.6)*PI)*.5:0),D.z); { const n=D.boru?0:inis; D.gX=kar(D.egS,D.inisEg,n); D.gZ=D.roS+Math.atan(D.inisYan)*n } A.kok.rotation.set(-Math.atan(D.gX),dy+(D.ray?.yan||0)*PI/2-(D.kayma||0)*D.sx*.52,(dag()?D.yat:0)+D.gZ); { const k=D.dkS=kar(D.dkS||0,D.dk?1:0,1-Math.exp(-(D.dk?18:9)*dt)); if(D.dk){ D.dkX=D.dk.nx; D.dkZ=D.dk.nz } if(k>.01){ const nl=D.dkX*cos(dy)-D.dkZ*sin(dy); A.kok.rotation.z-=Math.sign(nl)*min(1,abs(nl)*1.2)*1.12*k; A.kok.position.x-=D.dkX*(CP-.1)*k; A.kok.position.z-=D.dkZ*(CP-.1)*k; A.kok.position.y+=.55*k } }
  if(!dag()&&!D.uc){ const yk=D.yer&&!D.ray&&!D.dus&&!g?1-(D.durS||0):0, y=Z.yat||0, e=Z.egil||0, d=Z.don||0, ux=sin(d)*cos(y)*sin(e)-cos(d)*sin(y), fi=Math.atan2(Z.kalca.x*.9+.5*ux,1.15)
    D.dengeY=kar(D.dengeY||0,D.kos?0:kis(fi*.6,-.2,.2)*yk,1-Math.exp(-12*dt)); D.lean=kar(D.lean||0,(D.yat+D.dengeY)*yk,1-Math.exp(-(yk?40:11)*dt)); D.tilt=kar(D.tilt||0,yk*D.sx*.17*yum(.5,5,hiz),1-Math.exp(-30*dt))
    h2.set(0,TU,0).applyEuler(A.kok.rotation); A.kok.rotation.z+=D.lean; h1.set(0,TU,0).applyEuler(A.kok.rotation); A.kok.position.add(h2).sub(h1) } else D.lean=D.tilt=0
  A.ustu.rotation.z=D.tilt; Z.ayakY=D.tilt-D.lean
  if(!dag()&&!D.uc){ // havada gövde ve kaykay ağırlık merkezinin çevresinde tek parça döner: tutuşun kendi yatışı, dönüşe yaslanma, takla
    const hv=!D.yer&&!D.ray&&!D.dus&&!g, yk=yum(.7,3.2,D.y-D.yh), n=1-yum(0,.75,D.inise||0), S=hv&&D.tut&&(SY[D.tut.ad]||[.1,.28]), k=S?yum(.04,.34,D.tut.t)*(.45+.55*yk)*n:0, m=(D.sal?0:1)*(hv?1:0)*n*yk
    const px=(S?S[0]*k:0)-kis(D.vy*.012,-.16,.16)*m, pz=(S?S[1]*k:0)+D.sx*.34*m, w=D.des?42:hv?8.5:13, u=1+w*w*dt*dt+2*w*dt, dk=D.des&&hv?1.2*D.des.s*(D.des.ust?.45:1)*yum(0,.05,D.des.t)*(1-yum(.17,.42,D.des.t)):0, dnx=dk?D.des.nx*cos(dy)-D.des.nz*sin(dy):0, dnz=dk?D.des.nx*sin(dy)+D.des.nz*cos(dy):0
    D.hpv=((D.hpv||0)+(px+dk*dnz-(D.hp||0))*w*w*dt)/u; D.hp=(D.hp||0)+D.hpv*dt; D.hzv=((D.hzv||0)+(pz-dk*dnx-(D.hz||0))*w*w*dt)/u; D.hz=(D.hz||0)+D.hzv*dt
    if(!D.sal) D.salA=(D.salA||0)*Math.exp(-13*dt); const a=D.hp+(D.sal?D.sal.y*D.sal.a:D.salA||0), z=D.hz
    if(abs(a)+abs(z)>.002){ h2.set(0,1.15,0).applyQuaternion(A.kok.quaternion); HQ.setFromEuler(E.set(a,0,z,'XYZ')); A.kok.quaternion.multiply(HQ); h1.set(0,1.15,0).applyQuaternion(A.kok.quaternion); A.kok.position.add(h2).sub(h1) } } A.ic.rotation.set(D.dus?min(1,dq*1.5)*PI*2:0,0,0); A.ic.position.y=D.dus?-.1:0
  if(dag()){ const e=-D.roll, h=1.15, Y=A.kok.rotation.y; A.kok.position.y+=h*(1-cos(e))-.24; A.kok.position.x-=h*sin(e)*sin(Y); A.kok.position.z-=h*sin(e)*cos(Y); A.kok.rotation.x+=e; A.kok.rotation.y+=D.shv }
  D.ucS=kar(D.ucS||0,D.uc?1:0,1-Math.exp(-9*dt)); if(D.ucS<.004) D.ucS=0; A.kok.rotation.order=D.uc?'YZX':'YXZ'; if(D.ucS){ const h=1.35, k=D.ucS; if(D.uc) A.kok.rotation.set((1.42-D.pit)*k,D.yaw,D.yat); else A.kok.rotation.x+=1.3*k; h2.set(0,h,0).applyQuaternion(A.kok.quaternion); A.kok.position.x-=h2.x; A.kok.position.y+=h-h2.y; A.kok.position.z-=h2.z }
  if(D.hk){ TR.eksen(TX,TY1,TZ); TQ.setFromRotationMatrix(TM.makeBasis(TX,TY1,TZ)); D.hkS=1; A.kok.quaternion.copy(TQ); A.kok.position.set(D.x,D.y+D.bas,D.z); A.kok.rotateZ(D.lean) } else if(D.hkS>.01){ D.hkS*=Math.exp(-9*dt); if(!D.dus) A.kok.quaternion.slerp(TQ,D.hkS) }
  A.tahta.position.set(0,1.3*D.ucS,-.78*D.ucS); A.tahta.rotation.set(PI/2*D.ucS,dag()?0:D.shv,0); { const h=!D.yer&&!D.ray&&!D.dus&&D.mod==='oyun'; D.puls=kar(D.puls,h?(D.vy>0?1:-.22)*Math.exp(-D.hav*3.4)*(D.sicr?1:.3)-(D.vy<0?.1:0):0,1-Math.exp(-(h?26:14)*dt)) } A.kay.rotation.set((D.tek?-.2-sin(t*8)*.03:0)-(dag()?0:D.puls*.95)*(1-inis*.84)-(D.isl?.imp?D.imp:0),0,dag()?0:D.roll); A.kay.position.y=.335+(D.isl&&!dag()?-sin(min(1,D.isl.p)*PI)*.04:0)+(D.tek?.13:0); A.kay.position.z=0; if(D.kuy>.01){ A.tahta.rotation.y+=1.05*D.kuy; A.kay.rotation.x-=.52*D.kuy; A.kay.position.y+=.24*D.kuy } if(D.dus){ A.tahta.rotation.y=dq*5; A.kay.rotation.z=dq*9*(1-dq)+PI*min(1,dq*2)*(dq<.8?1:0) }
  D.tutY=kar(D.tutY||0,D.tut&&D.tutK&&!SERB.includes(D.tut.ad)&&GR[D.tut.ad]?D.tutK:0,1-Math.exp(-16*dt)); if(D.tut&&GR[D.tut.ad]) D.tutG=GR[D.tut.ad].p; if(D.tutY>.01&&D.tutG&&!D.dus){ A.tahta.rotation.z+=Math.sign(D.tutG[0])*.2*D.tutY; if(abs(D.tutG[1])>.85) A.tahta.rotation.x-=Math.sign(D.tutG[1])*.24*D.tutY }
  if(D.lean){ A.tahta.position.x-=sin(D.lean)*TU; A.tahta.position.y+=TU*(1-cos(D.lean)); A.tahta.rotation.z-=D.lean }
  { // kuyruk freni: tahta arka dingilin üstünde kalkar, kuyruk yere sürter
    D.frK=(D.fr||0)*(1-(D.kayma||0))*(D.yer&&!D.ray&&!D.dus?1:0); const p=.46*D.frK+.02*D.frK*sin(t*41), a=SEKA[KAR.tahta], r=SEKR[KAR.tahta]-.335; D.frP=p; if(p>.001){ A.kay.rotation.x-=p; A.kay.position.y=.335+r-(r*cos(p)-a*sin(p)); A.kay.position.z=-a+(a*cos(p)+r*sin(p)) } }
  adamPoz(t,dt); { // zıplarken tahta ayaklara yapışık gelir: numara ya da tutuş yoksa ayak tabanını izler
    const hv=!D.yer&&!D.ray&&!D.dus&&!D.uc&&!D.firla&&!D.isl&&!D.tut&&!dag()&&D.mod==='oyun'; D.yapis=kar(D.yapis||0,hv?1:0,1-Math.exp(-(hv?26:20)*dt)); const k=D.yapis; if(k>.01&&!D.dus){ const a=Z.ayaklar[0],b=Z.ayaklar[1], o=max(0,(a.y+b.y)/2-TU), e=kis(Math.atan2(a.y-b.y,max(.6,a.z-b.z)),-.85,.85); A.kay.position.y+=o*k; A.kay.rotation.x=kar(A.kay.rotation.x,-e,k) } }
  { // ayakların tahtayı bıraktığı gösteri tutuşları (Airwalk, Superman…): el tahtaya uzanabildiği kadar uzanır, tahta da ele gelir
    const sb=D.tut&&!D.dus&&!dag()&&SERB.includes(D.tut.ad)&&GR[D.tut.ad]; D.eleK=kar(D.eleK||0,sb?1:0,1-Math.exp(-(sb?16:14)*dt)); if(!D.ele) D.ele=V3()
    if(sb){ const i=sb.el; A.kok.updateMatrixWorld(true); A.KE[i?'elR':'elL'].getWorldPosition(h1); A.tahta.parent.worldToLocal(h1).sub(TK[i].y); const u=h1.length(); h1.multiplyScalar(u>.24?min(1.3,u-.24)/u:0); for(const f of Z.ayaklar) if(abs(f.x-h1.x)<.5&&abs(f.z-h1.z)<1.3) h1.y=min(h1.y,max(0,f.y-TU)); D.ele.lerp(h1,1-Math.exp(-20*dt)) }
    if(D.eleK>.01&&!D.dus) A.tahta.position.addScaledVector(D.ele,D.eleK) }
  if(D.durS){ const k=D.durS; h2.set(0,.335,0).applyQuaternion(DQ); A.tahta.position.lerp(h1.copy(DB).sub(h2),k); A.tahta.position.y+=sin(k*PI)*.25; A.tahta.quaternion.slerp(DQ,k) }
  if(D.kut&&(D.kut.t+=dt)>1.5) D.kut=null
  if(D.tkl&&!D.dus){ const q=D.tkl, k=q.s*yum(0,.05,q.t)*(1-yum(.08,.45,q.t)); A.kay.rotation.x+=q.uc*.3*k*cos(q.t*22); A.tahta.rotation.y+=q.yon*.24*k }
  if(D.ray){ const r=RP[D.ray.tip]; if(r){ A.kay.rotation.x+=r[0]; A.kay.position.y+=abs(sin(r[0]))*.45; A.tahta.rotation.y+=r[1] } const u=D.ray.tip==='noseslide'?-.62:D.ray.tip==='tailslide'?.62:0; if(u){ const a=A.kok.rotation.y; A.kok.position.x+=sin(a)*u; A.kok.position.z+=cos(a)*u } }
  if(D.kos) A.tahta.position.z+=D.kosZ||0; if(D.kosK){ const k=D.kosK; A.tahta.position.lerp(KTA,k); A.tahta.quaternion.slerp(KQ,k) }
  if(PK) PK.kare(t,dt); if(!g) KEDI.kare(dt); ag(t); { const a=altK; HAVA.kare(t,dt,D,yuk,innerHeight*dpr*1.1,D.mod==='oyun'); altK=a } izCiz(dt); efektAdim(dt,kam); kutuAdim(t,dt,kam,D); if(dag()) dagAdim(t,kam,D); else { ucusAdim(t,dt,kam); gizliAdim(t,dt,D,sahne,gun,gok) } komboYaz()
  const dik=kam.aspect<1; if(g&&PK) PK.kamera(h1,h2,dik,t); else if(g){ const st=D.stil, SB={tum:[4.9,1.75,1.6,0],kafa:[2.75,2.5,2.4,0],govde:[3.1,2,1.85,0],bacak:[3.3,1.2,1.05,0],ayak:[2.3,.9,.45,0],sirt:[3.6,2.2,1.85,2.5],tahta:[3.9,1.3,1.15,-.35,.23]}[D.stilBak]||[4.9,1.75,1.6,0], a=D.yaw-1.0+(st?D.stA+SB[3]:sin(t*.25)*.3), r=st?(dik?SB[0]*1.25:SB[0]):dik?6.4:4.5; h1.set(D.x+sin(a)*r,D.y+(st?SB[1]:2),D.z+cos(a)*r); h2.set(D.x,D.y+(st?dik?SB[2]-r*.33:SB[2]:dik?4.3:1.65),D.z); if(!dik){ const y=st?r*(SB[4]||.36)*.72:1.5; h2.x-=cos(a)*y; h2.z+=sin(a)*y } }
  else { let fr=D.yaw+(D.boru?D.boru.fr*(1-yum(.04,.86,D.boru.t/D.boru.sure)):0)-D.kyaw; fr=Math.atan2(sin(fr),cos(fr)); { const w=dag()||D.uc||D.firla?(D.yer?3.9:2.6):D.yer?6.6:4.6; D.kv+=(fr*w*w-2*w*D.kv)*dt; D.kyaw+=D.kv*dt } { const hv=!D.yer&&!D.ray&&!D.uc&&!D.firla&&!dag(), w=D.uc||D.firla?11:hv?(D.vy>0?5.2:9):D.y<D.ky?9:7; D.kyh=kar(D.kyh??w,w,1-Math.exp(-9*dt)); D.ky=kar(D.ky,D.y,1-Math.exp(-D.kyh*dt)); if(hv) D.ky=kis(D.ky,D.y-1.5,D.y+1.2-.95*yum(0,-9,D.vy)) } const F=[sin(D.kyaw),cos(D.kyaw)], surus=!dag()&&!D.uc&&!D.firla, uz=(surus?(dik?6.2:4.75)+min(.7,D.hs*.03)+.3*(D.itk||0)-.7*(D.frK||0):(dik?7.6:5.4)+(dag()?.9:D.uc?-1.1:0)+min(1.8,D.hs*.07))+(D.uh=kar(D.uh||0,D.yer?0:D.uc?0:D.boru?1.1*yum(0,.35,D.boru.t/D.boru.sure)*(1-yum(.7,1.1,D.boru.t/D.boru.sure)):min(1.1,(D.y-D.yh)*.16),1-Math.exp(-(D.boru?7:3)*dt))); { const a=surus?4.5+D.hs*.25:3.2+D.hs*.2
    const yol=surus?yolBul(D.x,D.z,D.y+.8):null
    const yon=yol&&F[0]*yol.tx+F[1]*yol.tz<0?-1:1
    const on=surus?kis((yol?yol.k*yon*D.hs*.32:0)-(D.ag||0)*yum(3,20,D.hs)*.24,-.42,.42):0
    D.kon=kar(D.kon||0,on,1-Math.exp(-6*dt))
    const qx=sin(D.kyaw+D.kon), qz=cos(D.kyaw+D.kon)
    const X=D.x+qx*a*1.55, Zz=D.z+qz*a*1.55
    D.bk=kar(D.bk||0,kis((zem(X,Zz,D.y+7)-D.ky)*.46*(surus?1-.85*(D.kal||0):1),surus?-.5-3.4*yum(3,13,D.hs):-5,2.8),1-Math.exp(-5*dt)); { const e=D.ray?D.egim*.8:0; D.rk=kar(D.rk||0,e<0?-e:0,1-Math.exp(-7*dt)); D.ek=kar(D.ek||0,surus&&!D.ray&&!D.boru?kis(D.yer?D.egG:D.vy/max(9,D.hs)*.55,-.75,.6)*yum(2,8,D.hs):0,1-Math.exp(-(D.yer?5:3.2)*dt)) } h2.set(D.x+qx*a,D.ky+(surus?1.38+D.ek*a*.62:1.55)-D.rk*a*.75+(D.uc?D.pit*5-1:D.firla?2:D.bk),D.z+qz*a) }; let yp=1
    D.kz=1; const p=D.kz; h1.set(D.x-F[0]*uz*p,D.ky+(surus?2.42+min(.8,D.hs*.026)-D.ek*uz*(D.ek<0?.78:.30):2.3)+D.rk*uz*p*1.25+(dag()?1.7:0)+2.6*(1-p)+.75*p,D.z-F[1]*uz*p); if(!dag()){ let ek=0; for(let i=1;i<=6;i++){ const q=i/6, X=kar(D.x,h1.x,q), Zz=kar(D.z,h1.z,q); if(kenar(X,Zz)<0) ek=max(ek,D.y+.4+(zem(X,Zz,D.y+6)+.7-D.y-.4)/q-h1.y) } D.ck=kar(D.ck||0,min(4.5,ek),1-Math.exp(-(ek>(D.ck||0)?16:3)*dt)); h1.y+=D.ck } }
  { const f=(dik?76:60)+(g?0:dag()||D.uc||D.firla?min(15,D.hs*.55):dik?4:6.7); if(!(g&&PK)&&abs(f-kam.fov)>.02){ kam.fov=kar(kam.fov,f,1-Math.exp(-4*dt)); kam.updateProjectionMatrix() } }
  // Yüksek atlayışın tepe noktasından sonra iniş zeminine bak.
  const haut=!g&&!D.yer&&!D.ray&&!D.uc&&!D.firla&&!D.dus?yum(1.2,5,D.y-D.yh)*yum(5,-4,D.vy):0
  D.vue=kar(D.vue||0,haut,1-Math.exp(-6*dt))
  if(D.vue>.01){
    const avance=inisSure||min(.38,max(.12,(D.y-D.yh)/max(6,-D.vy)))
    const x=D.x+D.vx*avance, z=D.z+D.vz*avance
    h2.y-=D.vue*kis((D.y-ileriYuzey(x,z,D.y+1))*.14,0,2)
    h1.y+=D.vue*.56
  }
  // havada kamera alçalır: karakter desenli zeminin değil, uzak duvarın önünde kalır
  D.kal=kar(D.kal||0,!g&&!D.yer&&!D.ray&&!D.uc&&!D.firla&&!D.dus&&!dag()?(.5*yum(.02,.16,D.hav)+.5*yum(.4,2.4,D.y-D.yh))*(1-.55*D.vue)*(D.boru?.35:1-.85*yum(-1,-10,D.vy)):0,1-Math.exp(-(D.yer?14:9)*dt)); h1.y-=1.75*D.kal; h2.y+=1.6*D.kal
  // inişte kamera dizlerle birlikte aşağı bakar, sonra doğrulur
  D.ink=kar(D.ink||0,D.yer&&D.inisG?D.inisG:0,1-Math.exp(-(D.yer&&D.inisG?11:3.1)*dt)); if(D.ink>.005&&!g){ h1.y+=1.35*D.ink; h2.y-=1.15*D.ink }
  if(!goster.ilk){ goster.ilk=1; KP.copy(h1); KB.copy(h2) }
  if(!g&&!dag()&&!D.uc&&!D.firla){ const x=D.x-(D.kox??D.x), z=D.z-(D.koz??D.z); if(x*x+z*z<9){ KP.x+=x; KP.z+=z; KB.x+=x; KB.z+=z } } D.kox=D.x; D.koz=D.z // kamera karakterle birlikte gider, hızda geri kalmaz
  D.gel=min(9,(D.gel??9)+dt); const gk=g?1:.2+.8*yum(.05,1.15,D.gel); // paketten çıkınca kamera arkaya yumuşak dolanır
  KP.lerp(h1,1-Math.exp(-(g?PK?.S.hal==='ucus'?8:3:dag()||D.uc||D.firla?6:10)*gk*dt)); KB.lerp(h2,1-Math.exp(-(g?PK?.S.hal==='ucus'?10:3:dag()||D.uc||D.firla?6.5:12)*gk*dt)); if(!g&&!dag()&&!D.uc&&!D.firla&&D.gel>1.6){ /* kamera kaykaydan 7 birimden sonra zor uzaklaşır */ h1.set(D.x,D.y+1.2,D.z); const l=KP.distanceTo(h1), m=dik?8.6:7.2; if(l>m) KP.sub(h1).multiplyScalar((m+(l-m)*.25)/l).add(h1) } { const q=kenar(KP.x,KP.z)+1.2; if(q>0){ const e=.05; KP.x-=(kenar(KP.x+e,KP.z)-kenar(KP.x-e,KP.z))/(2*e)*q; KP.z-=(kenar(KP.x,KP.z+e)-kenar(KP.x,KP.z-e))/(2*e)*q } KP.y=min(TAVAN-2,max(KP.y,zem(KP.x,KP.z,D.y+5)+1.5)); if(D.gz) KP.y=min(KP.y,D.gz.tav-2) } kam.position.copy(KP); if(azHareket.matches) D.sars=0; if(D.sars>0){ D.sars-=dt*1.1; const q=max(0,D.sars)*.5; kam.position.x+=(Math.random()-.5)*q; kam.position.y+=(Math.random()-.5)*q } kameraKol(dt); A.kok.visible=g?!PK||PK.S.gor:KKOL.l>1.7; kam.lookAt(KB); etrafaBak(dt); if(!g&&!dag()&&!D.uc&&!D.firla) kadraj()
  D.hkK=kar(D.hkK||0,D.hk?1:0,1-Math.exp(-(D.hk?5.5:4)*dt)); if(D.hkK>.005&&TR.var()&&!g){ if(D.hk) TR.kamera(TK1,TB1,dt); const k=D.hkK*D.hkK*(3-2*D.hkK); kam.position.lerp(TK1,k); TX.copy(KB).lerp(TB1,k); kam.lookAt(TX); if(D.hk) A.kok.visible=true }
  D.bank=kar(D.bank||0,!g&&D.yer&&!D.dus?D.sx*yum(5,22,D.hs)*(.042+.024*(D.kayma||0)):0,1-Math.exp(-6*dt))
  if(!azHareket.matches) kam.rotateZ(D.bank)
  OYU.value.set(D.x,D.y,D.z); turAdim(t,dt); klipKare(kam,D.mod==='giris'); MK.kare(t); gizle(sahne,kam,ciz,dt); ciz.render(sahne,kam); [D.x,D.y,D.z]=G
}
// Kadraj sınırı: hangi açıdan bakılırsa bakılsın baş, ayak ve gövde ekranda kalır
const KDR=new T.Vector3(); function kadraj(){ const q=Math.tan(kam.fov*PI/360), aci=h=>{ kam.updateMatrixWorld(); KDR.set(D.x,D.y+D.bas+h,D.z); kam.worldToLocal(KDR); return KDR.z<-.3 }
  if(aci(1.7)){ const x=Math.atan2(KDR.x,-KDR.z), m=Math.atan(.42*q*kam.aspect); if(abs(x)>m) kam.rotateOnWorldAxis(KDR.set(0,1,0),-(x-Math.sign(x)*m)) }
  let d=0; if(aci(-.15)) d=min(0,Math.atan2(KDR.y,-KDR.z)+Math.atan(.86*q)); if(aci(3.15)) d=max(d,Math.atan2(KDR.y,-KDR.z)-Math.atan(.8*q)); if(d) kam.rotateX(d) }
klipKur(sahne)
const MK=mikserKur({$,kok,ses:()=>SS,sustur:()=>sesHepsi(),susuk:()=>tamSus})
const PX=0, PZ=-55
let sureli=false
function bitir(){ if(D.mod!=='oyun') return; topla(); D.mod='bitti'; oyunMenusu(false); sesiKes(); kok.classList.remove('oyun'); kok.classList.add('bitti'); $('sonuc').textContent=Math.round(D.puan)+' puan'; $('detay').textContent=`${GV.bit.size}/${GV.GOREV.length} görev tamam. En iyi kombon ${D.enIyi.toLocaleString('tr-TR')}, rekorun ${KAYIT.kombo.toLocaleString('tr-TR')}.`; if(sureli&&!duello&&Math.round(D.puan)>KAYIT.yaris){ KAYIT.yaris=Math.round(D.puan); kayitYaz(); $('detay').textContent+=' Yarışta yeni rekor!' } [262,330,392,523].forEach((f,i)=>setTimeout(()=>cal(f,.5),i*110)); turSonu(); $('tekrar').focus() }
// ---- Dünyalar ve portallar
const GECE=new T.Color('#4a2182'), ODA=new T.Color('#310633'); 
// ---- Etrafa bakma: dururken sürükle; kaymaya başlayınca kamera 0,9 saniyede arkaya süzülür
const BK={ac:false,don:false,w:0,gir:0,yaw:0,pit:0,uz:6,iy:0,ip:0,iu:6,er:6,dx:0,dy:0,te:0,tut:null}, bakP=new T.Vector3(), bakD=new T.Vector3(), bakH=new T.Vector3()
const bakSifir=()=>{ BK.ac=BK.don=false; BK.w=BK.gir=BK.dx=BK.dy=BK.te=0 }
const bakYon=(y,p)=>bakD.set(sin(y)*cos(p),sin(p),cos(y)*cos(p))
function bakDolu(x,y,z){ if(!dag()&&FZ.dolu(x,y,z,KPAY)) return true; if(kenar(x,z)>-.8||y>tavanY(x,z)-1.2||y<H(x,z)+.45) return true; const r=yolBul(x,z,y+.6); if(r&&r.h>y-.6) return true; return EV.yakin(x,z).some(k=>{ const o=ustu(k,x,z,.4); return o&&y<o.h+.4&&(!k.ince||y>(k.alt??o.h-k.ince)-.4) }) }
// Kamera kolu: başın yanından kameraya doğru uzar, ilk katı yüzeyde kısalır; hemen kısalır, yavaş uzar
const KPAY=.42, KKOL={l:9}; function kameraKol(dt){ if(D.mod==='giris'||dag()){ KKOL.l=99; return } const ty=FZ.tavan(D.x,D.z,D.y+1.4,.3); bakP.set(D.x,min(D.y+D.bas+2.05,ty-.75),D.z); bakH.copy(kam.position); for(let i=0;i<=6;i++){ const q=i/6,X=kar(D.x,bakH.x,q),Z=kar(D.z,bakH.z,q),t=FZ.tavan(X,Z,bakP.y,.3); if(t<1e8&&t-.9<kar(bakP.y,bakH.y,q)) bakH.y=min(bakH.y,max(bakP.y+.15,t-.95)) }
  bakD.copy(bakH).sub(bakP); const uz=bakD.length()||1; bakD.divideScalar(uz); { const X=bakD.x,Y=bakD.y,Z=bakD.z; let en=bakYer(uz), hd=0; if(en<min(3.2,uz-.3)) for(const e of [.6,1.3,2.4]){ bakD.set(X,Y+e,Z).normalize(); const q=bakYer(min(uz,5)); if(q>en+.4){ en=q; hd=e; if(q>3.2) break } } KKOL.e=kar(KKOL.e||0,hd,1-Math.exp(-(hd>(KKOL.e||0)?9:2.5)*dt)); bakD.set(X,Y+KKOL.e,Z).normalize() } // sırtı duvardaysa kamera yukarı çıkar
  const er=bakYer(uz); KKOL.l=er<uz-.05?(er<KKOL.l?er:min(er,KKOL.l+7*dt)):min(uz,KKOL.l+max(7,uz)*dt); kam.position.copy(bakP).addScaledVector(bakD,KKOL.l) }
function bakYer(uz){ for(let l=.9;l<uz;l+=.2) if(bakDolu(bakP.x+bakD.x*l,bakP.y+bakD.y*l,bakP.z+bakD.z*l)) return max(.9,l-.25); return uz }
function etrafaBak(dt){ const girdi=BK.dx||BK.dy||BK.te, surus=IN.g||IN.x||IN.bas||IN.hiz, yerde=D.mod==='oyun'&&D.yer&&!D.ray&&!D.dus; bakP.set(D.x,D.ky+1.9,D.z)
  if(girdi&&yerde&&!surus&&D.hs<1){ if(!BK.ac||BK.w<1){ bakH.copy(kam.position).sub(bakP); const l=bakH.length(); BK.yaw=BK.iy=Math.atan2(bakH.x,bakH.z); BK.pit=BK.ip=Math.asin(kis(bakH.y/l,-1,1)); BK.uz=BK.iu=BK.er=l; if(!BK.ac) BK.gir=0 } BK.ac=true; BK.don=false; BK.w=1; BK.iy-=BK.dx*.3*PI/180; BK.ip=kis(BK.ip+BK.dy*.3*PI/180,-.17,1.4); BK.iu=kis(BK.iu*Math.exp(BK.te*.001),2.6,12) }
  BK.dx=BK.dy=BK.te=0; if(!BK.ac) return
  const a=1-Math.exp(-dt/.07); BK.yaw+=(BK.iy-BK.yaw)*a; BK.pit+=(BK.ip-BK.pit)*a; BK.uz+=(BK.iu-BK.uz)*a; BK.gir=min(1,BK.gir+dt/.25)
  if(!yerde||surus||D.hs>2) BK.don=true; if(BK.don) BK.w=max(0,BK.w-dt/.9); if(!BK.w){ bakSifir(); return }
  const u=BK.w*BK.w*(3-2*BK.w); let y=BK.yaw, p=BK.pit; bakYon(y,p); const er=bakYer(BK.uz); BK.er=er<BK.er?er:min(er,BK.er+(er-BK.er)*(1-Math.exp(-6*dt))); let l=BK.er
  if(u<1){ bakH.copy(kam.position).sub(bakP); const L=bakH.length(); let f=y-Math.atan2(bakH.x,bakH.z); f=Math.atan2(sin(f),cos(f)); y=y-f*(1-u); p=kar(Math.asin(kis(bakH.y/L,-1,1)),p,u); l=kar(L,l,u); bakYon(y,p); l=min(l,max(bakYer(l),1.2)) }
  kam.position.copy(bakP).addScaledVector(bakD,l); kam.lookAt(bakH.copy(KB).lerp(bakP,u*BK.gir*BK.gir*(3-2*BK.gir))) }
{ const s=$('s'), ol=()=>D.mod==='oyun'&&!film; s.addEventListener('contextmenu',e=>e.preventDefault()); s.addEventListener('pointerdown',e=>{ if(!ol()||BK.tut||e.pointerType==='mouse'&&e.button!==0&&e.button!==2) return; BK.tut={id:e.pointerId,x:e.clientX,y:e.clientY}; try{ s.setPointerCapture(e.pointerId) }catch{} kok.classList.add('bakiyor') })
  s.addEventListener('pointermove',e=>{ const q=BK.tut; if(!q||q.id!==e.pointerId) return; if(ol()){ BK.dx+=e.clientX-q.x; BK.dy+=e.clientY-q.y } q.x=e.clientX; q.y=e.clientY })
  const birak=e=>{ if(BK.tut&&(!e.pointerId||e.pointerId===BK.tut.id)){ BK.tut=null; kok.classList.remove('bakiyor') } }; for(const a of ['pointerup','pointercancel','lostpointercapture']) s.addEventListener(a,birak); addEventListener('blur',birak)
  s.addEventListener('wheel',e=>{ if(!ol()) return; e.preventDefault(); BK.te+=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?800:1) },{passive:false}) }
function dunya(ad){ D.uc=D.firla=0; D.yat=0; birak(); const g=ad==='dag'; W.ad=ad; odaG.visible=!g; dagG.visible=g; kati.length=raylar.length=0; kati.push(...(g?dagK:odaK)); raylar.push(...(g?dagR:odaR)); gizliSifirla(); suda=false; YC=g?21:YG; D.gz=null; W.y=0; A.kis(g); GK.a=1e9; for(const p of portal[ad]) p.sifirla(); izler.length=0; son=null; T0.n=undefined; kok.classList.toggle('dag',g); $('dz').textContent=g?'Takla':'Çevir'; $('dx').textContent=g?'Burgu':'Döndür' }
function koy(x,y,z,yaw,v,vy=0){ bakSifir(); Object.assign(D,{hk:null,tersX:null,hkS:0,hkK:0,ozel:0,des:null,desN:0,dk:null,dkN:0,dkAra:0,sek:null,sekK:null,boru:null,kayma:0,kaydi:false,denge:0,rayAra:0,otoG:null,inisG:0,cok:0,kos:0,bakis:0,omuz:0,kalcaDon:0,inise:0,inisEg:0,inisYan:0,durS:0,durT:0,x,y,z,px:x,py:y,pz:z,yaw,kyaw:yaw,pyw:yaw,vx:sin(yaw)*v,vz:cos(yaw)*v,vy,uc:0,firla:0,yer:false,hav:.2,don:0,donP:0,ray:null,isl:null,tut:null,roll:0,shv:0,dus:0,tek:0,itt:0,kv:0,ky:y,kz:1,yat:0,roS:0,egS:0,egim:0,bas:0,bk:0,uh:0,num:[],kp:0,sicr:0,otoB:0}); KP.set(x-sin(yaw)*8,y+4,z-cos(yaw)*8); KB.set(x+sin(yaw)*3,y+1,z+cos(yaw)*3) }
function gecis(ad){ if(D.mod!=='oyun') return; topla(); D.mod='gecis'; sesiKes(); cal(120,.7,'sawtooth',.07,5); [0,3,7,10,14].forEach((k,i)=>setTimeout(()=>cal(262*2**(k/12),.3,'triangle',.1),i*80)); const e=$('gecis'), renk=ad==='dag'?['#f4ff36','#310633','#caabf2']:['#ff9fd6','#310633','#f4ff36']; e.style.display='block'; const L=[...e.children]; L.forEach((c,i)=>{ c.style.background=renk[i]; c.animate([{clipPath:'circle(0% at 50% 50%)'},{clipPath:'circle(75% at 50% 50%)'}],{duration:430,delay:i*110,easing:'cubic-bezier(.6,0,.4,1)',fill:'both'}) })
  setTimeout(()=>{ dunya(ad); temizle(); if(ad==='dag'){ const x=orta(8); koy(x,H(x,-8)+13,-8,Math.atan2(orta(22)-x,-14),15) } else { const p=portal.oda[0]; koy(p.x-p.nx*4,p.y+5,p.z-p.nz*4,Math.atan2(-p.nx,-p.nz),15,3); const g=yeni.splice(0); rafKur(g); g.forEach((o,i)=>setTimeout(()=>{ rafKur(g.slice(i+1)); cal(392*2**(pent[i%5]/12),.35,'triangle',.14); },1100+i*220)); if(g.length) setTimeout(()=>pop(g.length+' iş rafa geldi'),1200) }
    requestAnimationFrame(()=>requestAnimationFrame(()=>{ D.mod='oyun'; birik=0; L.forEach((c,i)=>c.animate([{clipPath:'circle(75% at 50% 50%)'},{clipPath:'circle(0% at 50% 50%)'}],{duration:420,delay:(2-i)*90,easing:'cubic-bezier(.5,0,.3,1)',fill:'both'})); setTimeout(()=>e.style.display='none',720); if(ad==='dag'){ pop('Yorgan Dağı'); ufak(dokunmatik?'Takla ve Burgu havada':'Havada Z takla, X burgu') } })) },700) }
const portal={oda:[],dag:[]}
function sesAc(){ ses??=new (window.AudioContext||webkitAudioContext)(); ses.resume(); if(!SS){ SS=sesKur(ses); MK.hepsi() } muzikBasla() }
function basla(s=sureli){ sureli=s===true; sesAc(); sifirla(); if(!sureli){ const ad=new Set(NOKTA.map(q=>q.ad)), y=KAYIT.yildiz.filter(a=>ad.has(a)); if(y.length<NOKTA.length) D.yollar=new Set(y); else { KAYIT.yildiz=[]; kayitYaz() } } GV.kapat(!!sureli); turBaslat(); D.tur=(D.tur||0)+1; yerN=0; for(const o of isler) o.yolda=0; sn=-1; D.mod='oyun'; kok.classList.remove('bitti'); kok.classList.add('oyun'); kok.classList.toggle('sureli',sureli); document.activeElement?.blur(); oyunMenusu(false)
  D.ky=D.y; D.kyaw=D.yaw; D.kz=1; bakSifir()
  KP.set(D.x-sin(D.yaw)*5.9,D.y+4,D.z-cos(D.yaw)*5.9)
  KB.set(D.x+sin(D.yaw)*5,D.y+1.55,D.z+cos(D.yaw)*5)
}
function oyunMenusu(ac){
  kok.classList.toggle('oyunmenu',ac)
  $('oyunMenu').setAttribute('aria-expanded',String(ac)); if(ac){ for(const k in tus) tus[k]=0; IN.x=IN.g=IN.y=0; IN.bas=IN.birak=IN.hiz=IN.c=false; sesiKes() }
}
$('oyunMenu').onclick=()=>oyunMenusu(!kok.classList.contains('oyunmenu'))
{ const don=()=>{ let u; try{ u=parent!==window&&parent.oyunKapat }catch{} u?u():location.reload() }; for(const e of document.querySelectorAll('.don')) e.onclick=don; addEventListener('keydown',e=>{ if(e.code==='Escape'){ if(film) filmiKapat(); else if(NS.acik()) NS.kapat(); else if(MK.acik()) MK.ac(false); else if(kok.classList.contains('oyun')) oyunMenusu(!kok.classList.contains('oyunmenu')) } }) }
$('basla').onclick=()=>basla(false); $('yaris').onclick=()=>{ duello=0; basla(true) }; $('tekrar').onclick=()=>{ if(duello) duello=3-duello; basla(sureli) }; 
// ---- Girdi
const tus={}; const giris=()=>{ IN.x=(tus.ArrowRight||tus.KeyD?1:0)-(tus.ArrowLeft||tus.KeyA?1:0); IN.g=(tus.ArrowUp||tus.KeyW?1:0)-(tus.ArrowDown||tus.KeyS?1:0); IN.y=IN.g; IN.c=!!tus.KeyC; IN.hiz=false }
let yerN=0; function yereGit(i){ if(D.mod!=='oyun') return; yerN=(i+YERLER.length)%YERLER.length; const q=YERLER[yerN]; izler.length=0; son=null; koy(q.x,q.y+.05,q.z,q.yaw,0); D.yer=true; D.hav=0; D.num.length=0; D.kp=0; pop(q.ad); $('oyunMenu').blur(); oyunMenusu(false) }
$('yer').onclick=()=>yereGit(yerN+1)
const numara={KeyZ:()=>IN.z=true,KeyX:()=>IN.xx=true}
addEventListener('keydown',e=>{ if(film||D.mod!=='oyun'||e.metaKey||e.ctrlKey||e.target.type==='range'||NS.acik()) return; if(e.code==='KeyH'&&!sureli&&!e.repeat) return NS.ac(); if(/^Arrow|Space/.test(e.code)) e.preventDefault(); if(e.repeat) return; if(e.code==='KeyM') sesHepsi(); if(e.code==='KeyT') yereGit(yerN+1); if(/^Digit\d$/.test(e.code)) yereGit((+e.code[5]+9)%10); if(e.code==='KeyV'){ filmiAc(); return } if(e.code==='KeyK') muzikDegis(); if(e.code==='KeyR'&&duello) return; if(e.code==='KeyR') return dag()?gecis('dag'):basla(sureli); if(e.code==='Space') IN.bas=true; numara[e.code]?.(); tus[e.code]=1; giris() })
addEventListener('keyup',e=>{ if(e.code==='Space'&&IN.bas){ IN.bas=false; IN.birak=true } tus[e.code]=0; giris() }); addEventListener('blur',()=>{ for(const k in tus) tus[k]=0; IN.bas=false; giris() })
// Dokunmatik: sol yarıda kol parmağın bastığı yerde çıkar; sağda tek tuş: dokun zıpla, kaydır numara, havada basılı tut yakala, yerde aşağı kaydır arka teker
let tusP=null, tusSira=null, tusHav=false
{ const k=$('kol'), t=$('kolT'), u=$('kolU'); let id=null, ox=0, oy=0
  const oku=e=>{ let x=(e.clientX-ox)/46, y=(e.clientY-oy)/46; const l=hypot(x,y); if(l>1.7){ const f=(l-1.7)*46/l; ox+=x*f; oy+=y*f; yer() } const m=max(1,l); x/=m; y/=m; u.style.transform=`translate(${x*36}px,${y*36}px)`; IN.x=abs(x)<.18?0:x; IN.g=y<.5?max(.5,-y):-1; IN.y=abs(y)<.18?0:-y }
  let mx=0, my=0; const yer=()=>t.style.transform=`translate(${ox-mx}px,${oy-my}px)`
  k.onpointerdown=e=>{ if(id!==null) return; id=e.pointerId; k.setPointerCapture(id); t.style.transform=''; const r=t.getBoundingClientRect(); mx=r.x+r.width/2; my=r.y+r.height/2; ox=max(66,e.clientX); oy=min(innerHeight-66,e.clientY); yer(); k.classList.add('tut'); oku(e) }
  k.onpointermove=e=>{ if(e.pointerId===id) oku(e) }
  const birak=e=>{ if(e.pointerId!==id) return; id=null; t.style.transform=u.style.transform=''; k.classList.remove('tut'); IN.x=IN.g=IN.y=0 }; k.onpointerup=k.onpointercancel=birak
  const z=$('tuslar'), hava=()=>!D.yer&&!D.ray&&!D.dus
  z.onpointerdown=e=>{ if(tusP) return; z.setPointerCapture(e.pointerId); tusP={id:e.pointerId,x:e.clientX,y:e.clientY,n:0,h:0,tut:false,teker:false}; IN.bas=true; z.classList.add('tut') }
  z.onpointermove=e=>{ const p=tusP; if(!p||p.id!==e.pointerId) return; const x=e.clientX-p.x, y=e.clientY-p.y; if(hypot(x,y)<30) return; p.x=e.clientX; p.y=e.clientY; p.n++; p.h=0
    if(abs(y)>abs(x)&&y>0){ if(!hava()){ IN.bas=false; p.teker=true } return } const ad=abs(x)>abs(y)&&x<0?'z':'xx'
    if(hava()) IN[ad]=true; else { IN.bas=false; IN.birak=true; tusSira={ad,t:performance.now()} } }
  z.onpointerup=z.onpointercancel=e=>{ const p=tusP; if(!p||p.id!==e.pointerId) return; tusP=null; z.classList.remove('tut'); if(e.type==='pointerup'&&IN.bas&&!p.n&&!p.tut) IN.birak=true; IN.bas=IN.c=false } }
function tusKare(){ const n=performance.now(), h=!D.yer&&!D.ray&&!D.dus; if(h!==tusHav){ tusHav=h; kok.classList.toggle('havada',h); $('zip').textContent=h?'Tut':'Zıpla' }
  if(tusSira){ if(h&&D.hav>.03){ IN[tusSira.ad]=true; tusSira=null } else if(n-tusSira.t>500) tusSira=null }
  const p=tusP; if(!p) return; if(h){ p.h||=n; p.teker=false; p.tut=n-p.h>170&&!D.isl; IN.c=p.tut } else { p.h=0; p.tut=false; IN.c=p.teker&&D.yer; if(p.n&&!p.teker&&D.yer&&D.hav===0) p.n=0, IN.bas=true } }
// Görevi gösteren karakter: oyuncunun hâli saklanır, gösteri bitince aynen geri gelir
const temizPoz=()=>{ T0.n=undefined; izler.length=0; son=null; GK.a=1e9; birik=0 }
const NS=nasilKur({D,IN,GV,$,kok,ufak,api:{zipla,flip,shove,adim,koy:(x,z,yaw,v,h)=>{ koy(x,(h??H(x,z))+.05,z,yaw,v); D.yer=true; D.hav=0; temizPoz() },
  ani:()=>({D:{...D},kp:KP.clone(),kb:KB.clone()}), geri:q=>{ for(const k in D) if(!(k in q.D)) delete D[k]; Object.assign(D,q.D); KP.copy(q.kp); KB.copy(q.kb); kyz=''; kSon=1; temizPoz() }}})
// ---- Döngü
let once=0, birik=0, yavas=0, sn=-1, yz=-1, py=-1
function kare(ms){ requestAnimationFrame(kare); if(KAL.yazilim&&D.mod==='oyun') kartUyari(); kalKare(ms,D.mod==='oyun'&&!film); const dt=min(.1,(ms-once)/1000||0); once=ms; if(film){ gizSifirla(); filmCiz(dt); return } if(D.mod==='oyun'&&kok.classList.contains('oyunmenu')){ ciz.render(sahne,kam); return } if(D.mod==='oyun'){ const gost=NS.acik(); if(gost) NS.kare(dt); else if(dokunmatik) tusKare(); if(!D.yer&&!D.ray&&!D.dus&&!D.uc&&!D.firla&&!D.ozel){ if(IN.z) flip(); if(IN.xx) shove() } IN.z=IN.xx=false; birik+=dt*(D.agir>0?.3:gost?.72:1); D.agir-=dt; while(birik>=1/120){ if(NS.acik()) NS.adim(1/120); adim(1/120); IN.birak=false; if(D.mod!=='oyun') break; birik-=1/120 }
    if(sureli){ D.sure-=dt; const q=max(0,Math.ceil(D.sure)); if(q!==sn){ sn=q; $('sure').textContent=(q/60|0)+':'+String(q%60).padStart(2,'0'); $('sure').classList.toggle('az',q<11); if(q<6&&q) cal(880,.08,'square',.05) } if(D.sure<=0&&(duello||D.yer||D.sure<-3)) bitir() }
    const p=duello?turPuan:Math.round(D.puan); if(p!==py){ py=p; $('puan').textContent=p } const u=!!(D.uc||D.firla), o=u?1000+yildizSay():GV.bit.size; if(o!==yz){ yz=o; $('yuzde').textContent=u?`Yıldızlar ${yildizSay()}/${YN}`:sureli?'En iyi '+KAYIT.yaris:`Görev ${o}/${GV.GOREV.length}`; $('cubuk').firstChild.style.transform=`scaleX(${u?1:GV.bit.size/GV.GOREV.length})` }
    } EV.kare(ms/1000); parkAdim(ms/1000,D.yollar); GV.kare(ms/1000,dt,kam); goster(ms/1000,dt,min(1,birik*120)); for(const p of portal[W.ad]) if(p.adim(ms/1000,dt,D)&&D.mod==='oyun'){ gecis(p.git); break } }
// Tur, koleksiyon ve yerel iki kişilik düello
const azHareket=matchMedia('(prefers-reduced-motion: reduce)')
let duello=0, ilkPuan=0, turPuan=0, film=null, rekor=null, sonKare=-1, hisSes=null
$('ikili').onclick=()=>{duello=1;basla(true)}
// Karakter seçimi: paketler. Seçilen yırtıp çıkar, kamera kesilmeden oyuna geçer
const PK=K2?paketKur({sahne,tuval:$('s'),kam,A,Z,D,BAS:EVB,sakin:azHareket,sec:i=>{ Object.assign(KAR,duzelt(KISILIK[i])); A.gor(KAR); try{ localStorage.setItem('akis-kisi',i) }catch{} },sesAl:oku=>{ if(!oku) sesAc(); return ses&&{V:SS,c:ses,cik:SS?.cikis||ses.destination,sus:sessiz} },basla:()=>{ const p=KP.clone(), b=KB.clone(), c=BK.w; duello=0; basla(false); KP.copy(p); KB.copy(b); D.gel=0; D.vx=sin(D.yaw)*3; D.vz=cos(D.yaw)*3; D.cok=.95; D.vez=-3.4 }}):null
function paketeDon(){ if(film) filmiKapat(); sesiKes(); oyunMenusu(false); sifirla(); kok.classList.remove('oyun','bitti','sureli'); D.mod='giris'; D.gel=9; duello=0; PK.ac(); goster.ilk=0 }
if(PK){ const b=document.createElement('button'); b.id='degis'; b.textContent='Karakter değiştir'; b.onclick=paketeDon; $('molaK').insertBefore($('durum'),$('devam')); $('molaOyun').append($('yaris'),$('ikili')); $('molaYer').append(b,$('yer')); { const m=document.createElement('button'); m.textContent='Ses mikseri'; m.onclick=()=>{ oyunMenusu(false); MK.ac(true); m.blur() }; $('molaSes').append(m) } if(KAL.yazilim){ const k=document.createElement('button'); k.textContent='Görüntü neden bulanık?'; k.onclick=()=>{ oyunMenusu(false); kartUyari(true); k.blur() }; $('molaSes').append(k) } $('bitir').className='ince'; $('molaSon').prepend($('bitir')); $('yaris').textContent='90 saniye yarış'; $('ikili').textContent='2 kişilik düello'; $('yer').textContent='Başka yere git'; $('ses').textContent='Sesler'; $('ses').setAttribute('aria-pressed','true'); $('devam').onclick=()=>{ oyunMenusu(false); $('devam').blur() }; $('menu').textContent='Karakter değiştir'; $('tekrar').after($('menu')); PK.ilkSec(KAR.kisi) }
$('menu').onclick=()=>PK?paketeDon():location.reload()
$('bitir').onclick=()=>{if(D.mod==='oyun'&&!film&&!duello) bitir()}
$('ses').onclick=sesDegis
$('izle').onclick=$('sonIzle').onclick=filmiAc
$('cikis').onclick=filmiKapat
function turBaslat(){
  rekor=null; tampon.length=0; sonKare=-1; turPuan=0
  D.vue=D.bank=D.durS=D.durT=D.kosF=D.agir=D.sars=0
  D.ozel=0; D.gz=null; birik=0; T0.n=undefined; D.cift=0; D.otoG=null
  for(const k in tus) tus[k]=0
  giris(); IN.bas=IN.birak=IN.z=IN.xx=false
  if(duello) D.sure=45
  $('bitir').hidden=!!duello; $('izle').hidden=$('sonIzle').hidden=true
  $('durum').textContent=duello?(duello===1?'1. oyuncu · Kombo yarışı':'2. oyuncu · Hedef '+(ilkPuan+1)):''
  if(duello) ufak('45 saniye · Sadece kombo puanları')
}
function turSonu(){
  $('sonIzle').hidden=!rekor
  $('tekrar').textContent='Tekrar oyna'
  if(!duello) return
  if(duello===1){
    ilkPuan=turPuan
    $('sonuc').textContent='1. oyuncu · '+ilkPuan
    $('detay').textContent='Sıra arkadaşında. Aynı parkur, 45 saniye.'
    $('tekrar').textContent='2. oyuncu başlasın'
  }else{
    $('sonuc').textContent=ilkPuan===turPuan?'Berabere!':(ilkPuan>turPuan?'1':'2')+'. oyuncu kazandı!'
    $('detay').textContent='1. oyuncu '+ilkPuan+'  /  2. oyuncu '+turPuan
    $('tekrar').textContent='Rövanş'
  }
}
function komboKaydet(n,p){
  turPuan+=p
  if(tampon.length&&(!rekor||p>rekor.p)){
    rekor={p,kare:tampon.slice(),ad:D.num.slice(-3).join(' + ')}
    $('izle').hidden=false
  }
}
// Teker, metal ve rüzgâr: üç ayrı süzülmüş gürültü katmanı
// Hoparlör tuşu oyunun bütün sesini (kayma sesleri ve müzik) birlikte kapatır; seçim hatırlanır
let tamSus=false, efekt=true; function sesHepsi(v=!tamSus){ tamSus=v; sessiz=v||!efekt; $('sesTus').setAttribute('aria-pressed',String(!v)); $('mkSus').textContent=v?'Sesi aç':'Sustur'; $('mkSus').setAttribute('aria-pressed',String(v)); muzikSus(v); if(v) sesiKes(); else if(ses) muzikBasla(); try{ localStorage.setItem('akis-sus',v?'1':'') }catch{} }
try{ if(localStorage.getItem('akis-sus')) sesHepsi(true) }catch{}
function sesDegis(){ if(PK){ efekt=!efekt; if(efekt&&tamSus) sesHepsi(false); sessiz=tamSus||!efekt } else sessiz=!sessiz; PK?$('ses').setAttribute('aria-pressed',efekt):$('ses').textContent=sessiz?'Efektler kapalı':'Efektler açık'; if(sessiz) sesiKes() }
function sesiKes(){ SS?.sus() }
document.addEventListener('visibilitychange',()=>{if(document.hidden)sesiKes()})
let sesT=0; const SAG=[1,0]
function sesAdim(h){
  if(!SS||sessiz||document.hidden) return
  const t=ses.currentTime; if(t-sesT<.05&&t>=sesT) return; const dt=min(.1,max(0,t-sesT)); sesT=t; const e=kam.matrixWorld.elements; SAG[0]=e[0]; SAG[1]=e[2]
  SS.adim(dt,{kati:bastigi(),x:D.x,y:D.y,z:D.z,h,yer:D.yer||!!D.dk,ray:!!D.ray,kayma:D.kayma||0,fren:D.frK||0,dus:D.dus>0,sag:SAG,kedi:KEDI.g.position,kediOlay:KEDI.olayAl(),ucan:UCANL.map(u=>({x:u.o.matrix.elements[12],y:u.o.matrix.elements[13],z:u.o.matrix.elements[14]})),bekci:GV.bekciler()})
}
// Son dört saniyenin iskelet ve kamera pozları. Tekrar fiziği veya puanı ilerletmez.
const tampon=[], kemik=[Z.kalca,...Z.ayaklar,...Z.eller,GO.p0.value,GO.n0.value]
const parc=[A.kok,A.ic,A.tahta,A.kay,kam], eksen=['don','egil','yat','bas','basX','basZ','ayakE']
function yakala(t){
  return {t,kar:dag(),yuz:D.yzN,cep:A.cepli(),uc:D.ucS||0,fov:kam.fov,ad:Z.ayakD||[-1.35,-1.35],
    v:kemik.map(p=>p.clone()),e:eksen.map(k=>Z[k]||0),p:parc.map(p=>p.position.clone()),q:parc.map(p=>p.quaternion.clone())}
}
function turAdim(t,dt){
  if(D.mod!=='oyun')return
  sesAdim(D.ray?D.ray.v:D.hs)
  if(t-sonKare<1/35) return
  if(t-sonKare>.45||tampon.length&&tampon[0].kar!==dag()) tampon.length=0
  tampon.push(yakala(t)); sonKare=t
  while(tampon.length>130||t-tampon[0].t>4) tampon.shift()
}
function pozuKur(a,b,k){
  if(odaG.visible===a.kar){
    odaG.visible=!a.kar; dagG.visible=a.kar; A.kis(a.kar)
    sahne.background=a.kar?GECE:ODA
    sahne.fog.color.copy(sahne.background); sahne.fog.near=a.kar?150:1e4; sahne.fog.far=a.kar?470:2e4
  }
  parc.forEach((p,i)=>{ p.position.copy(a.p[i]).lerp(b.p[i],k); p.quaternion.copy(a.q[i]).slerp(b.q[i],k) })
  kemik.forEach((p,i)=>p.copy(a.v[i]).lerp(b.v[i],k))
  eksen.forEach((s,i)=>Z[s]=kar(a.e[i],b.e[i],k))
  Z.ayakD=a.ad; A.poz(Z); A.cep(a.cep); A.yuzS(a.yuz); kanat(Z,a.uc,a.t)
  kam.fov=kar(a.fov,b.fov,k); kam.updateProjectionMatrix()
}
function filmiAc(){
  if(!rekor||film||!['oyun','bitti'].includes(D.mod))return
  const k=rekor.kare
  film={k,i:0,t:k[0].t,geri:yakala(performance.now()/1000)}
  IN.birak=IN.bas=false
  sesiKes(); kok.classList.add('tekrarda')
  $('an').textContent=rekor.ad+' · '+rekor.p+' puan'
  $('cikis').focus()
}
function filmiKapat(){
  if(!film)return
  pozuKur(film.geri,film.geri,0); film=null; kok.classList.remove('tekrarda')
  $('cikis').blur(); tampon.length=0
}
function filmCiz(dt){
  const f=film
  f.t+=dt*.5
  while(f.i<f.k.length-1&&f.k[f.i+1].t<=f.t)f.i++
  const a=f.k[f.i], b=f.k[f.i+1]||a
  pozuKur(a,b,a===b?0:kis((f.t-a.t)/(b.t-a.t),0,1))
  klipKare(kam); ciz.render(sahne,kam)
  if(f.t>a.t+.3&&a===b) filmiKapat()
}

if(KABA) sadelestir(sahne); dokuKucult(sahne); sifirla(); PK?.ac(); PK?.isit(true); document.getElementById('yukle')?.remove(); window.OA=performance.now(); EV.kare(0); kam.updateMatrixWorld(); await Promise.race([ciz.compileAsync(sahne,kam),new Promise(r=>setTimeout(r,12000))]); window.OB=performance.now(); odaG.traverse(o=>{ const m=o.material?.map; if(m?.image?.width) ciz.initTexture(m) }); // büyük boyalar oyun sırasında değil açılışta yüklenir
{ const l=[]; sahne.traverse(o=>{ if(o.isMesh&&o.frustumCulled){ o.frustumCulled=false; l.push(o) } }); const v=ciz.getViewport(new T.Vector4()); ciz.setViewport(0,0,64,64); ciz.render(sahne,kam); ciz.setViewport(v); window.OC=performance.now(); for(const o of l) o.frustumCulled=true; PK?.isit(false); if(K2&&!ciz.shadowMap.needsUpdate){ const g=[]; sahne.traverse(o=>{ if(o.userData.golgeci) g.push(o) }); for(const o of g) o.removeFromParent() } } // gölge haritası bir kez çizildi, yalnız gölge için duran kopyalar artık gereksiz // bütün odalar şimdi ekran kartına gider; ilk girişte takılmaz
 window.OYUN={KAL,gizDurum,uzakMi,NS,MK,ses:()=>SS,PK,GV,goster,flip,shove,CALGI,FZ,ustu,KUL,HAREKET,KEDI,BK,yereGit,YERLER,EV,yuk,Z,HP,YOL,yolBul,BAS:EVB,kam,odaBul,ag,GIZLI,muzik,katlar,PARKUR,yildizlar,altin,parkurSifirla,halkalar,fanlar,firlat,W,portal,dunya,gecis,koy,orta,isler,H,kenar,yuz,D,IN,oran,kati,raylar,basla,zipla,ciz,bitir,A,adim,NOKTA,HAT,HAT2,cukurS,KAR,stilYaz:()=>A.gor(KAR)}; requestAnimationFrame(kare); { let n=0; const h=()=>++n>4?OYUN.hazir=true:requestAnimationFrame(h); requestAnimationFrame(h); setTimeout(()=>OYUN.hazir=true,2500) }
