// Pencereler: camdan bakınca dışarısı gerçekten uzaktaymış gibi durur. Görüntü bakış yönünden seçilir, her pencere aynı kıyıyı gösterir.
import * as T from 'three'
import {R,P,mesh,sil,top,kutu,tuval,odaG} from './oda.js'
import {H,kenar,cukurS,tumBul} from './arazi.js'
const {PI,sin,cos}=Math, W=3072, U=1024*.6
const t=tuval(W,1024,c=>{ const a=c.createLinearGradient(0,0,0,U); a.addColorStop(0,'#23b8ff'); a.addColorStop(.55,'#9fe2ff'); a.addColorStop(1,'#ffe3f3'); c.fillStyle=a; c.fillRect(0,0,W,U); c.lineJoin='round'
  c.fillStyle='rgba(255,242,255,.7)'; for(let i=0;i<16;i++){ c.beginPath(); c.moveTo(1290,300); c.arc(1290,300,235,i/16*PI*2,(i+.5)/16*PI*2); c.fill() } c.beginPath(); c.arc(1290,300,118,0,7); c.fillStyle=R.sari; c.fill(); c.lineWidth=9; c.strokeStyle=R.mor; c.stroke()
  for(const [X,b,k] of [[200,210,'#caabf2'],[620,140,'#a98ad4'],[1790,230,'#caabf2'],[1500,120,'#a98ad4'],[2960,190,'#caabf2']]){ c.beginPath(); c.moveTo(X-b*1.7,U); c.lineTo(X,U-b); c.lineTo(X+b*1.7,U); c.fillStyle=k; c.fill(); c.lineWidth=8; c.stroke(); c.beginPath(); c.moveTo(X-b*.42,U-b*.75); c.lineTo(X,U-b); c.lineTo(X+b*.42,U-b*.75); c.lineTo(X+b*.14,U-b*.67); c.lineTo(X,U-b*.8); c.lineTo(X-b*.16,U-b*.65); c.closePath(); c.fillStyle=R.krem; c.fill() }
  c.lineWidth=7; [[70,130],[60,190],[84,110],[56,230],[76,160],[66,120],[90,180],[58,96]].reduce((x,[w,h],i)=>{ c.fillStyle=[R.pembe,R.lila,R.mercan,'#a98ad4'][i%4]; c.fillRect(x,U-h,w,h); c.strokeRect(x,U-h,w,h); c.fillStyle=R.krem; for(let y=U-h+18;y<U-20;y+=30) for(let q=12;q<w-14;q+=22) c.fillRect(x+q,y,11,15); return x+w },2180)
  c.fillStyle='#fff'; for(const [X,Y,b] of [[430,170,60],[900,250,44],[1700,140,66],[2120,230,50],[2560,150,70],[2900,270,42]]) for(const [q,r,s] of [[0,0,1],[-1.1,.25,.75],[1.1,.22,.8]]){ c.beginPath(); c.ellipse(X+q*b,Y+r*b,b*s*1.1,b*s*.7,0,0,7); c.fill() }
  c.fillStyle=R.mavi; c.fillRect(0,U,W,1024); c.strokeStyle=R.cam; c.lineWidth=9; c.lineCap='round'; for(let i=0;i<11;i++){ const Y=U+26+i*36; for(let X=(i%2)*90-40;X<W;X+=190){ c.beginPath(); c.moveTo(X,Y); c.quadraticCurveTo(X+26,Y-14,X+52,Y); c.quadraticCurveTo(X+78,Y+14,X+104,Y); c.stroke() } }
  c.lineWidth=8; c.strokeStyle=R.mor; for(const [X,s,k] of [[880,1,R.mercan],[1980,.75,R.sari]]){ c.save(); c.translate(X,U+34); c.scale(s,s); c.beginPath(); c.moveTo(-70,0); c.lineTo(70,0); c.lineTo(46,34); c.lineTo(-46,34); c.closePath(); c.fillStyle=R.krem; c.fill(); c.stroke(); c.beginPath(); c.moveTo(4,-12); c.lineTo(4,-150); c.lineTo(66,-12); c.closePath(); c.fillStyle=k; c.fill(); c.stroke(); c.beginPath(); c.moveTo(-8,-12); c.lineTo(-8,-118); c.lineTo(-52,-12); c.closePath(); c.fillStyle=R.krem; c.fill(); c.stroke(); c.restore() } })
t.wrapS=T.MirroredRepeatWrapping; t.generateMipmaps=false; t.minFilter=T.LinearFilter
export const CAM=new T.ShaderMaterial({uniforms:{m:{value:t}},vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:`uniform sampler2D m;varying vec3 w;void main(){vec3 d=w-cameraPosition;float u=atan(d.x,-d.z)/3.14159265+.42,v=.42+.93*d.y/length(d.xz);gl_FragColor=texture2D(m,vec2(u,clamp(v,.01,.99)));
#include <colorspace_fragment>
}`})
const cer=[], isik=[]
// x,y,z: duvardaki orta nokta; ry: odaya bakış yönü; n: dikey, m: yatay göz sayısı
export function pencere(x,y,z,ry,w,h,{n=3,m=2,renk=R.krem,per=null}={}){
  const M=new T.Matrix4().makeRotationY(ry).setPosition(x,y,z), D=new T.Matrix4().makeRotationY(ry), g=new T.PlaneGeometry(w,h), c=new T.Mesh(g,CAM), p=[]; c.applyMatrix4(M.clone().multiply(new T.Matrix4().makeTranslation(0,0,.35))); odaG.add(c)
  for(const s of [-1,1]) p.push(P(kutu(w+7,3.6,3.4),renk,0,s*(h/2+1.4),.9),P(kutu(3.6,h,3.4),renk,s*(w/2+1.4),0,.9)); p.push(P(kutu(w+13,2.6,7),renk,0,-h/2-3.6,3)); for(let i=1;i<n;i++) p.push(P(kutu(2.2,h,2),renk,-w/2+w*i/n,0,.8)); for(let i=1;i<m;i++) p.push(P(kutu(w,2.2,2),renk,0,-h/2+h*(i/m)**.75,.8))
  if(per){ p.push(P(sil(.8,.8,w+34,10),R.sari,0,h/2+7,5,0,0,PI/2)); for(const s of [-1,1]){ p.push(P(top(2,12,8),R.sari,s*(w/2+18),h/2+7,5)); for(let i=0;i<4;i++) p.push(P(sil(2.3,2.8,h+10,9),i%2?per[0]:per[1],s*(w/2+14.5-i*4.1),1,4.6+(i%2)*1.1)) } }
  for(const q of p){ q.applyMatrix4(M); q.attributes.yn.applyMatrix4(D); cer.push(q) }
  // yerdeki güneş izi
  const sx=cos(ry), sz=-sin(ry), fx=sin(ry), fz=cos(ry), uz=Math.min(70,h*.75), a=(i,k)=>{ const s=-w*.46+w*.92*i, f=17+uz*k; return [x+sx*(s+f*.22)+fx*f,0,z+sz*(s+f*.22)+fz*f] }
  for(let i=0;i<n;i++) for(let j=0;j<m;j++){ const X=8,Y=8; for(let q=0;q<X;q++) for(let r=0;r<Y;r++){ const u=k=>(i+.05+.9*k/X)/n, v=k=>(j+.05+.9*k/Y)/m, L=[a(u(q),v(r)),a(u(q+1),v(r)),a(u(q),v(r+1)),a(u(q+1),v(r+1))]; if(L.some(l=>kenar(l[0],l[2])>-13||cukurS(l[0],l[2])<3||tumBul(l[0],l[2]))) continue; for(const l of L) l[1]=H(l[0],l[2])+.1; isik.push(...L[0],...L[2],...L[1],...L[1],...L[2],...L[3]) } }
}
export function pencereBit(){ const m=mesh(cer,{canli:true}); m.castShadow=false; odaG.add(m); const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(isik,3)); const i=new T.Mesh(g,new T.MeshBasicMaterial({color:'#fff6b8',transparent:true,opacity:.34,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4})); i.renderOrder=1; odaG.add(i) }
