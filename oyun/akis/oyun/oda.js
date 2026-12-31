// Ortak araçlar: çizgi film malzemesi, parça birleştirme, katı kutular, ışık. Evin kendisi ev.js, yollar yollar.js
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export const R={sari:'#f4ff36',mor:'#310633',krem:'#fff2ff',lila:'#caabf2',cam:'#23edff',mavi:'#0566ff',mercan:'#ff6a4d',pembe:'#ff9fd6',yesil:'#38b87c',ten:'#fcedf7',gri:'#8d6aa3',tahta:'#ffc56b'}
await document.fonts.load('86px Anton','UMŞİĞ')
export const sahne=new T.Scene(), nesneler=[], kati=[], raylar=[]
const {PI,sin,cos}=Math
// ---- Malzeme: düz çizgi film gölgesi + boya dalgası
const ton=new T.DataTexture(new Uint8Array([150,255]),2,1,T.RedFormat); ton.needsUpdate=true; ton.minFilter=ton.magFilter=T.NearestFilter
const tonA=ton.clone(); tonA.image={data:new Uint8Array([212,255]),width:2,height:1}; tonA.needsUpdate=true // karakter: gölgesi yumuşak, yüzü temiz kalır
export function boyali(ek={},canli=false){
  const m=new T.MeshToonMaterial({gradientMap:canli?tonA:ton,...ek}), u=m.userData.u={uO:{value:new T.Vector3()},uR:{value:canli?1e4:-1}}
  m.onBeforeCompile=s=>{ Object.assign(s.uniforms,u)
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;')
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform vec3 uO;uniform float uR;').replace('#include <color_fragment>',`#include <color_fragment>
      float q=distance(vW,uO)-uR, lu=dot(diffuseColor.rgb,vec3(.3,.6,.1)); vec3 bos=mix(vec3(.72,.55,.86),vec3(1.,.93,1.),smoothstep(.0,.5,lu));
      diffuseColor.rgb=q>.0?(q<.22&&uR>.0?vec3(.03,.002,.034):bos):diffuseColor.rgb;`) }
  return m
}
export const cizgiM=(k,renk='.192,.024,.2',ek={})=>new T.ShaderMaterial({...ek,side:T.BackSide,uniforms:{k:{value:k}},vertexShader:'attribute vec3 yn;uniform float k;void main(){vec4 p=modelViewMatrix*vec4(position,1.);float d=clamp(-p.z*.075,.55,2.6);p.xyz+=normalize(normalMatrix*yn)*k*d;gl_Position=projectionMatrix*p;}',fragmentShader:`void main(){gl_FragColor=vec4(${renk},1.);}`})
const CIZ=cizgiM(.075), INCE=cizgiM(.04)
// ---- Parça ve birleştirme
export function P(g,renk,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx){
  g=g.index?g.toNonIndexed():g; g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz)))
  const p=g.attributes.position,n=g.attributes.normal,N=p.count,c=new Float32Array(N*3),q=new T.Color(renk),yn=new Float32Array(N*3),h=new Map,yr=new Array(N),pa=p.array,na=n.array,[qr,qg,qb]=q.toArray()
  for(let i=0,o=0;i<N;i++,o+=3){ c[o]=qr; c[o+1]=qg; c[o+2]=qb; const k=Math.round(pa[o]*100)+','+Math.round(pa[o+1]*100)+','+Math.round(pa[o+2]*100); let a=h.get(k); if(!a) h.set(k,a=[]); yr[i]=a; const v=[na[o],na[o+1],na[o+2]]; if(!a.some(b=>b[0]*v[0]+b[1]*v[1]+b[2]*v[2]>.98)) a.push(v) }
  for(let i=0;i<N;i++){ const a=yr[i], s=[0,0,0]; for(const v of a) for(let j=0;j<3;j++) s[j]+=v[j]; const l=Math.hypot(...s)||1; for(let j=0;j<3;j++) yn[i*3+j]=s[j]/l }
  g.setAttribute('color',new T.BufferAttribute(c,3)); g.setAttribute('yn',new T.BufferAttribute(yn,3)); g.deleteAttribute('uv'); return g
}
export const kutu=(a,b,c)=>new T.BoxGeometry(a,b,c), sil=(a,b,h,n=20,acik=false)=>new T.CylinderGeometry(a,b,h,n,1,acik), top=(r,a=20,b=14)=>new T.SphereGeometry(r,a,b), halka=(r,t,a=28,yay=PI*2)=>new T.TorusGeometry(r,t,10,a,yay)
export function mesh(parca,{ince=false,canli=false}={}){ const g=mergeGeometries(parca), m=new T.Mesh(g,boyali({vertexColors:true},canli)), c=new T.Mesh(g,ince?INCE:CIZ); m.castShadow=m.receiveShadow=true; m.add(c); return m }
export function duzlem(resim,w,h,ek={}){ const m=new T.Mesh(new T.PlaneGeometry(w,h),boyali({map:resim,...ek})); m.receiveShadow=true; return m }
export const yukle=u=>{ const t=new T.TextureLoader().load(u); t.colorSpace=T.SRGBColorSpace; t.anisotropy=4; return t }
export function tuval(w,h,f){ const c=document.createElement('canvas'); c.width=w; c.height=h; f(c.getContext('2d'),w,h); const t=new T.CanvasTexture(c); t.colorSpace=T.SRGBColorSpace; t.anisotropy=4; return t }
// Katı: dönmüş kutu; üstü yerel -z'de a, +z'de b yüksekliğinde. ince: altından geçilebilir kalınlık. zipla: trambolin
let kx=0,kz=0; const yer=(a,b)=>{ kx=a; kz=b }, ray=(a,b,n)=>raylar.push({a:[a[0]+kx,a[1],a[2]+kz],b:[b[0]+kx,b[1],b[2]+kz],n})
export function K(x,z,gx,gz,a,{b=a,ry=0,ince=0,zipla=0,n,egri=0,y0=0,r=0,ray:rd=0}={}){ x+=kx; z+=kz; const k={egri,y0,r,rd,x,z,hx:gx/2,hz:gz/2,a,b,s:sin(ry),c:cos(ry),ince,zipla,n}; kati.push(k); return k }
export function profil(p,w){ const g=new T.ExtrudeGeometry(new T.Shape(p.map(v=>new T.Vector2(...v))),{depth:w,bevelEnabled:false}); g.translate(0,0,-w/2); g.rotateY(-PI/2); return g }
// ---- Işık
sahne.background=new T.Color('#310633'); sahne.add(new T.HemisphereLight('#fff2ff','#b48be0',1.7)); export const gun=new T.DirectionalLight('#fff',2.1); gun.position.set(28,70,36); sahne.add(gun.target); gun.castShadow=true; Object.assign(gun.shadow.camera,{left:-115,right:115,top:115,bottom:-115,near:5,far:360}); gun.shadow.mapSize.set(4096,4096); gun.shadow.bias=-.0012; gun.shadow.normalBias=.34; sahne.add(gun)
export const gok=sahne.children.find(c=>c.isHemisphereLight), odaG=new T.Group(), odaK=[], odaR=[]; sahne.add(odaG)
