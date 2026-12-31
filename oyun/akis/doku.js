// Malzeme dokuları: tek renkli parçalara kendi yüzeyini verir (gri yükseklik resmi; renk ve kabartma shader'da çarpılır)
import * as T from 'three'
let s=7; const r=()=>(s=(s*16807)%2147483647)/2147483647
const ciz=(n,f)=>{ const c=document.createElement('canvas'); c.width=c.height=n; const x=c.getContext('2d'); x.fillStyle='#808080'; x.fillRect(0,0,n,n); f(x,n); const t=new T.CanvasTexture(c); t.colorSpace=T.NoColorSpace; t.wrapS=t.wrapT=T.RepeatWrapping; t.anisotropy=8; return t }
const sar=(x,n,f)=>{ for(const a of[0,n,-n]) for(const b of[0,n,-n]){ x.save(); x.translate(a,b); f(); x.restore() } }
const cizgi=(x,n,adet,k,a0,a1,w)=>{ for(let i=0;i<adet;i++){ const y=r()*n,f=r()*6,g=r()*k,q=1+(r()*2|0); x.strokeStyle=`rgba(${r()<.6?'20,20,20':'235,235,235'},${a0+r()*a1})`; x.lineWidth=.6+r()*w; for(const o of[0,n,-n]){ x.beginPath(); for(let X=0;X<=n;X+=8) x.lineTo(X,y+o+Math.sin(X/n*Math.PI*2*q+f)*g); x.stroke() } } }
const nokta=(x,n,adet,a,r0,r1)=>{ for(let i=0;i<adet;i++){ const X=r()*n,Y=r()*n,q=r0+r()*r1; x.fillStyle=`rgba(${r()<.5?'0,0,0':'255,255,255'},${a*r()})`; sar(x,n,()=>{ x.beginPath(); x.arc(X,Y,q,0,7); x.fill() }) } }
// ad: [resim, ölçek (1/birim), renk etkisi, kabartma, en az pürüz]
const TARIF={
 ahsap:()=>[ciz(512,(x,n)=>{ cizgi(x,n,190,9,.05,.2,2.6); cizgi(x,n,26,16,.12,.2,4.5); nokta(x,n,500,.12,.4,.8) }),1/26,.85,.16,.62],
 kontra:()=>[ciz(512,(x,n)=>{ cizgi(x,n,150,14,.03,.1,3); cizgi(x,n,14,24,.05,.09,7); nokta(x,n,500,.1,.5,1) }),1/40,.6,.06,.7],
 karton:()=>[ciz(512,(x,n)=>{ for(let i=0;i<64;i++){ x.fillStyle=`rgba(${i%2?'0,0,0':'255,255,255'},.05)`; x.fillRect(i*8,0,8,n) } for(let i=0;i<1500;i++){ const X=r()*n,Y=r()*n,a=r()*6,l=3+r()*9; x.strokeStyle=`rgba(${r()<.6?'0,0,0':'255,255,255'},${.05+r()*.14})`; x.lineWidth=.8; sar(x,n,()=>{ x.beginPath(); x.moveTo(X,Y); x.lineTo(X+Math.cos(a)*l,Y+Math.sin(a)*l); x.stroke() }) } for(let i=0;i<6;i++){ const X=r()*n,Y=r()*n,a=r()*3; x.strokeStyle='rgba(0,0,0,.16)'; x.lineWidth=1.6; sar(x,n,()=>{ x.beginPath(); x.moveTo(X,Y); x.lineTo(X+Math.cos(a)*110,Y+Math.sin(a)*110); x.stroke() }) } }),1/22,.8,.1,.93],
 kumas:()=>[ciz(256,(x,n)=>{ for(let i=0;i<32;i++) for(let j=0;j<32;j++){ x.fillStyle=(i+j)%2?`rgba(255,255,255,${.12+r()*.12})`:`rgba(0,0,0,${.14+r()*.12})`; x.fillRect(i*8+1,j*8+1,7,7) } }),1/7,.6,.09,.97],
 kagit:()=>[ciz(256,(x,n)=>{ for(let i=0;i<8;i++) for(let j=0;j<8;j++) sar(x,n,()=>{ const X=(i+j%2*.5)*32,Y=j*32,g=x.createRadialGradient(X,Y,1,X,Y,13); g.addColorStop(0,'rgba(255,255,255,.35)'); g.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=g; x.fillRect(X-13,Y-13,26,26) }) }),1/14,.22,.22,.97],
 boya:()=>[ciz(512,(x,n)=>nokta(x,n,9000,.22,.8,2.2)),1/20,.05,.035,.8],
 beton:()=>[ciz(512,(x,n)=>{ for(let i=0;i<60;i++){ const X=r()*n,Y=r()*n,q=30+r()*70,v=r()<.5?0:255; sar(x,n,()=>{ const g=x.createRadialGradient(X,Y,0,X,Y,q); g.addColorStop(0,`rgba(${v},${v},${v},.09)`); g.addColorStop(1,`rgba(${v},${v},${v},0)`); x.fillStyle=g; x.fillRect(X-q,Y-q,2*q,2*q) }) } nokta(x,n,2600,.28,.4,1.1); for(let i=0;i<34;i++){ const X=r()*n,Y=r()*n,a=r()*.8-.4,l=30+r()*120; x.strokeStyle=`rgba(0,0,0,${.05+r()*.1})`; x.lineWidth=1+r()*2; sar(x,n,()=>{ x.beginPath(); x.moveTo(X,Y); x.quadraticCurveTo(X+l/2,Y+a*l,X+l,Y+a*l*.4); x.stroke() }) } }),1/44,.62,.05,.7]}
const H={}; export const doku=k=>H[k]??=TARIF[k]()
// lif yönü: parçanın en uzun ekseni (ışık yaması çağırır)
export function eksen(o){ const b=new T.Box3().setFromObject(o),v=b.getSize(new T.Vector3()); return v.y>v.x&&v.y>v.z?1:v.z>v.x?2:0 }
export const KOSE='varying vec3 vNW; varying vec2 vUD;'
export function parca(k,e,serit){ const [,o,a,b,p]=doku(k), Q=['vIP.xz','vIP.xy','vIP.zy'], Z=['vIP.zx','vIP.xy','vIP.zy'], Y=['vIP.xz','vIP.yx','vIP.yz'], [y,z,x]=[Q,Y,Z][e], f=q=>q.toFixed(5)
 return {bas:`uniform sampler2D uDk; varying vec3 vNW; varying vec2 vUD; float dkH; float dkK=0.;`,
 renk:serit?`dkH=texture2D(uDk,vUD.yx*${f(o)}).r; if(vUD.x>50.){ float y=fract(vUD.x)*1.02-.01, w=.5+.34*sin(vUD.y*9.); dkK=1.; dkH=(y<.13||y>.87)?.62:mix(.16,.66,smoothstep(.2,.09,abs(y-w))); }`
  :`{ vec3 w=pow(abs(normalize(vNW)),vec3(5.)); w/=w.x+w.y+w.z; dkH=texture2D(uDk,${x}*${f(o)}+.31).r*w.x+texture2D(uDk,${y}*${f(o)}).r*w.y+texture2D(uDk,${z}*${f(o)}+.63).r*w.z; }`,
 carp:`diffuseColor.rgb*=1.+(dkH-.5)*mix(${f(a*2)},1.5,dkK);`,puruz:p,
 kabart:`{ vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition); float hx=dFdx(dkH)*${f(b)},hy=dFdy(dkH)*${f(b)}; vec3 r1=cross(dy,normal),r2=cross(normal,dx); float det=dot(dx,r1)*faceDirection; normal=normalize(abs(det)*normal-sign(det)*(hx*r1+hy*r2)); }`} }
