// Efektler: yerde halka, ışınlar ve en yakın işi açan kuyruklu yıldızlar. Hepsi geçici.
import * as T from 'three'
import {H} from './arazi.js'
import {sahne,R} from './oda.js'
const {sin,cos,PI,max,min,hypot,random}=Math, az=matchMedia('(prefers-reduced-motion:reduce)').matches
const duz=(c,ek={})=>new T.MeshBasicMaterial({color:c,side:T.DoubleSide,...ek}), RK=[R.sari,R.pembe,R.cam,R.mercan].map(c=>new T.Color(c))
// Halkalar: araziye oturur
const N=64, halkalar=Array.from({length:12},()=>{ const g=new T.BufferGeometry(), p=new Float32Array((N+1)*6), ix=[]; for(let i=0;i<N;i++){ const q=i*2; ix.push(q,q+1,q+2,q+2,q+1,q+3) } g.setAttribute('position',new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage)); g.setIndex(ix); const m=new T.Mesh(g,duz('#fff',{depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6})); m.frustumCulled=false; m.visible=false; m.renderOrder=1.2; sahne.add(m); return {m,p,t:9,s:1} }); let hi=0
function halka(x,y,z,r,s,kal,renk,gec=0,duzY=false){ return; const h=halkalar[hi]; hi=(hi+1)%12; Object.assign(h,{x,y,z,r,s,kal,t:-gec,duzY:duzY||y-H(x,z)>.9}); h.m.material.color.set(renk) }
// Işınlar ve kuyruklu yıldızlar tek örgü ailesinde
const M=new T.Matrix4(), Q=new T.Quaternion(), V=new T.Vector3(), W=new T.Vector3(), S=new T.Vector3(), UST=new T.Vector3(0,1,0), YOK=new T.Matrix4().makeScale(0,0,0)
const IN=72, isin=new T.InstancedMesh(new T.ConeGeometry(.13,1,5),duz('#fff'),IN), iv=Array.from({length:IN},()=>({t:9})); let ii=0; isin.frustumCulled=false; for(let i=0;i<IN;i++){ isin.setMatrixAt(i,YOK); isin.setColorAt(i,RK[0]) } sahne.add(isin)
let KX=0,KZ=0; function isinlar(x,y,z,n,g){ return; const l=hypot(KX-x,KZ-z)||1; for(let k=0;k<n;k++){ const a=random()*PI*2, e=.12+random()*.9; if(l<14&&(cos(a)*(KX-x)+sin(a)*(KZ-z))/l>.35) continue; // kameraya doğru ışın yok
    iv[ii]={t:-random()*.05,x,y,z,dx:cos(a)*cos(e),dy:sin(e),dz:sin(a)*cos(e),g:g*(.6+random()*.7),b:.7+random()*.8}; isin.setColorAt(ii,RK[k%4]); ii=(ii+1)%IN } isin.instanceColor.needsUpdate=true }
const KU=8, KK=12, kuy=new T.InstancedMesh(new T.SphereGeometry(.5,10,8),duz('#fff'),KU*KK), kv=Array.from({length:KU},()=>null); kuy.frustumCulled=false; for(let i=0;i<KU*KK;i++){ kuy.setMatrixAt(i,YOK); kuy.setColorAt(i,RK[i%KK?1+i%3:0]) } sahne.add(kuy)
export function gonder(a,b,bitti,gec=0){ const i=kv.findIndex(k=>!k); if(i<0) return bitti(); const d=hypot(b.x-a.x,b.z-a.z); kv[i]={a,b,bitti,t:-gec,s:.42+min(.6,d*.007),yk:3+d*.16} }
export const acilis=(x,y,z,b)=>{ halka(x,y,z,8*b,.6,.14,R.sari); halka(x,y,z,6*b,.6,.1,R.pembe,.08); isinlar(x,y+1.5,z,26,7*b) }
export const minik=(x,y,z)=>{ halka(x,y+.3,z,2.1,.3,.16,R.sari,0,true); isinlar(x,y+.4,z,6,2.6) }
export function temizle(){ for(const h of halkalar) h.t=9; for(const q of iv) q.t=9; kv.fill(null) }
const cik=q=>1-(1-q)**3
export function efektAdim(dt,kam){ KX=kam.position.x; KZ=kam.position.z;
  for(const h of halkalar){ h.t+=dt; const q=h.t/h.s; if(q<0||q>=1){ h.m.visible=false; continue } h.m.visible=true; const r=h.r*cik(q), k=h.r*h.kal*(1-q)**1.4, a=max(0,r-k); for(let i=0;i<=N;i++){ const c=cos(i/N*PI*2), s=sin(i/N*PI*2); for(let j=0;j<2;j++){ const u=j?r:a, X=h.x+c*u, Z=h.z+s*u, o=(i*2+j)*3; h.p[o]=X; h.p[o+1]=(h.duzY?h.y:H(X,Z))+.16; h.p[o+2]=Z } } h.m.geometry.attributes.position.needsUpdate=true }
  let v=0; for(let i=0;i<IN;i++){ const q=iv[i]; if(q.bit) continue; q.t+=dt; const p=q.t/.46; if(p>=1){ q.bit=1; isin.setMatrixAt(i,YOK); v=1; continue } if(p<0) continue; const e=cik(p); V.set(q.dx,q.dy,q.dz); Q.setFromUnitVectors(UST,V); W.set(q.x,q.y,q.z).addScaledVector(V,.8+q.g*e); isin.setMatrixAt(i,M.compose(W,Q,S.set(q.b*(1-p),q.b*q.g*.32*(1-p),q.b*(1-p)))); v=1 } if(v) isin.instanceMatrix.needsUpdate=true
  v=0; for(let i=0;i<KU;i++){ const k=kv[i]; if(!k) continue; v=1; k.t+=dt; const p=k.t/k.s; for(let j=0;j<KK;j++){ const q=p-j*.028; if(p>=1||q<0||q>1){ kuy.setMatrixAt(i*KK+j,YOK); continue } const e=q*q*(3-2*q), s=(1-j/KK)*(.9+.2*sin(p*40)); kuy.setMatrixAt(i*KK+j,M.compose(W.set(k.a.x+(k.b.x-k.a.x)*e,k.a.y+(k.b.y-k.a.y)*e+sin(q*PI)*k.yk,k.a.z+(k.b.z-k.a.z)*e),Q.identity(),S.setScalar(s))) } if(p>=1){ kv[i]=null; k.bitti() } } if(v) kuy.instanceMatrix.needsUpdate=true }
