// Yerdeki boost tuşları: üç yumuşak tuş yan yana. Tekerlek değince basılır, bırakınca yaylanıp kalkar.
import * as T from 'three'
import {HIZ} from './harita.js'
import {H} from './oyun/arazi.js'
import {cel} from './tema.js'
const {sin,cos,PI,max,min,exp,floor,abs}=Math
const RK=[['#f2b632','#fff3d0'],['#54b8a4','#fff3d0'],['#ec6f7c','#fff3d0'],['#8f6bc4','#fff3d0']], YUK=.24
const kare=(w,d,r)=>{ const s=new T.Shape(), x=w/2,y=d/2; s.moveTo(-x+r,-y); s.lineTo(x-r,-y); s.quadraticCurveTo(x,-y,x,-y+r); s.lineTo(x,y-r); s.quadraticCurveTo(x,y,x-r,y); s.lineTo(-x+r,y); s.quadraticCurveTo(-x,y,-x,y-r); s.lineTo(-x,-y+r); s.quadraticCurveTo(-x,-y,-x+r,-y); return s }
const kalip=(w,d,r,h,b)=>{ const g=new T.ExtrudeGeometry(kare(w-2*b,d-2*b,r),{depth:max(.01,h-b),bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:5,curveSegments:8}); g.rotateX(-PI/2); return g }
export const TUSLAR=[]
export function tusKur(G){
  const taban=kalip(11,19.4,2.2,.07,.06), tus=kalip(9.4,5.5,1.5,YUK,.12); { const p=tus.attributes.position; for(let i=0;i<p.count;i++) if(p.getY(i)>YUK*.8){ const u=p.getX(i)/4.7,v=p.getZ(i)/2.75; p.setY(i,p.getY(i)-.04*max(0,1-u*u)*max(0,1-v*v)) } tus.computeVertexNormals() }
  const os=new T.Shape(); [[-2.6,-.95],[0,.75],[2.6,-.95],[2.6,-.05],[0,1.65],[-2.6,-.05]].forEach(([x,y],i)=>i?os.lineTo(x,y-.35):os.moveTo(x,y-.35)); const ok=new T.ExtrudeGeometry(os,{depth:.03,bevelEnabled:true,bevelThickness:.02,bevelSize:.12,bevelSegments:2}); ok.rotateX(PI/2); ok.translate(0,YUK+.03,0)
  const mT=cel({ad:'tustaban',renk:'#6d2140',desen:'isl=.5; pr=.35;'}), n=new T.Vector3(), Y=new T.Vector3(0,1,0)
  HIZ.forEach(([x,z,der,L,ky],s)=>{ const a=der*PI/180, S=sin(a), C=cos(a), e=6; let gx=(H(x+e,z)-H(x-e,z))/(2*e), gz=(H(x,z+e)-H(x,z-e))/(2*e); const g=new T.Group(); g.position.set(x,(ky??H(x,z))+.02,z); if(ky) gx=gz=0
    n.set(-gx,1,-gz).normalize(); g.quaternion.setFromUnitVectors(Y,n).multiply(new T.Quaternion().setFromAxisAngle(Y,a))
    const b=new T.Mesh(taban,mT); b.receiveShadow=true; b.userData.golge=1; g.add(b); const K=[]
    for(let i=0;i<3;i++){ const [r,c]=RK[(s+i)%RK.length], m=cel({ad:'tus',renk:r,desen:'isl=.6; pr=.45; sss=.5;'}), o=new T.Mesh(tus,m), mo=new T.MeshBasicMaterial({color:c}), q=new T.Mesh(ok,mo), k=new T.Group(); k.position.set(0,.07,(i-1)*6.05); k.add(o,q); o.castShadow=o.receiveShadow=true; o.userData.golge=q.userData.golge=1; g.add(k); K.push({k,m,mo,r0:new T.Color(r),c0:new T.Color(c),y:0,v:0,bas:0,isik:0}) }
    G.add(g); TUSLAR.push({g,K,x,z,S,C,L,ky}) }) }
// noktanın altındaki tuşa basar. {q, ilk}: ilk = bu geçişte yeni basıldı
export function tusBas(x,z,ky){ for(const q of TUSLAR){ if(q.ky!==ky) continue; const X=x-q.x,Z=z-q.z,u=X*q.C-Z*q.S,v=X*q.S+Z*q.C; if(abs(u)>5||abs(v)>9.4) continue; const i=max(0,min(2,floor((v+9.4)/6.27))), k=q.K[i], ilk=k.bas<=0; k.bas=.13; if(ilk){ k.isik=1; k.v-=3.4 } return {q,i,ilk,s:q.S,c:q.C} } return null }
const AK=new T.Color('#fff7c8'); let son=0
export function tusKare(t){ const dt=min(.04,max(0,t-son)); son=t; if(!dt) return
  for(const q of TUSLAR) for(const k of q.K){ if(!k.bas&&!k.isik&&abs(k.y)<.002&&abs(k.v)<.01) continue; k.bas=max(0,k.bas-dt); k.isik=max(0,k.isik-dt*1.7)
    const hd=k.bas>0?-.19:0, sert=k.bas>0?1500:420, son_=k.bas>0?52:17; for(let i=0;i<3;i++){ const h=dt/3; k.v+=((hd-k.y)*sert-k.v*son_)*h; k.y+=k.v*h; if(k.y<-.2){ k.y=-.2; k.v=0 } }
    k.k.position.y=.07+k.y; const e=1-k.y*.13; k.k.scale.set(e,1,e); k.m.color.copy(k.r0).lerp(AK,k.isik*.45); k.mo.color.copy(k.c0).lerp(AK,k.isik) } }
