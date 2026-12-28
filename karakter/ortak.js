import * as THREE from 'three'
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'

export const RENK = { mor:'#300432', murekkep:'#1d0120', limon:'#f4ff36', kagit:'#fff2ff', leylak:'#bd9dff', mavi:'#0566ff', camgobegi:'#03ecff' }
export const sakin = matchMedia('(prefers-reduced-motion: reduce)')
const kucuk=matchMedia('(pointer:coarse)').matches // telefonda kaplama yarıya iner, ekran kartı dolmasın
export const clamp = (x,a=0,b=1) => Math.min(b,Math.max(a,x))
// Yay: hedefe esneyerek gider. {x,v}
export function yay(s,hedef,dt,sertlik=170,sonum=15){
  if(sakin.matches){ s.x=hedef; s.v=0; return s.x }
  const n=Math.ceil(dt/.008), q=dt/n
  for(let i=0;i<n;i++){ s.v+=((hedef-s.x)*sertlik-s.v*sonum)*q; s.x+=s.v*q }
  return s.x
}

// Kauçuk burulma: gövde dönerken üst kısım geriden gelir. Kil hâli aşağıdan yukarı sıvanır.
const BURUL = `
uniform float uBurul; varying vec3 vYer;
vec3 burul(vec3 p,float y){ float a=uBurul*y; float c=cos(a),s=sin(a); return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z); }
`
function verteks(sh,u){
  sh.uniforms.uBurul=u.burul
  sh.vertexShader=BURUL+sh.vertexShader
    .replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nobjectNormal=burul(objectNormal,position.y);')
    .replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed=burul(transformed,position.y); vYer=position;')
}
// Metal karakterler (kayıtta metal:'yüzey haritası') bu küçük stüdyoyu yansıtır: solda sıcak altın, sağda mavi, üstte beyaz ışık
export function metalCevre(cizer){
  const s=new THREE.Scene(), g=new THREE.PMREMGenerator(cizer); s.background=new THREE.Color('#1a0d24')
  for(const [renk,guc,w,h,x,y,z] of [['#ffb45e',9,3,7,-6,1,3],['#4aa3ff',9,3,7,6,1,2],['#ffffff',8,7,3,0,7,2],['#fff2ff',5,1,5,-1.6,2,8],['#ffffff',5,.7,5,2.6,2,8],['#b77dff',4,10,2,0,-5,3]]){
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(renk).multiplyScalar(guc),side:THREE.DoubleSide})); m.position.set(x,y,z); m.lookAt(0,0,0); s.add(m)
  }
  const t=g.fromScene(s,.03).texture; g.dispose(); return t
}
export function boya(doku,u,noktali=false,yuzey=null,tas=null){
  const m=new THREE.MeshStandardMaterial(tas?{map:doku,normalMap:yuzey,normalScale:new THREE.Vector2(1,-1),roughness:tas.puruz,metalness:0,envMapIntensity:tas.yansima}:yuzey?{map:doku,normalMap:yuzey,roughness:.24,metalness:.92,envMapIntensity:2.1}:{map:doku,roughness:.82,metalness:0})
  m.onBeforeCompile=sh=>{
    verteks(sh,u)
    sh.uniforms.uKil=u.kil; sh.uniforms.uSil=u.sil
    sh.fragmentShader='uniform float uKil,uSil; varying vec3 vYer;\n'+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
      float sinir=uKil+sin(vYer.x*7.+vYer.z*5.)*.045+sin(vYer.x*17.)*.018;
      if(vYer.y<sinir) diffuseColor.rgb=vec3(.60,.43,.86);
      if(abs(vYer.y-sinir)<.022) diffuseColor.rgb=vec3(.9,1.,.04);`)
    sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,vec3(.012,0.,.014),uSil);\n#include <opaque_fragment>')
    if(yuzey) sh.fragmentShader=sh.fragmentShader.replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nif(vYer.y<sinir){ metalnessFactor=0.; roughnessFactor=.82; }')
    if(tas?.kor) sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`float kor=smoothstep(.1,.38,diffuseColor.r-diffuseColor.b)*step(sinir,vYer.y)*(1.-uSil);
      outgoingLight+=vec3(1.,.42,.05)*kor*${tas.kor.toFixed(2)};
#include <opaque_fragment>`) // altın ve kor kendi ışığını verir
    if(noktali) sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
      vec2 kare=floor(gl_FragCoord.xy/2.);
      float gurultu=fract(52.9829189*fract(dot(kare,vec2(.06711056,.00583715))));
      float isik=dot(outgoingLight,vec3(.25,.45,.3));
      outgoingLight=mix(vec3(.012,.001,.016),outgoingLight,smoothstep(gurultu*.075,gurultu*.075+.015,isik));
      #include <opaque_fragment>`)
  }
  m.customProgramCacheKey=()=>'boya'+noktali+!!yuzey+(tas?.kor||0)
  return m
}
export function kontur(u,renk=RENK.murekkep,kalin=.018){
  const m=new THREE.MeshBasicMaterial({color:renk,side:THREE.BackSide})
  m.onBeforeCompile=sh=>{
    sh.uniforms.uBurul=u.burul
    sh.vertexShader=BURUL+sh.vertexShader.replace('#include <begin_vertex>',
      `#include <begin_vertex>\ntransformed=burul(transformed+normal*${kalin.toFixed(4)},position.y); vYer=position;`)
  }
  m.customProgramCacheKey=()=>'kontur'+kalin
  return m
}

export const nefes=()=>new Promise(r=>setTimeout(r)) // uzun işlerin arasında ekrana sıra ver
// Uzun hesap küçük parçalarla ilerler (function*), aralarda ekrana ve kaydırmaya sıra verir
export const akit=async(g,bekle=nefes)=>{ let r, t=performance.now(); while(!(r=g.next()).done) if(performance.now()-t>5){ await bekle(); t=performance.now() } return r.value }
const resimGetir=async(b,kucult)=>createImageBitmap(b,{colorSpaceConversion:'none',...(kucult&&{resizeWidth:1024,resizeHeight:1024,resizeQuality:'high'})})
// Hafif kopya: sıkıştırılmış noktalar ve kaplama tek dosyada. ek '.raf' rafta duran küçük hâli (araclar/model-raf.py), '.hafif' kutusu açılınca inen tam model (araclar/model-hafiflet.py)
async function hafifYukle(k,ek){
  const y=await fetch(new URL('model/'+k.dosya+ek,import.meta.url)); if(!y.ok) return null
  const b=await y.arrayBuffer(), n=new DataView(b).getUint32(0,true), d=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))), i0=4+n
  const [h,resim]=await Promise.all([new Response(new Blob([new Uint8Array(b,i0,d.gz)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer().then(x=>new Uint8Array(x)),
    resimGetir(new Blob([new Uint8Array(b,i0+d.gz)],{type:'image/webp'}),kucuk&&ek==='.hafif')])
  let o=0; const N=d.nokta
  const oku=(hedef,adet,ek,kac,nb,f)=>{ const m=(1<<8*nb)-1; let v=0; for(let i=0;i<adet;i++){ let z=0; for(let j=0;j<nb;j++) z|=h[o+j*adet+i]<<8*j; v=(v+(z&1?-(z+1>>1):z>>1))&m; hedef[i*kac+ek]=f?f(v):v } o+=adet*nb }
  const yer=new Float32Array(N*3), yon=new Float32Array(N*3), uv=new Float32Array(N*2), uc=new Uint32Array(d.ucgen*3), es=new Uint32Array(N)
  for(let e=0;e<3;e++) oku(yer,N,e,3,2,v=>v/65535*d.en+d.alt[e])
  for(let e=0;e<3;e++) oku(yon,N,e,3,1,v=>(v<<24>>24)/127)
  for(let e=0;e<2;e++) oku(uv,N,e,2,2,v=>v/65535*d.uv[1][e]+d.uv[0][e])
  await nefes(); oku(uc,uc.length,0,1,3); oku(es,N,0,1,3)
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.BufferAttribute(yer,3)); geo.setAttribute('normal',new THREE.BufferAttribute(yon,3)); geo.setAttribute('uv',new THREE.BufferAttribute(uv,2)); geo.setIndex(new THREE.BufferAttribute(uc,1))
  const doku=new THREE.Texture(resim); doku.colorSpace=THREE.SRGBColorSpace; doku.flipY=false; doku.wrapS=doku.wrapT=THREE.RepeatWrapping; doku.needsUpdate=true
  const birlestir=g=>{ const p=g.attributes.position, q=new Float32Array(d.dis*3), t=new Uint32Array(uc.length); for(let i=0;i<N;i++){ const j=es[i]*3; q[j]=p.getX(i); q[j+1]=p.getY(i); q[j+2]=p.getZ(i) } for(let i=0;i<t.length;i++) t[i]=es[uc[i]]
    const x=new THREE.BufferGeometry(); x.setAttribute('position',new THREE.BufferAttribute(q,3)); x.setIndex(new THREE.BufferAttribute(t,1)); return x }
  return {geo,doku,birlestir,asil:d.asil}
}
async function yuzeyYukle(ad,raf){ const al=async a=>{ const y=await fetch(new URL('model/'+a,import.meta.url)); if(!y.ok) throw new Error(a+' '+y.status); return y.blob() }
  const b=raf?await al(ad.replace('.webp','-raf.webp')).catch(()=>al(ad)):await al(ad), t=new THREE.Texture(await resimGetir(b,kucuk&&!raf)); t.flipY=false; t.needsUpdate=true; return t }
let yukleyici
async function asilYukle(k){
  yukleyici??=import('three/addons/loaders/GLTFLoader.js').then(m=>new m.GLTFLoader())
  const g=await (await yukleyici).loadAsync(new URL('model/'+k.dosya+'.glb',import.meta.url).href)
  let ag; g.scene.updateMatrixWorld(true); g.scene.traverse(o=>{ if(o.isMesh&&!ag) ag=o })
  return {geo:ag.geometry.applyMatrix4(ag.matrixWorld),doku:ag.material.map,birlestir:geo=>{ const x=new THREE.BufferGeometry(); x.setAttribute('position',geo.attributes.position.clone()); x.setIndex(geo.index); return mergeVertices(x,1e-3) }}
}
// Her modeli aynı boya getirir: tabanı y=0, en büyük ölçüsü 2 birim.
export async function modelYukle(k,raf=false){
  const [{geo,doku,birlestir,asil},yuzey]=await Promise.all([(raf?hafifYukle(k,'.raf'):Promise.resolve()).then(x=>x||hafifYukle(k,'.hafif')).then(x=>x||asilYukle(k)),(k.metal||k.heykel)&&yuzeyYukle(k.metal||k.dosya+'-yuzey.webp',raf)]); await nefes()
  geo.rotateY(k.don*Math.PI/180)
  geo.computeBoundingBox()
  const b=geo.boundingBox, o=b.getSize(new THREE.Vector3()), s=2/Math.max(o.x,o.y,o.z*.85)
  geo.translate(-(b.min.x+b.max.x)/2,-b.min.y,-(b.min.z+b.max.z)/2).scale(s,s,s)
  await nefes(); const dis=birlestir(geo); dis.computeVertexNormals(); await nefes()
  doku.anisotropy=8
  return {...k,asil:asil||[geo.index.count/3,doku.image.width],kucukMu:!!asil,geo,dis,doku,yuzey,boy:o.y*s,en:o.x*s,derin:o.z*s}
}
export function figur(m,{noktali=false,konturRenk,kalin,u}={}){
  u??={burul:{value:0},kil:{value:-1},sil:{value:0}}
  const grup=new THREE.Group()
  grup.add(new THREE.Mesh(m.geo,boya(m.doku,u,noktali,m.yuzey,m.heykel)))
  if(kalin!==0) grup.add(new THREE.Mesh(m.dis,kontur(u,konturRenk,m.kontur??kalin)))
  grup.userData={u,m}
  return grup
}
