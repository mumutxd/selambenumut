// Yüksek hatlar: zeminden çıkıp masanın, TV ünitesinin ve tezgâhın üstünden geçen üç yol. Sürüş ve görüntü aynı yolBul'u kullanır.
import * as T from 'three'
import {R,P,K,mesh,sil,odaG,kati} from './oda.js'
import {H,kenar,cukurS} from './arazi.js'
const {hypot,min,max,abs,sin,cos,floor,sign,round}=Math, kis=(x,a,b)=>max(a,min(b,x)), yum=(a,b,x)=>{ const t=kis((x-a)/(b-a),0,1); return t*t*(3-2*t) }, kar=(a,b,t)=>a+(b-a)*t, V3=(x,z,y)=>new T.Vector3(x,y,z)
// [x,z,y]; y yoksa zeminden alınır. Üç yüksek hat: yerden çıkar, eşyanın üstünden geçer, yine yere iner
const HATLAR=[
 {ad:'Masa hattı',renk:R.pembe,n:[[-338,-62],[-346,-92,22],[-355,-135,32],[-352,-180,43],[-330,-208,46.8],[-298,-213,46.8],[-271,-202,46.8],[-264,-185,46.4],[-259,-160,34],[-253,-139,23.6],[-240,-129,20.4],[-226,-127]]},
 {ad:'TV hattı',renk:R.pembe,n:[[282,-143],[314,-132,15],[339,-108,28],[353,-79,36.6],[357,-20,36.8],[355,40,36.6],[343,76,26],[318,106,14],[286,122]]},
 {ad:'Tezgâh hattı',renk:R.pembe,n:[[-78,146],[-92,166,7],[-106,186,17],[-129,203,27.6],[-150,210,27.7],[-212,211,27.8],[-270,210,27.7],[-297,206,27.6],[-328,193,17],[-351,173,7],[-363,146]]}]
const HUC=8, izgara=new Map(), an=(i,j)=>i*4096+j, ADIM=2
export const YOL=[]
function yolYap(ad,w,n,kapali){ const c=new T.CatmullRomCurve3(n.map(q=>V3(...q)),kapali,'centripetal'); c.arcLengthDivisions=1200; const L=c.getLength(), N=round(L/ADIM), y={ad,w,v:[],id:YOL.length,yol:1,kapali}, M=N*4, I=i=>kapali?(i%M+M)%M:kis(i,0,M)
  let h=c.getSpacedPoints(M); for(let k=0;k<24;k++) h=h.map((p,i)=>{ if(!kapali&&(!i||i===M)) return p; const a=h[I(i-1)], b=h[I(i+1)]; return new T.Vector3((a.x+p.x*2+b.x)/4,(a.y+p.y*2+b.y)/4,(a.z+p.z*2+b.z)/4) })
  for(let i=0;i<=N;i++){ const p=h[I(i*4)], a=h[I(i*4-2)], b=h[I(i*4+2)], l=hypot(b.x-a.x,b.z-a.z); y.v.push({x:p.x,y:p.y,z:p.z,tx:(b.x-a.x)/l,tz:(b.z-a.z)/l}) }
  let s=0; y.v.forEach((q,i)=>{ if(i) s+=hypot(q.x-y.v[i-1].x,q.z-y.v[i-1].z); q.s=s }); y.L=s
  const J=i=>kapali?(i%N+N)%N:kis(i,0,N), eg=y.v.map((q,i)=>{ const a=y.v[J(i-3)], b=y.v[J(i+3)]; let d=b.s-a.s; if(d<=0) d+=s; return kis((b.tx*a.tz-b.tz*a.tx)/d,-.06,.06) })
  y.v.forEach((q,i)=>{ let b=0; for(let j=-7;j<=7;j++) b+=eg[J(i+j)]; const u=kapali?1:yum(0,14,q.s)*yum(s,s-16,q.s); q.k=eg[i]; q.b=-kis(b/15*11,-.28,.28)*u; q.dl=q.dr=kapali?1:yum(0,8,q.s)*yum(s,s-10,q.s) }); YOL.push(y); return y }
for(const t of HATLAR){ const y=yolYap(t.ad,6.5,t.n.map(([x,z,h])=>[x,z,h??H(x,z)+.12]),false); y.renk=t.renk; for(const q of y.v) q.y=max(q.y,H(q.x,q.z)+.12) }
for(const y of YOL) for(let i=1;i<y.v.length;i++){ const a=y.v[i-1], b=y.v[i], r=y.w+1; for(let X=floor((min(a.x,b.x)-r)/HUC);X<=floor((max(a.x,b.x)+r)/HUC);X++) for(let Z=floor((min(a.z,b.z)-r)/HUC);Z<=floor((max(a.z,b.z)+r)/HUC);Z++){ const k=an(X,Z); if(!izgara.has(k)) izgara.set(k,[]); izgara.get(k).push([y,i]) } }
const DU=1.5, DH=.7, dudakH=(q,d)=>{ const e=max(0,q-(d-DU))/DU; return DH*e*e }, dudakE=(q,d)=>{ const e=max(0,q-(d-DU))/DU; return 2*DH*e/DU }
const O={}, EN={}
function olc(y,i,x,z,o){ const a=y.v[i-1], b=y.v[i], ux=b.x-a.x, uz=b.z-a.z, l2=ux*ux+uz*uz, t=((x-a.x)*ux+(z-a.z)*uz)/l2; if(!y.kapali&&(t<0&&i===1||t>1&&i===y.v.length-1)) return 0; const q=kis(t,0,1), px=x-a.x-ux*q, pz=z-a.z-uz*q, d2=px*px+pz*pz; if(d2>y.w*y.w) return 0
  let tx=kar(a.tx,b.tx,q), tz=kar(a.tz,b.tz,q); const l=hypot(tx,tz); tx/=l; tz/=l; const u=px*tz-pz*tx, m=(b.y-a.y)/Math.sqrt(l2), bn=kar(a.b,b.b,q), ab=abs(u), d=u>0?kar(a.dr,b.dr,q):kar(a.dl,b.dl,q), yan=bn+sign(u)*d*dudakE(ab,y.w)
  o.d2=d2; o.h=kar(a.y,b.y,q)+bn*u+d*dudakH(ab,y.w); o.u=u; o.tx=tx; o.tz=tz; o.m=m; o.gx=m*tx+yan*tz; o.gz=m*tz-yan*tx; o.k=kar(a.k,b.k,q); o.s=kar(a.s,b.s,q); o.w=y.w; o.ad=y; return 1 }
// x,z noktasında y'nin altındaki en yüksek yol; u: ortadan yana, tx/tz gidiş yönü, m eğim
export function yolBul(x,z,y,haric){ const l=izgara.get(an(floor(x/HUC),floor(z/HUC))); if(!l) return null; let son=null, id=-1, d2=0, h=-1e9; for(const [q,i] of l){ if(q===haric||!olc(q,i,x,z,O)||O.h>y) continue; if(q.id===id?O.d2<d2:O.h>h){ h=O.h; id=q.id; d2=O.d2; son=EN; Object.assign(EN,O) } } return son }
// Yolların birleştiği yerde kenar dudağı açılır
for(const y of YOL) for(const q of y.v) for(const s of [-1,1]) for(const pay of [.4,3]){ const e=yolBul(q.x+q.tz*s*(y.w-pay),q.z-q.tx*s*(y.w-pay),q.y+2.4,y); if(e&&e.h>q.y-3) q[s>0?'dr':'dl']=0 }
for(const y of YOL) for(const k of ['dl','dr']){ const v=y.v.map(q=>q[k]); y.v.forEach((q,i)=>{ let m=1; for(let j=-3;j<=3;j++) m=min(m,v[i+j]??1); q[k]=m }) }
export const BAS=(()=>{ const q=YOL[0].v.reduce((m,v)=>hypot(v.x+306,v.z+213)<hypot(m.x+306,m.z+213)?v:m); return {x:q.x,y:q.y,z:q.z,yaw:Math.atan2(q.tx,q.tz)} })()

// ================= Görüntü
const geo=v=>{ const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(v,3)); g.computeVertexNormals(); return g }
const nok=(y,q,u,e=0)=>{ const x=q.x+q.tz*u, z=q.z-q.tx*u; let h=q.y+q.b*u+(u>0?q.dr:q.dl)*dudakH(abs(u),y.w); if(!y.kapali&&q.f<1){ const r=yolBul(x,z,h+2,y); if(r&&r.ad.kapali&&h<r.h+.3) h=r.h-.5 } return [x,h+e,z] } // sapağın ana yolla üst üste gelen parçası altta kalır
function yolCiz(y,ust,alt,cizgi){ const p=[], w=y.w, U=[-w,-w+.5,-w+1,-w+1.5,-w/3,w/3,w-1.5,w-1,w-.5,w], kes=q=>[...U.map(u=>nok(y,q,u)),nok(y,q,w,-.9),nok(y,q,-w,-.9)]
  const serit=(u0,u1,renk,s0=0,s1=1e9,e=.09)=>{ const v=[]; for(let i=1;i<y.v.length;i++){ const a=y.v[i-1], b=y.v[i]; if(b.s<=s0||a.s>=s1) continue; const A=nok(y,a,u0,e),B=nok(y,a,u1,e),C=nok(y,b,u0,e),D=nok(y,b,u1,e); v.push(...A,...C,...B,...B,...C,...D) } if(v.length) p.push(P(geo(v),renk)) }
  const us=[], yn=[], ort=q=>!y.kapali&&[-w+.2,w-.2].every(u=>yolBul(q.x+q.tz*u,q.z-q.tx*u,q.y+3,y)?.ad.kapali); let o=kes(y.v[0]); for(let i=1;i<y.v.length;i++){ const c=kes(y.v[i]); if(ort(y.v[i])&&ort(y.v[i-1])){ o=c; continue } for(let j=0;j<12;j++){ const k=(j+1)%12; (j<9?us:yn).push(...o[j],...c[j],...o[k],...o[k],...c[j],...c[k]) } o=c } p.push(P(geo(us),ust),P(geo(yn),alt)); if(y.kapali) for(const s of [-1,1]) serit(s<0?-w:w-1.3,s<0?-w+1.3:w,R.sari,0,1e9,.05)
  // orta çizgi ve gidiş okları
  const e=(s,f)=>{ let i=y.v.findIndex(q=>q.s>=s); return i<1?null:f(y.v[i],i) }, son=y.kapali?y.L:y.L-24; for(let s=y.kapali?4:52;s<son;s+=12) serit(-.3,.3,cizgi,s,s+5)
  p.ok=(s,u,b,renk)=>e(s,q=>{ const N=(a,c)=>{ const i=min(y.v.length-1,max(0,y.v.indexOf(q)+round(a/ADIM))), r=y.v[i]; return nok(y,r,u+c,.11) }, v=[]; for(const c of [-1,1]){ const A=N(0,c*b),B=N(b,0),C=N(b+2,0),D=N(2,c*b); v.push(...(c>0?[...A,...D,...B,...B,...D,...C]:[...A,...B,...D,...D,...B,...C])) } p.push(P(geo(v),renk)) })
  p.yaz=()=>{ const m=mesh(p,{canli:true}); odaG.add(m) }; return p }
for(const y of YOL){ const p=yolCiz(y,y.renk,R.mercan,R.mor); for(let k=26;k<y.L-20;k+=52) p.ok(k,0,1.9,R.mor); p.yaz() }
// Yolu taşıyan dev kalemler; altından yol ya da eşya geçiyorsa konmaz. Eşyalar yerleştikten sonra ev.js çağırır.
export function ayaklar(){ const p=[], KR=[R.cam,R.pembe,R.mercan,R.mavi,R.yesil]; let n=0; for(const y of YOL) for(let s=48;s<y.L-40;s+=46){ const q=y.v.find(v=>v.s>=s), h=q.y-.9, r=1.15; const T=H(q.x,q.z); if(h-T<6||cukurS(q.x,q.z)<2) continue; let bos=kenar(q.x,q.z)<-3; for(const [a,b] of [[0,0],[4,0],[-4,0],[0,4],[0,-4]]){ if(yolBul(q.x+a,q.z+b,h-1.5)) bos=false; for(const k of kati){ const X=q.x+a-k.x,Z=q.z+b-k.z; if(abs(X*k.c-Z*k.s)<k.hx&&abs(X*k.s+Z*k.c)<k.hz&&min(k.a,k.b)-(k.ince||99)<h) bos=false } } if(!bos) continue
    const c=KR[n++%5], u=min(5,(h-T)*.3); K(q.x,q.z,2.4,2.4,h-.6,{r:1.2,n:'Kalem'}); p.push(P(sil(r,r,h-T-u,6),c,q.x,T+u+(h-T-u)/2,q.z),P(sil(r,.35,u*.72,6),R.krem,q.x,T+u*.64,q.z),P(sil(.35,.06,u*.28,6),R.mor,q.x,T+u*.14,q.z),P(sil(2.6,1.3,1.1,12),R.mor,q.x,h-.4,q.z)) } odaG.add(mesh(p,{canli:true})) }
