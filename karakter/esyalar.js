// Raftaki eşyalar. Hepsi basit geometri: renkler köşelere boyanır, parçalar tek modele birleşir.
import * as THREE from 'three'
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { kontur } from './ortak.js'
const boya=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9})
const cizgi=kontur({burul:{value:0}},undefined,.016)
const M=new THREE.Matrix4(), Q=new THREE.Quaternion(), E3=new THREE.Euler()
function esya(parcalar){
  const ic=[], dis=[]
  for(const [geo,renk,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1] of parcalar){
    M.compose(new THREE.Vector3(x,y,z),Q.setFromEuler(E3.set(rx,ry,rz)),new THREE.Vector3(sx,sy,sz))
    const h=geo.clone().applyMatrix4(M), g=h.index?h.toNonIndexed():h; g.deleteAttribute('uv')
    const c=new THREE.Color(renk), n=g.attributes.position.count, r=new Float32Array(n*3)
    for(let i=0;i<n;i++) c.toArray(r,i*3)
    g.setAttribute('color',new THREE.BufferAttribute(r,3)); ic.push(g)
    const k=new THREE.BufferGeometry(); k.setAttribute('position',g.attributes.position.clone())
    const d=mergeVertices(k,1e-3); d.computeVertexNormals(); dis.push(d)
  }
  const grup=new THREE.Group()
  grup.add(new THREE.Mesh(mergeGeometries(ic),boya),new THREE.Mesh(mergeGeometries(dis),cizgi))
  return grup
}
const kutu=(w,h,d)=>new THREE.BoxGeometry(w,h,d)
const silindir=(a,b,h,n=24)=>new THREE.CylinderGeometry(a,b,h,n)
const kure=(r,w=20,h=14)=>new THREE.SphereGeometry(r,w,h)
const KAGIT='#e9d9ec', ERIK='#7b3a8c', LEYLAK='#a98bd6', YESIL='#3f9f86', KOYU='#4d1f5c', KIL='#b9a0d8', MERCAN='#d9826f', MAVI='#6fb4cf', HARDAL='#d8cf4a', AHSAP='#b98a5c'

export const ESYALAR={
  kitaplar(){
    const p=[]; let x=-.56
    for(const [w,h,r,b] of [[.19,1.62,ERIK,KAGIT],[.13,1.4,KAGIT,MERCAN],[.23,1.74,MAVI,KOYU],[.15,1.5,HARDAL,KOYU],[.17,1.6,LEYLAK,KAGIT]]){
      p.push([kutu(w,h,.8),r,x+w/2,h/2],[kutu(w*.98,.07,.02),b,x+w/2,h*.8,.405],[kutu(w*.98,.07,.02),b,x+w/2,h*.16,.405]); x+=w+.012
    }
    const a=.17, h=1.46, w=.15
    p.push([kutu(w,h,.78),MERCAN,x+.02+Math.sin(a)*h/2+w/2,Math.cos(a)*h/2+.012,0,0,0,a*1])
    return esya(p)
  },
  bitki(){
    const p=[[silindir(.3,.22,.42),MERCAN,0,.21],[silindir(.33,.33,.1),MERCAN,0,.42],[silindir(.27,.27,.04),KOYU,0,.475]]
    for(let i=0;i<9;i++){
      const a=i*2.4, y=i<5?.42:.16, u=i<5?.42:.56
      const v=new THREE.Vector3(Math.sin(a)*Math.sin(y),Math.cos(y),Math.cos(a)*Math.sin(y))
      E3.setFromQuaternion(Q.setFromUnitVectors(new THREE.Vector3(0,1,0),v))
      p.push([kure(1,12,10),i%3?YESIL:'#58b795',v.x*u,.46+v.y*u,v.z*u,E3.x,E3.y,E3.z,.13,u,.05])
    }
    return esya(p)
  },
  cerceve(){
    const g=esya([[kutu(.98,1.16,.07),HARDAL,0,.58],[kutu(.12,.8,.05),AHSAP,0,.38,-.26,.42]])
    const c=document.createElement('canvas'); c.width=344; c.height=408; const k=c.getContext('2d')
    k.fillStyle='#72c9d8'; k.fillRect(0,0,344,408)
    const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4
    const img=new Image(); img.onload=()=>{ k.drawImage(img,12,44,320,320); t.needsUpdate=true; dispatchEvent(new Event('esya-hazir')) }; img.src=new URL('../assets/normal.webp',import.meta.url)
    const r=new THREE.Mesh(new THREE.PlaneGeometry(.8,.96),new THREE.MeshBasicMaterial({map:t})); r.position.set(0,.58,.04)
    const ic=new THREE.Group(); ic.add(...g.children,r); ic.rotation.x=-.13; g.add(ic); return g
  },
  fircalar(){
    const p=[[silindir(.25,.22,.56),KAGIT,-.06,.28],[silindir(.257,.247,.1),ERIK,-.06,.33],[silindir(.21,.21,.02),KOYU,-.06,.56]]
    ;[[-.13,.05,.16,MAVI],[.02,.08,-.05,AHSAP],[.13,-.02,-.2,HARDAL],[-.03,-.1,.05,MERCAN]].forEach(([x,z,e,r],i)=>{
      const u=.98+i*.07, sx=-.06+x-Math.sin(e)*u/2, sy=.3+Math.cos(e)*u/2, ux=-.06+x-Math.sin(e)*u, uy=.3+Math.cos(e)*u
      p.push([silindir(.03,.03,u,10),r,sx,sy,z,0,0,e],[silindir(.045,.036,.1,10),KAGIT,ux,uy,z,0,0,e],[new THREE.ConeGeometry(.05,.2,10),KOYU,ux-Math.sin(e)*.13,uy+Math.cos(e)*.13,z,0,0,e])
    })
    // Yarım kalmış kil top ve modelaj kalemi
    p.push([new THREE.IcosahedronGeometry(.21,1),KIL,.35,.17,.2,.3,.5,0,1.1,.84,1])
    return esya(p)
  },
  spreyler(){
    const p=[]
    ;[[-.32,.02,MERCAN,0],[.02,-.14,MAVI,.1],[.33,.08,LEYLAK,-.04]].forEach(([x,z,r,h])=>{
      const y=.86+h
      p.push([silindir(.155,.155,y),r,x,y/2,z],[silindir(.158,.158,.2),KAGIT,x,y*.48,z],[silindir(.08,.155,.1),KAGIT,x,y+.05,z],[silindir(.075,.085,.17,16),KOYU,x,y+.18,z])
    })
    return esya(p)
  },
  yigin(){
    return esya([[kutu(1.12,.17,.76),ERIK,0,.085,0,0,.05],[kutu(1,.13,.7),KAGIT,.03,.24,0,0,-.08],[kutu(1.06,.2,.72),MAVI,-.02,.41,0,0,.03],
      [silindir(.2,.15,.25),HARDAL,.08,.635],[new THREE.CapsuleGeometry(.155,.4,8,14),YESIL,.08,1.08],
      [new THREE.CapsuleGeometry(.065,.14,6,10),YESIL,.29,1.05,0,0,0,-1.2],[new THREE.CapsuleGeometry(.065,.17,6,10),YESIL,.36,1.18],[kure(.07,10,8),MERCAN,.08,1.44]])
  },
  rulolar(){
    const p=[[silindir(.36,.3,.72),AHSAP,0,.36],[silindir(.375,.375,.09),AHSAP,0,.7],[silindir(.31,.31,.02),KOYU,0,.74]]
    ;[[-.14,.06,.1,KAGIT,1.5],[.05,-.12,.02,LEYLAK,1.72],[.17,.08,-.12,KAGIT,1.38],[.01,.14,-.03,MERCAN,1.2]].forEach(([x,z,e,r,u])=>
      p.push([silindir(.085,.085,u,16),r,x-Math.sin(e)*u/2,.1+Math.cos(e)*u/2,z,0,0,e],[silindir(.05,.05,.02,12),KOYU,x-Math.sin(e)*u,.105+Math.cos(e)*u,z,0,0,e]))
    return esya(p)
  },
  kaykay(){
    // Duvara yaslanmış kaykay, altı bize dönük, yanında basket topu
    const p=[], a=-.13, yer=(x,y)=>[-.2+x*Math.cos(a)-y*Math.sin(a),.03+x*Math.sin(a)+y*Math.cos(a)], koy=(g,r,x,y,z,rx=0,ry=0,rz=0)=>{ const [X,Y]=yer(x,y); p.push([g,r,X,Y,z,rx,ry,a+rz]) }
    koy(new THREE.CapsuleGeometry(.235,1.36,8,24).scale(1,1,.13),MERCAN,0,.92,-.12)
    koy(kutu(.473,.16,.064),HARDAL,0,.78,-.12); koy(kutu(.473,.1,.064),KAGIT,0,.98,-.12); koy(kutu(.473,.16,.064),MAVI,0,1.16,-.12)
    for(const y of [.42,1.44]){ koy(kutu(.17,.2,.07),KAGIT,0,y,-.05); koy(silindir(.028,.028,.42,10),KOYU,0,y,.02,0,0,Math.PI/2); for(const s of [-1,1]) koy(silindir(.085,.085,.1,18),HARDAL,s*.2,y,.03,0,0,Math.PI/2) }
    p.push([kure(.27,26,18),'#d98a4e',.34,.27,.12],[new THREE.TorusGeometry(.268,.011,6,40),KOYU,.34,.27,.12,.3,.5],[new THREE.TorusGeometry(.268,.011,6,40),KOYU,.34,.27,.12,1.5,.3])
    return esya(p)
  },
  lav(){
    // Lav lambası
    const p=[[silindir(.17,.27,.36),HARDAL,0,.18],[silindir(.255,.17,.62),ERIK,0,.67],[silindir(.13,.255,.5),ERIK,0,1.23],[silindir(.07,.14,.2),HARDAL,0,1.57]]
    for(const [x,y,r,b] of [[.02,.55,.13,1.25],[-.05,.86,.11,1],[.05,1.1,.08,1.2],[-.01,1.32,.05,1]]) p.push([kure(r),'#ff8fc4',x,y,.13,0,0,0,1,b,.9])
    return esya(p)
  },
  atari(){
    // Küçük oyun salonu makinesi
    const s=.8, p=[[kutu(s,.62,.66),ERIK,0,.31],[kutu(s,.86,.44),ERIK,0,1.03,-.11],[kutu(s,.24,.62),MERCAN,0,1.52,-.02],[kutu(s-.1,.15,.02),HARDAL,0,1.52,.3],
      [kutu(s-.08,.56,.03),KOYU,0,1.08,.12,-.12],[kutu(s-.2,.42,.03),MAVI,0,1.08,.14,-.12],[kutu(s,.07,.42),HARDAL,0,.67,.19,.16],
      [silindir(.018,.018,.16,8),KAGIT,-.2,.77,.22],[kure(.05,12,8),MERCAN,-.2,.86,.22],[kutu(.2,.26,.02),KOYU,0,.3,.335],[kutu(.03,.09,.02),HARDAL,-.04,.34,.35],[kutu(.03,.09,.02),HARDAL,.04,.34,.35]]
    for(const [x,r] of [[.06,HARDAL],[.17,KAGIT],[.28,YESIL]]) p.push([silindir(.038,.038,.05,12),r==HARDAL?MERCAN:r,x,.715,.22,.16])
    // Ekrandaki uzaylı
    ;['01010','11111','10101','11111','01010'].forEach((q,j)=>[...q].forEach((v,i)=>{ if(+v) p.push([kutu(.05,.05,.02),KAGIT,(i-2)*.052,1.19-j*.052,.155-(2-j)*.006,-.12]) }))
    return esya(p)
  },
  karton(){
    return esya([[kutu(1,.72,.8),AHSAP,0,.36],[kutu(.16,.725,.81),HARDAL,0,.36],[kutu(.72,.5,.6),'#a97a50',-.08,.97,0,0,.14],[kutu(.12,.505,.61),KAGIT,-.08,.97,0,0,.14]])
  },
}
