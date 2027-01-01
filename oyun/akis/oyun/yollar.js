// Karton yollar ve kayma demirleri: haritadaki rotalardan (evler.js) çıkar, görüntüyü maket.js çizer
import * as T from 'three'; import {HARITA,DEMIR} from '../harita.js'; import {yol} from '../hesap.js'; import {KAT,T1} from '../kat.js'
const {hypot,min,max,abs,floor}=Math, kis=(x,a,b)=>max(a,min(b,x)), kar=(a,b,t)=>a+(b-a)*t
const HUC=8, izgara=new Map(), an=(i,j)=>i*4096+j
// demir: noktaların içinden geçen eğri, küçük düz parçalara bölünüp uç uca bağlanır
export const EGRI=DEMIR.map(d=>{ const c=new T.CatmullRomCurve3(d.p.map(q=>new T.Vector3(...q)),false,'centripetal'), n=d.p.length<3?1:Math.ceil(c.getLength()/5); return {d,c,n,P:c.getSpacedPoints(n)} })
for(const R of HARITA) R.p=R.p.flatMap(q=>{ if(q[4]!=='yok') return [q]; const P=EGRI.find(e=>e.d.ad===(R.demir||R.p.demir||e.d.ad)&&hypot(e.P[0].x-q[0],e.P[0].z-q[2])<4)?.P; return P?P.map(v=>[v.x,v.y,v.z,'g']):[q] })
export const ROTA=HARITA.map(R=>({R,Y:yol(R)})), YOL=[], RAYLAR=[]
for(const {d,P} of EGRI){ let once=null; for(let i=1;i<P.length;i++){ const a=P[i-1],b=P[i],r={a:[a.x,a.y,a.z],b:[b.x,b.y,b.z],n:d.ad,...(P.length>2?{zin:1}:{})}; if(once){ once.ileri=r; r.geri=once } RAYLAR.push(r); once=r } }
for(const {R,Y} of ROTA) for(let i=0;i<Y.length-1;){ const t=Y[i].t; let j=i; while(j<Y.length-1&&Y[j].t===t) j++
  if(t==='r'||t==='d'){ let P=Y.slice(i,j+1); if(t==='d'){ const a=R.p[Y[i].i],b=R.p[Y[i].i+1]; P=Array.from({length:13},(_,k)=>({x:kar(a[0],b[0],k/12),y:a[1],z:kar(a[2],b[2],k/12)})) }
    const y={ad:R.ad,w:R.w||(R.p[Y[i].i][4]!=='tahta'?8:6.5),m:R.p[Y[i].i][4],v:[],id:YOL.length,yol:1,kapali:false}; let s=0; P.forEach((p,k)=>{ const a=P[max(0,k-1)],b=P[min(P.length-1,k+1)],l=hypot(b.x-a.x,b.z-a.z)||1; if(k) s+=hypot(p.x-P[k-1].x,p.z-P[k-1].z); y.v.push({x:p.x,y:p.y+.05,z:p.z,tx:(b.x-a.x)/l,tz:(b.z-a.z)/l,s}) }); y.L=s
    y.v.forEach((q,k)=>{ const a=y.v[max(0,k-4)],b=y.v[min(y.v.length-1,k+4)],d=b.s-a.s; q.k=d>0?kis((b.tx*a.tz-b.tz*a.tx)/d,-.09,.09):0 }); YOL.push(y) }
  i=j }
for(const y of YOL) for(let i=1;i<y.v.length;i++){ const a=y.v[i-1],b=y.v[i],r=y.w+1; for(let X=floor((min(a.x,b.x)-r)/HUC);X<=floor((max(a.x,b.x)+r)/HUC);X++) for(let Z=floor((min(a.z,b.z)-r)/HUC);Z<=floor((max(a.z,b.z)+r)/HUC);Z++){ const k=an(X,Z); if(!izgara.has(k)) izgara.set(k,[]); izgara.get(k).push([y,i]) } }
const O={}, EN={}
function olc(y,i,x,z,o){ const a=y.v[i-1],b=y.v[i],ux=b.x-a.x,uz=b.z-a.z,l2=ux*ux+uz*uz; if(l2<1e-8) return 0; const t=((x-a.x)*ux+(z-a.z)*uz)/l2; if(t<0&&i===1||t>1&&i===y.v.length-1||max(-t,t-1)*Math.sqrt(l2)>.6) return 0; const q=kis(t,0,1),px=x-a.x-ux*q,pz=z-a.z-uz*q,d2=px*px+pz*pz; if(d2>y.w*y.w) return 0
  let tx=kar(a.tx,b.tx,q),tz=kar(a.tz,b.tz,q); const l=hypot(tx,tz)||1; tx/=l; tz/=l; const m=(b.y-a.y)/Math.sqrt(l2); o.d2=d2; o.h=kar(a.y,b.y,q); o.u=px*tz-pz*tx; o.tx=tx; o.tz=tz; o.m=m; o.gx=m*tx; o.gz=m*tz; o.k=kar(a.k,b.k,q); o.s=kar(a.s,b.s,q); o.w=y.w; o.ad=y; return 1 }
export function yolBul(x,z,y,haric){ const l=izgara.get(an(floor(x/HUC),floor(z/HUC))); if(!l) return null; let son=null,id=-1,d2=0,h=-1e9; for(const [q,i] of l){ if(q===haric||!olc(q,i,x,z,O)||O.h>y) continue; if(q.id===id&&abs(O.h-h)<4?O.d2<d2:O.h>h){ h=O.h; id=q.id; d2=O.d2; son=EN; Object.assign(EN,O) } } return son }
// Başlangıç yerleri: her rotanın başı
export const YERLER=ROTA.map(({R,Y})=>({ad:R.ad,x:Y[0].x,y:Y[0].y,z:Y[0].z,yaw:Math.atan2(Y[4].x-Y[0].x,Y[4].z-Y[0].z)}))
export const BAS=KAT?{ad:'Birinci teras',x:-112,y:T1,z:-236,yaw:0}:YERLER[0] // yüksek ve ferah başlangıç
