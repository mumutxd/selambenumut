// Yeni evi (maket.js) oyunun sahnesine kurar, çarpma listesini verir ve pişmiş ışıktan sonra parçaları birleştirir
import * as T from 'three'; import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'; import {KIVRIM} from './arazi.js'; import {RAYLAR} from './yollar.js'; import * as FZ from './fizik.js'
const ATLA=/^(kitap|kulp|bant|kayma demiri|musluk)$/
export async function evKur(o){ window.AKIS_EV=o; await import('../maket.js'); const MK=window.MK, kati=[]
  for(const [x0,x1,y0,y1,z0,z1,ad] of MK.kutular()){ if(ATLA.test(ad)||y1-y0<.25) continue; kati.push({egri:0,y0,r:0,rd:0,x:(x0+x1)/2,z:(z0+z1)/2,hx:(x1-x0)/2,hz:(z1-z0)/2,a:y1,b:y1,s:0,c:1,ince:y0>.6||y0<-5?y1-y0:0,zipla:/minder|şilte|yastık/.test(ad)?.32:0,n:ad}) }
  kati.push({egri:0,y0:-12,r:13,rd:0,x:-20,z:70,hx:13,hz:13,a:-10.6,b:-10.6,s:0,c:1,ince:0,zipla:0,n:'fırlatma pisti'})
  kati.push({egri:0,y0:0,r:0,rd:0,x:-70,z:-168.6,hx:24,hz:1.6,a:22.1,b:22.1,s:0,c:1,ince:0,zipla:0,n:'evye arkası'}) // dar boşlukta takılmasın
  for(const f of KIVRIM) kati.push({f,x:(f.x0+f.x1)/2,z:(f.z0+f.z1)/2,hx:(f.x1-f.x0)/2,hz:(f.z1-f.z0)/2,s:0,c:1,ince:0,zipla:0,rd:0,n:f.n})
  const kedi=kati.filter(k=>/^kedi/.test(k.n)); for(const k of kedi) kati.splice(kati.indexOf(k),1)
  const HU=16, iz=new Map(), an=(i,j)=>i*4096+j, bos=[]; for(const k of kati) for(let i=Math.floor((k.x-k.hx-2)/HU);i<=Math.floor((k.x+k.hx+2)/HU);i++) for(let j=Math.floor((k.z-k.hz-2)/HU);j<=Math.floor((k.z+k.hz+2)/HU);j++){ const q=an(i,j); iz.has(q)||iz.set(q,[]); iz.get(q).push(k) }
  const eg=new Map(); for(const [k,l] of iz){ const f=l.filter(q=>q.f); if(f.length) eg.set(k,f) }
  while(!window.ISIK_TAMAM) await new Promise(r=>setTimeout(r,50))
  if(new URLSearchParams(location.search).get('kati')) { window.KATI=FZ.pisir(MK.G()); FZ.yukle(window.KATI.buffer) } else FZ.yukle(await new Response((await fetch('isik/kati.bin.gz?'+(window.PISV||1))).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
  birlestir(MK); const egr=(x,z)=>eg.get(an(Math.floor(x/HU),Math.floor(z/HU)))||bos, dur=(x,z)=>iz.get(an(Math.floor(x/HU),Math.floor(z/HU)))||bos
  return {kati,kedi,model:window.KEDI,raylar:RAYLAR,dur,egriler:(x,z)=>egr(x,z),ad:(x,z,h)=>{ let m=null,e=3; for(const k of dur(x,z)) if(!k.f&&Math.abs(x-k.x)<k.hx+1&&Math.abs(z-k.z)<k.hz+1&&Math.abs(k.a-h)<e){ e=Math.abs(k.a-h); m=k } return m },yakin:(x,z)=>{ const k=kedi[kedi.length-1], l=egr(x,z); return k&&Math.abs(x-k.x)<17&&Math.abs(z-k.z)<17?l.concat(kedi):l },kare:t=>{ MK.tv(t); MK.ISIK.kare(true) }} }
// aynı malzemeli parçalar 160 birimlik bölgelerde tek çizime iner
function birlestir(MK){ const B=new Map(), v=new T.Vector3(); let n=0; for(const q of MK.ISIK.L()){ if(q.z) continue; const o=q.o,g=o.geometry; let gor=true; for(let p=o;p;p=p.parent) if(!p.visible) gor=false; if(!gor) continue; o.updateWorldMatrix(true,false); g.computeBoundingSphere(); v.copy(g.boundingSphere.center).applyMatrix4(o.matrixWorld); const a=Object.keys(g.attributes).sort().join(), k=[o.material.uuid,o.castShadow,a,Math.floor(v.x/160),Math.floor(v.z/160)].join('|'); (B.get(k)||B.set(k,[]).get(k)).push(o); n++ }
  let c=0; for(const L of B.values()){ c++; if(L.length<2) continue; const g=mergeGeometries(L.map(o=>o.geometry.clone().applyMatrix4(o.matrixWorld))); if(!g){ console.warn('birleşmedi',L[0].material.name); continue } const m=new T.Mesh(g,L[0].material); m.castShadow=L[0].castShadow; m.receiveShadow=true; MK.sah.add(m); for(const o of L) o.removeFromParent() }
  window.BIRLESIK=[n,c]; MK.sah.traverse(o=>{ if(o.isMesh&&!o.isSkinnedMesh){ o.updateMatrixWorld() } }) }
