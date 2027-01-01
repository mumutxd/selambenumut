// Yeni evi (../dunya.js) oyunun sahnesine kurar ve çarpma listesini verir
import * as T from 'three'; import {ESYA,MANTAR,HIZ} from '../harita.js'; import {H} from './arazi.js'; import {RAYLAR} from './yollar.js'; import {dunyaKur} from '../dunya.js'; import * as FZ from './fizik.js'; import {K2} from '../tema.js'; import {KAT,KATLAR} from '../kat.js'; const {abs}=Math
export async function evKur(o){ const hafif=matchMedia('(pointer:coarse)').matches, W=await dunyaKur({...o,hafif}), kati=[]
  const kt=(n,x,z,hx,hz,a,b,zipla=0)=>{ const k={egri:0,y0:a,r:0,rd:0,x,z,hx,hz,a:b,b,s:0,c:1,ince:a>.6?b-a:0,zipla,n}; kati.push(k); return k }
  for(const [ad,x,z,w,d,a,b] of ESYA) kt(ad,x,z,w/2,d/2,a,b,/minder/.test(ad)?.32:0)
  for(const [x,z,r,y] of MANTAR){ const y0=H(x,z); kt('mantar',x,z,r,r,y0,y0+y,.95) }
  // eşyanın gövdesi görünen modelden pişer (fizik.js); buradaki kutular yalnız adını ve yaylanmasını bilir
  const K=.6, kx=-262, kz=-20, kedi=[]; { const b=kati.length; for(const e of[-1,1]){ kt('kedi ön bacağı',kx+e*7.6*K,kz+9.2*K,2.6*K,3.5*K,0,9*K); kt('kedi arka bacağı',kx+e*8*K,kz-12*K,2.3*K,3.5*K,0,9*K) } kt('kedi gövdesi',kx,kz,7*K,17*K,9.3*K,22.3*K); kedi.push(...kati.splice(b)) }
  const HU=16, iz=new Map(), an=(i,j)=>i*4096+j, bos=[]; for(const k of kati) for(let i=Math.floor((k.x-k.hx-2)/HU);i<=Math.floor((k.x+k.hx+2)/HU);i++) for(let j=Math.floor((k.z-k.hz-2)/HU);j<=Math.floor((k.z+k.hz+2)/HU);j++){ const q=an(i,j); iz.has(q)||iz.set(q,[]); iz.get(q).push(k) }
  if(new URLSearchParams(location.search).get('kati')){ window.KATI=FZ.pisir(W.G); FZ.yukle(window.KATI.buffer) } else FZ.yukle(await new Response((await fetch((K2?`isik/kati-k2${KAT?'-kat':''}.bin.gz?`:'isik/kati.bin.gz?')+(window.PISV||1))).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
  const katIz=new Map(); { const L=[...KATLAR,...kedi]; for(const k of L) for(let i=Math.floor((k.x-k.hx-18)/HU);i<=Math.floor((k.x+k.hx+18)/HU);i++) for(let j=Math.floor((k.z-k.hz-18)/HU);j<=Math.floor((k.z+k.hz+18)/HU);j++){ if(!KATLAR.includes(k)||Math.max(Math.abs(i*HU+8-k.x)-k.hx,Math.abs(j*HU+8-k.z)-k.hz)<11){ const q=an(i,j); katIz.has(q)||katIz.set(q,[]); katIz.get(q).push(k) } } }
  const dur=(x,z)=>iz.get(an(Math.floor(x/HU),Math.floor(z/HU)))||bos
  // hız şeridi: üstündeysen yönünü verir
  const hiz=HIZ.map(([x,z,der,L,ky])=>({x,z,ky,s:Math.sin(der*Math.PI/180),c:Math.cos(der*Math.PI/180),L}))
  return {G:W.G,kati,kedi,model:W.kedi,raylar:RAYLAR,dur,egriler:()=>bos,hiz:(x,z,y)=>hiz.find(q=>{ if(abs(y-(q.ky??H(x,z)))>1) return false; const X=x-q.x,Z=z-q.z; return Math.abs(X*q.c-Z*q.s)<5&&Math.abs(X*q.s+Z*q.c)<q.L/2 }),
    ad:(x,z,h)=>{ let m=null,e=3; for(const k of dur(x,z)) if(Math.abs(x-k.x)<k.hx+1&&Math.abs(z-k.z)<k.hz+1&&Math.abs(k.a-h)<e){ e=Math.abs(k.a-h); m=k } return m },yakin:KAT?(x,z)=>katIz.get(an(Math.floor(x/HU),Math.floor(z/HU)))||bos:(x,z)=>{ const k=kedi[kedi.length-1]; return Math.abs(x-k.x)<17&&Math.abs(z-k.z)<17?kedi:bos },kare:W.kare} }
