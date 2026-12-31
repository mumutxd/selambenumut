// Katı dünya: görünen modellerin üçgenlerinden çıkarılmış sütunlar. Her yarım birimlik karede [alt, üst] dolu aralıklar durur; gördüğün neyse çarptığın odur.
// Eşya değişince yeniden üretilir: calisma/akis-oyunu/model/isik/kati.txt (oyna.html?kati=1). Rampa, çukur ve kavisli yüzeyler burada yok; onların yüksekliği formülden gelir.
import * as T from 'three'; import {H,KIVRIM} from './arazi.js'; import {YOL} from './yollar.js'
const {min,max,floor,ceil,abs,hypot,round}=Math
export const HUC=.5, X0=-242, Z0=-172, NX=1248, NZ=688, YT=-16, YK=.02
let bas=null, ara=null
export const hazir=()=>!!bas
// ---- Üretim: üçgenleri karelere böler
export function pisir(kok){ const S=new Map(), v=[new T.Vector3(),new T.Vector3(),new T.Vector3()]; kok.updateMatrixWorld(true)
  const koy=(i,j,a,b)=>{ const k=j*NX+i; let l=S.get(k); if(!l) S.set(k,l=[]); for(const q of l) if(a<=q[1]+.3&&b>=q[0]-.3){ q[0]=min(q[0],a); q[1]=max(q[1],b); return } l.push([a,b]) }
  const kes=(P,e,c,s)=>{ const o=[]; for(let i=0;i<P.length;i++){ const a=P[i],b=P[(i+1)%P.length],u=(a[e]-c)*s,w=(b[e]-c)*s; if(u>=0) o.push(a); if(u>=0!==w>=0){ const t=u/(u-w); o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]) } } return o }
  let n=0; kok.traverse(o=>{ if(!o.isMesh||o.userData.golge||o.userData.cam||o.material.colorWrite===false||/^(tavan|su|akan|ray)$/.test(o.material.name)||o.material.isShaderMaterial) return; for(let p=o;p;p=p.parent) if(!p.visible) return
    const g=o.geometry,p=g.attributes.position,ix=g.index,N=ix?ix.count:p.count; for(let t=0;t<N;t+=3){ for(let k=0;k<3;k++) v[k].fromBufferAttribute(p,ix?ix.getX(t+k):t+k).applyMatrix4(o.matrixWorld)
      const [a,b,c]=v, x0=min(a.x,b.x,c.x),x1=max(a.x,b.x,c.x),z0=min(a.z,b.z,c.z),z1=max(a.z,b.z,c.z); if(max(a.y,b.y,c.y)>79&&x1-x0>200) continue; n++
      const P=[[a.x,a.y,a.z],[b.x,b.y,b.z],[c.x,c.y,c.z]]; for(let i=max(0,floor((x0-X0)/HUC));i<=min(NX-1,floor((x1-X0)/HUC));i++){ const xa=X0+i*HUC; let Q=kes(P,0,xa,1); if(Q.length>2) Q=kes(Q,0,xa+HUC,-1); if(Q.length<3) continue
        for(let j=max(0,floor((z0-Z0)/HUC));j<=min(NZ-1,floor((z1-Z0)/HUC));j++){ const za=Z0+j*HUC; let R=kes(Q,2,za,1); if(R.length>2) R=kes(R,2,za+HUC,-1); if(R.length<3) continue; let ya=1e9,yb=-1e9; for(const r of R){ ya=min(ya,r[1]); yb=max(yb,r[1]) } koy(i,j,ya,yb) } } } })
  // formüllü yüzeylerin kendi kabuğunu sil
  const B=[], A=[], dizin=new Uint32Array(NX*NZ+1), O=[]; for(let k=0;k<NX*NZ;k++){ dizin[k]=O.length/2; const l=S.get(k); if(!l) continue; const x=X0+(k%NX+.5)*HUC, z=Z0+(floor(k/NX)+.5)*HUC; let h=H(x,z)+.42; for(const f of KIVRIM) if(f.s(x,z)<.6) h=max(h,f.y(x,z)+(f.n==='maket park'?1.5:.55))
    l.sort((a,b)=>a[0]-b[0]); const m=[]; for(const q of l){ const s=m.at(-1); if(s&&q[0]<=s[1]+.3) s[1]=max(s[1],q[1]); else m.push([...q]) }
    let r=m.filter(q=>q[1]>h).map(q=>[max(q[0],h-.4),q[1]]); for(const y of yolda(x,z)) r=r.flatMap(q=>{ const a=y-1.15,b=y+.5; if(q[1]<=a||q[0]>=b) return [q]; const s=[]; if(q[0]<a-.3) s.push([q[0],a]); if(q[1]>b+.3) s.push([b,q[1]]); return s })
    { const d=[]; for(const q of r.sort((a,b)=>a[0]-b[0])){ const s=d.at(-1); if(s&&q[0]-s[1]<2.6) s[1]=max(s[1],q[1]); else d.push(q) } r=d } // kaykaycının sığmadığı boşluk doludur
    for(const q of r) O.push(max(0,round((q[0]-YT)/YK)),min(65535,round((q[1]-YT)/YK))) } dizin[NX*NZ]=O.length/2
  const say=new Uint8Array(NX*NZ); for(let k=0;k<NX*NZ;k++) say[k]=min(255,dizin[k+1]-dizin[k]); const w=new Uint16Array(O), out=new Uint8Array(4+say.length+w.byteLength); new Uint32Array(out.buffer,0,1)[0]=O.length/2; out.set(say,4); out.set(new Uint8Array(w.buffer),4+say.length); window.KATI_BILGI={ucgen:n,aralik:O.length/2,sutun:S.size}; return out }
const yolda=(x,z)=>{ const o=[]; for(const y of YOL){ let en=1e9,h=0; for(let i=1;i<y.v.length;i++){ const a=y.v[i-1],b=y.v[i]; if(abs(a.x-x)>12&&abs(b.x-x)>12) continue; const ux=b.x-a.x,uz=b.z-a.z,l=ux*ux+uz*uz||1e-9,t0=((x-a.x)*ux+(z-a.z)*uz)/l,t=max(0,min(1,t0)); if(max(-t0,t0-1)*Math.sqrt(l)>.5) continue; const d=hypot(x-a.x-ux*t,z-a.z-uz*t); if(d<=y.w+.7) { const q=a.y+(b.y-a.y)*t; if(!o.some(k=>abs(k-q)<.4)) o.push(q) } } } return o }
export function yukle(buf){ const n=new Uint32Array(buf,0,1)[0], N=NX*NZ, say=new Uint8Array(buf,4,N); ara=new Uint16Array(buf.slice(4+N),0,n*2); bas=new Uint32Array(N+1); for(let k=0;k<N;k++) bas[k+1]=bas[k]+say[k] }
// ---- Sorgular
const kare=(x,z)=>{ const i=floor((x-X0)/HUC),j=floor((z-Z0)/HUC); return i<0||j<0||i>=NX||j>=NZ?-1:j*NX+i }
// (x,z) sütununda tavan y'ye kadar en yüksek üst yüzey
const ham=(x,z,y)=>{ const k=kare(x,z); if(k<0) return -1e9; const t=(y-YT)/YK; let h=-1; for(let q=bas[k];q<bas[k+1];q++) if(ara[q*2+1]<=t) h=max(h,ara[q*2+1]); return h<0?-1e9:h*YK+YT }
// köşe kareleri arasında yumuşatılır: eğik yüzeyde basamak hissi olmaz, kenarda uydurma eğim çıkmaz
export function ust(x,z,y){ const h=ham(x,z,y); if(h<-1e8) return h; const u=(x-X0)/HUC-.5,w=(z-Z0)/HUC-.5,i=floor(u),j=floor(w),a=u-i,b=w-j; let s=0; for(const [I,J,g] of [[0,0,(1-a)*(1-b)],[1,0,a*(1-b)],[0,1,(1-a)*b],[1,1,a*b]]){ const q=ham(X0+(i+I+.5)*HUC,Z0+(j+J+.5)*HUC,y+.3); s+=(abs(q-h)<.5?q:h)*g } return s }
// y'nin üstündeki ilk alt yüzey (tavan)
export function tavan(x,z,y,r=0){ let m=1e9; for(let i=floor((x-r-X0)/HUC);i<=floor((x+r-X0)/HUC);i++) for(let j=floor((z-r-Z0)/HUC);j<=floor((z+r-Z0)/HUC);j++){ if(i<0||j<0||i>=NX||j>=NZ) continue; const k=j*NX+i,t=(y-YT)/YK; for(let q=bas[k];q<bas[k+1];q++) if(ara[q*2+1]>t){ m=min(m,max(ara[q*2],t)) } } return m>=1e9?1e9:m*YK+YT }
export function dolu(x,y,z,r=0){ const a=(y-r-YT)/YK,b=(y+r-YT)/YK; for(let i=floor((x-r-X0)/HUC);i<=floor((x+r-X0)/HUC);i++) for(let j=floor((z-r-Z0)/HUC);j<=floor((z+r-Z0)/HUC);j++){ if(i<0||j<0||i>=NX||j>=NZ) continue; const k=j*NX+i; for(let q=bas[k];q<bas[k+1];q++) if(ara[q*2]<b&&ara[q*2+1]>a) return true } return false }
// Silindir gövde: yarıçap r, ayak y0 (eğimle birlikte yükselir), baş y1. En derin girişi ve itme yönünü verir
export const IT={p:0,nx:0,nz:0,y:0}
export function itme(x,z,y0,y1,r,gx=0,gz=0){ let sx=0,sz=0,p=0,ust=-1e9; const b=(y1-YT)/YK; for(let i=max(0,floor((x-r-X0)/HUC));i<=min(NX-1,floor((x+r-X0)/HUC));i++) for(let j=max(0,floor((z-r-Z0)/HUC));j<=min(NZ-1,floor((z+r-Z0)/HUC));j++){ const k=j*NX+i; if(bas[k]===bas[k+1]) continue
    const cx=X0+i*HUC,cz=Z0+j*HUC, qx=max(cx,min(cx+HUC,x)), qz=max(cz,min(cz+HUC,z)); let ux=x-qx,uz=z-qz,d=hypot(ux,uz); if(d>=r) continue; const a=(y0+max(0,gx*(cx+.25-x)+gz*(cz+.25-z))-YT)/YK; let var_=0; for(let q=bas[k];q<bas[k+1];q++) if(ara[q*2]<b&&ara[q*2+1]>a){ var_=1; ust=max(ust,ara[q*2+1]*YK+YT) } if(!var_) continue
    if(d<1e-4){ ux=x-cx-.25; uz=z-cz-.25; d=hypot(ux,uz)||1; sx+=ux/d*r; sz+=uz/d*r; p=max(p,r*.6); continue } const w=(r-d); sx+=ux/d*w; sz+=uz/d*w; p=max(p,w) }
  if(!p) return null; const l=hypot(sx,sz); IT.p=p; IT.y=ust; if(l<1e-4) return {...IT,nx:0,nz:0}; IT.nx=sx/l; IT.nz=sz/l; return IT }
