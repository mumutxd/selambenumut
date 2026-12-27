import * as T from './karakter/three/three.module.min.js'
import {GLTFLoader} from './karakter/three/addons/loaders/GLTFLoader.js'
// Faceted studio reflections and internal light paths in a cut stone.
// Follow a refracted ray through a tapered pavilion per connected stone.
function mountStones(obj,kind){
 const g=obj.geometry,n=g.attributes.position.count,pos=g.attributes.position
 const indices=g.index?.array||Uint32Array.from({length:n},(_,i)=>i)
 const ids=new Map(),parent=new Int32Array(n)
 const root=i=>{while(parent[i]!==i)i=parent[i];return i}
 for(let i=0;i<n;i++){
  const key=pos.getX(i)+','+pos.getY(i)+','+pos.getZ(i)
  parent[i]=ids.get(key)??i
  ids.set(key,i)
 }
 for(let i=0;i<indices.length;i+=3){
  const a=root(indices[i])
  parent[root(indices[i+1])]=a;parent[root(indices[i+2])]=a
 }
 const clusters=new Map(),v=new V()
 for(let i=0;i<n;i++){
  const key=root(i)
  if(!clusters.has(key))clusters.set(key,new T.Box3())
  clusters.get(key).expandByPoint(v.fromBufferAttribute(pos,i))
 }
 const cut=new Float32Array(n*3)
 for(let i=0;i<n;i++){
  const box=clusters.get(root(i))
  box.getParameter(v.fromBufferAttribute(pos,i),v).multiplyScalar(2).subScalar(1).toArray(cut,i*3)
 }
 g.setAttribute('cut',new T.BufferAttribute(cut,3))
 return new T.ShaderMaterial({
 uniforms:{tint:{value:new T.Color(kind==='Ruby'?0xc30a29:kind==='Paraiba'?0x1cb5ab:0xd9e9ff)}},
 vertexShader:`attribute vec3 cut;
 varying vec3 N,P,Q; varying mat3 basis;
 void main(){basis=mat3(modelViewMatrix);P=position;Q=cut;N=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 N,P,Q; varying mat3 basis;
 uniform vec3 tint;
 float softbox(vec3 d){
  d=normalize(d);
  float a=atan(d.y,d.x);
  float bars=smoothstep(.57,.65,cos(6.*a+1.3*d.z));
  float slit=smoothstep(.95,.98,sin(11.*a-2.*d.z));
  float light=.022+bars*(.24+1.2*smoothstep(-.3,.4,d.y))+slit*2.1;
  return light+3.*pow(max(0.,dot(normalize(vec3(-.6,.55,.54)),d)),24.);
 }
 void main(){
  vec3 n=normalize(N);
  vec3 view=normalize(vec3(0.,0.,1.)*basis);
  vec3 r=refract(-view,n,.43);
  vec3 p=Q;
  float power=0.;
  for(int i=0;i<4;i++){
   p+=r*.67;
   float a=atan(p.y,p.x);
   float c=floor(a*1.90986+.5)*.523599;
   vec3 face=normalize(vec3(cos(c),sin(c),p.z<.35?-.93:1.4));
   r=reflect(r,face);
   p-=face*max(dot(face,p)-.52,0.);
   power+=softbox(basis*r)*(.41-float(i)*.066);
  }
  vec3 hit=basis*reflect(-view,n);
  float f=.16+.84*pow(1.-clamp(dot(n,view),0.,1.),5.);
  vec3 color=tint*power*.88+vec3(softbox(hit)*f*.57);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
 }`
 })
}
// A continuous original calligraphic pattern, repeated around the shank.
function forged(){
 const c=document.createElement('canvas');c.width=4096;c.height=384
 const pen=c.getContext('2d')
 pen.fillStyle='black';pen.fillRect(0,0,c.width,c.height)
 pen.strokeStyle=pen.fillStyle='white';pen.lineCap='round'
 // The leaf, split spine and four-point seal repeat on a seamless band.
 for(let j=0;j<16;j++){
  pen.save();pen.translate(j*256,192)
  pen.lineWidth=6
  pen.stroke(new Path2D('M0 0 C56 -69 135 -65 213 0 C135 65 56 69 0 0 Z M0 0 Q110 -9 213 0'))
  pen.lineWidth=4
  pen.stroke(new Path2D('M-22 -86 Q1 -31 75 -13 M-22 86 Q1 31 75 13 M152 -12 Q205 -34 232 -86 M152 12 Q205 34 232 86'))
  pen.fill(new Path2D('M234 -49 Q235 -8 253 0 Q235 8 234 49 Q231 9 214 0 Q231 -9 234 -49'))
  pen.fill(new Path2D('M108 -20 L135 0 108 20 81 0Z'))
  pen.restore()
 }
 const etch=new T.CanvasTexture(c);etch.wrapS=T.RepeatWrapping;etch.anisotropy=8
 return new T.ShaderMaterial({
 uniforms:{etch:{value:etch}},
 vertexShader:`varying vec3 N,V;varying vec2 st;
 void main(){N=normalMatrix*normal;V=(modelViewMatrix*vec4(position,1.)).xyz;st=uv;gl_Position=projectionMatrix*vec4(V,1.);}`,
 fragmentShader:`uniform sampler2D etch;varying vec3 N,V;varying vec2 st;
 float strip(float x,float size,float blur){return 1.-smoothstep(size,size+blur,abs(x));}
 vec3 lights(vec3 d){
  float u=atan(d.x,d.z),v=d.y;
  float wall=.033+.36*pow(.5+.5*sin(4.*u+.6),3.)+.22*smoothstep(-.55,.8,v);
  float key=strip(v-.57+.16*d.x,.072,.21)*(1.+d.x);
  float soft=strip(d.x+.73+.12*v,.106,.32)*smoothstep(-.75,.3,d.z);
  float kick=strip(d.x-.66+.14*v,.012,.073)*smoothstep(-.2,.5,d.z);
  float slit=strip(v+.47+.3*d.z,.026,.075);
  float panel=strip(d.z+.71,.02,.12);
  vec3 l=vec3(wall+key*3.+soft*2.8+kick*5.+slit*1.85+panel*1.6);
  l*=1.-.9*strip(v+.04,.055,.13);
  return l+vec3(.036,.07,.08)*max(0.,-v);
 }
 void main(){
  float mark=texture2D(etch,st).r;
  vec3 n=normalize(N);
  vec3 tx=cross(dFdy(V),n),ty=cross(n,dFdx(V));
  float det=dot(dFdx(V),tx);
  vec3 grad=(tx*dFdx(mark)+ty*dFdy(mark))*sign(det)/max(abs(det),.00000001);
  n=normalize(n+grad*.00009);
  vec3 d=reflect(vec3(0.,0.,-1.),n);
  vec3 base=mix(vec3(1.,.48,.128),vec3(1.,.95,.82),pow(1.-abs(n.z),4.));
  vec3 c=lights(d)*base;
  float flame=smoothstep(.28,.95,d.y+.42*d.x);
  c=mix(c,c*.16+vec3(1.,.24,.024)*(.052+flame*.63),mark);
  c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`
 })
}
const library=new Map()
const shots={yuzuk:[.35,.61,-.27,-.31],goz:[.43,.36,-.49,-.16],agac:[.78,.39,-.21,.19],orgu:[1.32,.07,-.19,-.17]}
export async function prepare(id){
 if(id==='yuzuk')return [await load('halka'),null]
 if(shots[id])return [await load(id+'-atelier'),null]
 const displayId=!id?null:id==='yaprak'?'gallery':'suede'
 return Promise.all([load(id||'yildiz'),displayId&&load(displayId)])
}
function load(id){
 if(!library.has(id)){
  const task=new GLTFLoader().loadAsync('assets/kimlik/tiffany/3d/'+id+'.glb').then(({scene})=>{
   const materials={Bisque:porcelain,Glaze:glaze,Suede:fabric,Trim:gold,'Champagne gold':gold,'Platinum 950':silver,'Black rhodium':rhodium,'Ruby':red,'Brilliant':ice,'Paraiba':aqua}
   scene.traverse(o=>{if(o.isMesh){const k=o.material.name;o.material=k==='Forged gold'?forged():['Brilliant','Ruby','Paraiba'].includes(k)?mountStones(o,k):materials[k]||silver;o.userData.atelier=true}})
   return scene
  }).catch(error=>{library.delete(id);throw error})
  library.set(id,task)
 }
 return library.get(id)
}
let model
function jewel(parent,x,y,z,size=1){
 const piece=model.clone()
 parent.add(piece);piece.position.set(x,y,z);piece.scale.setScalar(size)
}
const pi=Math.PI, V=T.Vector3
const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
renderer.setPixelRatio(Math.min(1.6,devicePixelRatio))
const scene=new T.Scene(),cam=new T.OrthographicCamera(-3,3,3,-3,.1,60)
const mat=(color,metalness=0,roughness=.7)=>new T.MeshStandardMaterial({color,metalness,roughness})
const silver=mat(0xf0f8ff,.94,.16),gold=mat(0xffbc46,.92,.17),velvet=mat(0x052e2a),mint=mat(0x48b9b1,0,.56),coal=mat(0x13201f,.15),ice=mat(0xc1eaff,.6,.06),aqua=mat(0x00ccc5,.45,.1),red=mat(0xd40824,.5,.1)
const rhodium=mat(0x46414a,.92,.2)
const porcelain=new T.MeshPhysicalMaterial({color:0xd1c6b2,roughness:.38,clearcoat:.38,clearcoatRoughness:.19})
const glaze=new T.MeshPhysicalMaterial({color:0xd4caba,roughness:.29,clearcoat:.4})
const fabric=new T.MeshPhysicalMaterial({color:0x05211f,roughness:.94,sheen:1,sheenColor:0x38625d,sheenRoughness:.63})
fabric.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>', `
 #include <color_fragment>
 float flock=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453);
 diffuseColor.rgb *= .64+.72*flock;
 `)
}
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFShadowMap

ice.metalness=.94;ice.roughness=.035;ice.envMapIntensity=2.5;silver.envMapIntensity=1.7
const studio=document.createElement('canvas');studio.width=1024;studio.height=512
const ctx=studio.getContext('2d')
ctx.fillStyle='#192b30';ctx.fillRect(0,0,1024,512)
for(const [x,y,w,h] of [[30,60,170,260],[250,0,340,128],[480,130,35,300],[640,160,210,130],[920,0,64,445],[100,360,300,45]]){
 ctx.fillStyle='#fff';ctx.fillRect(x,y,w,h)
}
scene.environment=new T.CanvasTexture(studio);scene.environment.mapping=T.EquirectangularReflectionMapping
scene.add(new T.HemisphereLight(0xfffcf5,0x53747a,.64))
for(const [x,y,z,i] of [[-5,6,5,2.7],[4,2,-4,4.5],[1,0,5,.19]]){
 const l=new T.DirectionalLight(0xffffff,i);l.position.set(x,y,z);scene.add(l)
 if(x<0){
  l.castShadow=true
  Object.assign(l.shadow.camera,{top:3.5,bottom:-3.5,left:-3.5,right:3.5,near:1,far:16})
  l.shadow.mapSize.set(1536,1536);l.shadow.normalBias=.004;l.shadow.bias=-.00015;l.shadow.radius=4
 }
}
function node(p,x=0,y=0,z=0,o=new T.Group()){p.add(o);o.position.set(x,y,z);return o}
function add(p,g,m,x,y,z){return node(p,x,y,z,new T.Mesh(g,m))}
function oval(p,m,x,y,z,w,h,d){const o=add(p,new T.SphereGeometry(1,40,28),m,x,y,z);o.scale.set(w,h,d);return o}
// Marquise cut with an offset crown, girdle, pavilion and a narrow table.
function gem(p,m,x,y,z,w,h,d){
 const g=new T.BufferGeometry(),v=[],n=16
 for(const [r,z0,off] of [[.002,-.95,0],[1,0,0],[1,.08,0],[.77,.55,.5],[.47,.88,0],[0,.88,0]]){
  for(let i=0;i<n;i++){
   const a=2*pi*(i+off)/n
   v.push(r*Math.sin(a)*(1-.26*Math.abs(Math.cos(a))),r*Math.cos(a),z0)
  }
 }
 const idx=[]
 for(let j=0;j<5;j++)for(let i=0;i<n;i++){
  const k=n*j+i,l=n*j+(i+1)%n;idx.push(k,l+n,l,k,k+n,l+n)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx)
 const facets=g.toNonIndexed();facets.computeVertexNormals()
 const o=add(p,facets,m,x,y,z);o.scale.set(w,h,d);return o
}
function chain(p,curve,r=.027){
 const count=Math.ceil(curve.getLength()/(r*1.75))
 const links=new T.InstancedMesh(new T.TorusGeometry(r,r*.26,7,18),silver,count)
 const tmp=new T.Object3D()
 for(let i=0;i<count;i++){
  tmp.position.copy(curve.getPointAt(i/count))
  tmp.quaternion.setFromUnitVectors(new V(0,1,0),curve.getTangentAt(i/count))
  tmp.rotateY(i%2?.78:-.78);tmp.scale.set(.84,1.42,1);tmp.updateMatrix()
  links.setMatrixAt(i,tmp.matrix)
 }
 p.add(links)
}
function display(p,id,stand){
 const fixture=stand.clone()
 p.add(fixture)
 if(id==='yaprak'){
  for(const side of [-1,1]){
   const hanger=node(p,side*.676,1.166,.22)
   const loop=add(hanger,new T.TorusGeometry(.078,.014,12,44),gold,0,-.074,.017)
   loop.rotation.y=1.33
   gem(hanger,aqua,0,0,.042,.072,.094,.042)
   jewel(hanger,0,-1.08,.068,.98)
  }
  return
 }
 const body=fixture.getObjectByName('Velvet')
 body.updateWorldMatrix(true,false)
 const ray=new T.Raycaster()
 const surface=(x,y)=>{
  ray.set(new V(x,y,3),new V(0,0,-1))
  return ray.intersectObject(body,false)[0]?.point.z??0
 }
 for(const s of [-1,1]){
  const path=new T.CatmullRomCurve3([new V(.672,.46),new V(.646,.24),new V(.57,-.014),new V(.345,-.342),new V(0,-.674)])
  const knots=path.getPoints(65).map(({x,y})=>new V(x*s,y,Math.max(surface(x*s,y)+.041,1.174+1.03*(Math.abs(y+.674)*-1))))
  const curve=new T.CatmullRomCurve3([new V(0,.46,-.58),new V(.42*s,.46,-.456),new V(.621*s,.46,-.204),...knots])
  chain(p,curve,.022)
  if(id==='orgu')curve.getSpacedPoints(45).forEach((v,i)=>{
   const a=gem(p,i%4?ice:aqua,v.x,v.y,v.z,.042,.065,.043)
   a.quaternion.setFromUnitVectors(new V(0,1,0),curve.getTangentAt(i/45))
  })
 }
 const size=id==='orgu'?.55:.69
 const pendant=node(p,0,-.674,1.174)
 pendant.rotation.x=.025
 jewel(pendant,0,-size,0,size)
}
function caseModel(p){
 const slab=(parent,m,w,h,d,x,y,z)=>{
  const g=new T.BoxGeometry(w,h,d,32,8,32),pos=g.attributes.position
  const r=Math.min(.081,h*.46),p=new V(),core=new V(),half=new V(w/2-r,h/2-r,d/2-r),lo=half.clone().negate()
  for(let i=0;i<pos.count;i++){
   p.fromBufferAttribute(pos,i)
   core.copy(p).clamp(lo,half)
   p.sub(core).normalize().multiplyScalar(r).add(core)
   pos.setXYZ(i,p.x,p.y,p.z)
  }
  g.computeVertexNormals()
  return add(parent,g,m,x,y,z)
 }
 slab(p,mint,3.6,.81,3.6,0,-.4,0)
 slab(p,gold,3.54,.027,3.54,0,.008,0)
 slab(p,fabric,3.44,.105,3.44,0,.032,0)
 slab(p,fabric,3.27,.066,3.27,0,.086,0)
 const lid=node(p,0,.04,-1.8)
 slab(lid,mint,3.64,.43,3.64,0,.23,1.8)
 slab(lid,gold,3.47,.022,3.47,0,.013,1.8)
 slab(lid,fabric,3.4,.074,3.4,0,-.011,1.8)
 for(const x of [-1.18,1.18]){
  const hinge=add(p,new T.CylinderGeometry(.07,.07,.45,28),gold,x,.08,-1.76)
  hinge.rotation.z=pi/2
 }
 const label=document.createElement('canvas');label.width=label.height=1024
 const c=label.getContext('2d');c.fillStyle=c.strokeStyle='#103c38';c.textAlign='center'
 c.beginPath();c.arc(512,378,201,0,2*pi);c.lineWidth=5;c.stroke()
 c.stroke(new Path2D('M512 187Q291 378 512 569Q733 378 512 187'))
 c.fill(new Path2D('M512 228 Q523 368 655 378 Q523 390 512 528 Q501 390 369 378 Q501 368 512 228'))
 c.font='67px Baskerville,serif';c.fillText('TIFFANY & CO.',512,735)
 c.font='32px Baskerville,serif';c.fillText('×   THE LORD OF THE RINGS',512,802)
 const stamp=add(lid,new T.PlaneGeometry(3.5,3.5),new T.MeshBasicMaterial({map:new T.CanvasTexture(label),transparent:true}),0,.45,1.8);stamp.rotation.x=-pi/2
 const foil=add(lid,new T.PlaneGeometry(2.26,2.26),new T.MeshBasicMaterial({map:stamp.material.map,transparent:true,color:0xffe4aa}),0,-.054,1.8)
 foil.rotation.x=pi/2
 const inner=document.createElement('canvas');inner.width=inner.height=1024
 const print=inner.getContext('2d');print.drawImage(label,0,0);print.globalCompositeOperation='source-in';print.fillStyle='white';print.fillRect(0,0,1024,1024)
 foil.material.map=new T.CanvasTexture(inner)
 const tray=node(p,0,.204,0);tray.rotation.x=-pi/2
 jewel(tray,0,-.48,0,1.15)
 for(const s of [-1,1])chain(tray,new T.CatmullRomCurve3([new V(0,.68,0),new V(s*.68,.99,0),new V(s*1.17,1.64,0)]))
 return lid
}
let stop=()=>{}
export function show(host,id,asset){
 model=asset[0]
 stop()
 const box=!id,root=node(scene),lid=box?caseModel(root):null
 const shot=shots[id]
 if(shot)jewel(root,0,0,0)
 else if(!box)display(root,id,asset[1])
 host.removeAttribute("data-zoom")
 root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}})
 const canvas=renderer.domElement;canvas.dataset.piece=id||'box';host.append(canvas)
 let tilt=shot?.[1]||0,drag,raf,t=0,goal=0,angle=shot?shot[2]:box?-.23:id==='yaprak'?.33:-.24,zoom=false
 function render(){
  const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return
  if(shot){
   const extent=shot[0]*(zoom?.66:1)*Math.max(1,h/w)
   Object.assign(cam,{left:-extent*w/h,right:extent*w/h,top:extent,bottom:-extent})
   cam.position.set(0,0,8);cam.lookAt(0,0,0);cam.updateProjectionMatrix()
   root.rotation.set(tilt,angle,shot[3],'ZXY')
   renderer.render(scene,cam)
   return
  }
  const necklace=id==='yildiz'
  const ear=id==='yaprak',ring=id==='goz'||id==='yuzuk'
  const scale=(box?(zoom?2.7:3.6):zoom?(ring?.59:ear?1.24:1.03):necklace?2.49:ear?1.84:2.96)*Math.max(1,h/w)
  Object.assign(cam,{left:-scale*w/h,right:scale*w/h,top:scale,bottom:-scale})
  const center=ring?(zoom?-.62:-.16)*Math.cos(angle)+.063*Math.sin(angle):0
  cam.position.set(center,box?10:1,box?6+t*4:13)
  cam.lookAt(center,box?t*1.85:zoom?({yuzuk:1,goz:1,agac:-1.1,yaprak:.02}[id]??-1.38):necklace?-.5:ear?-.16:-.19,0)
  cam.updateProjectionMatrix()
  if(box)lid.rotation.x=-(t*t*(3-2*t))*1.91
  root.rotation.y=angle
  renderer.render(scene,cam)
 }
 function frame(now){t=Math.min(1,(now-goal)/940);render();if(t<1)raf=requestAnimationFrame(frame)}
 function open(){if(goal)return;goal=performance.now();if(matchMedia('(prefers-reduced-motion: reduce)').matches){t=1;render()}else raf=requestAnimationFrame(frame)}
 canvas.onpointerdown=e=>{drag=[e.clientX,angle,e.clientY,tilt];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(drag){angle=drag[1]+(e.clientX-drag[0])*.009;if(shot)tilt=drag[3]+(e.clientY-drag[2])*.009;render()}}
 canvas.onpointercancel=()=>drag=null
 canvas.onpointerup=e=>{if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[2])<5){if(box)(zoom=!zoom,render());else{zoom=!zoom;host.toggleAttribute("data-zoom",zoom);render()}}drag=null}
 const resize=new ResizeObserver(()=>{if(host.clientWidth&&host.clientHeight){renderer.setSize(host.clientWidth,host.clientHeight,false);render()}})
 resize.observe(host)
 stop=()=>{resize.disconnect();cancelAnimationFrame(raf);scene.remove(root);root.traverse(o=>{if(!o.userData.atelier)o.geometry?.dispose();if(!o.userData.atelier&&o.material?.map){o.material.map.dispose();o.material.dispose()}});canvas.remove()}
 return open
}
export function clear(){stop()}
