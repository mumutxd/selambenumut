// Efektler: yerde halka, ışınlar ve en yakın işi açan kuyruklu yıldızlar. Hepsi geçici.
import * as T from 'three'
import {H} from './arazi.js'
import {sahne,R} from './oda.js'
const {sin,cos,PI,max,min,hypot,random}=Math, az=matchMedia('(prefers-reduced-motion:reduce)').matches
const duz=(c,ek={})=>new T.MeshBasicMaterial({color:c,side:T.DoubleSide,...ek}), RK=[R.sari,R.pembe,R.cam,R.mercan].map(c=>new T.Color(c))
// Işınlar ve kuyruklu yıldızlar tek örgü ailesinde
const M=new T.Matrix4(), Q=new T.Quaternion(), V=new T.Vector3(), W=new T.Vector3(), S=new T.Vector3(), UST=new T.Vector3(0,1,0), YOK=new T.Matrix4().makeScale(0,0,0)
const KU=8, KK=12, kuy=new T.InstancedMesh(new T.SphereGeometry(.5,10,8),duz('#fff'),KU*KK), kv=Array.from({length:KU},()=>null); kuy.frustumCulled=false; for(let i=0;i<KU*KK;i++){ kuy.setMatrixAt(i,YOK); kuy.setColorAt(i,RK[i%KK?1+i%3:0]) } sahne.add(kuy)
export function gonder(a,b,bitti,gec=0){ const i=kv.findIndex(k=>!k); if(i<0) return bitti(); const d=hypot(b.x-a.x,b.z-a.z); kv[i]={a,b,bitti,t:-gec,s:.42+min(.6,d*.007),yk:3+d*.16} }
export function temizle(){ kv.fill(null) }
const cik=q=>1-(1-q)**3
export function efektAdim(dt){ let v=0; for(let i=0;i<KU;i++){ const k=kv[i]; if(!k) continue; v=1; k.t+=dt; const p=k.t/k.s; for(let j=0;j<KK;j++){ const q=p-j*.028; if(p>=1||q<0||q>1){ kuy.setMatrixAt(i*KK+j,YOK); continue } const e=q*q*(3-2*q), s=(1-j/KK)*(.9+.2*sin(p*40)); kuy.setMatrixAt(i*KK+j,M.compose(W.set(k.a.x+(k.b.x-k.a.x)*e,k.a.y+(k.b.y-k.a.y)*e+sin(q*PI)*k.yk,k.a.z+(k.b.z-k.a.z)*e),Q.identity(),S.setScalar(s))) } if(p>=1){ kv[i]=null; k.bitti() } } if(v) kuy.instanceMatrix.needsUpdate=true; kuy.visible=!!v }
