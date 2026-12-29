// Portal: sıvılaşmış poster. İçinden geçince öbür dünyaya düşersin.
import * as T from 'three'
import {R,mesh,P,kutu,tuval} from './oda.js'
const {PI,sin,cos,abs}=Math, ISIN=tuval(512,512,(c,w)=>{ c.translate(w/2,w/2); for(let i=0;i<18;i++){ c.beginPath(); c.moveTo(0,0); c.arc(0,0,w/2-3,i/18*PI*2,(i+.5)/18*PI*2); c.fillStyle='#f4ff36'; c.fill() } })
const yukle=u=>{ const t=new T.TextureLoader().load(u); t.colorSpace=T.SRGBColorSpace; t.anisotropy=4; return t }
export function portalYap(grup,{x,y,z,ry=0,w=16,resim,ad,git}){ const g=new T.Group(), h=w*1.5, u={m:{value:yukle('../../assets/posterler/'+resim+'.webp')},t:{value:0},g:{value:0}}
  const yuz=new T.Mesh(new T.PlaneGeometry(w,h),new T.ShaderMaterial({uniforms:u,side:T.DoubleSide,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 v;uniform sampler2D m;uniform float t,g;
    void main(){ vec2 p=(v-.5)*vec2(1.,1.5); float r=length(p), a=exp(-r*(3.4-g*2.))*(1.5+.35*sin(t*1.3)+g*3.); float w=sin(r*34.-t*5.)*.011*smoothstep(.75,.1,r)*(1.+g*2.); float c=cos(a),s=sin(a); p=mat2(c,-s,s,c)*p*(1.+w*6.); vec2 q=p/vec2(1.,1.5)+.5; vec3 k=texture2D(m,clamp(q,.004,.996)).rgb;
      float b=smoothstep(.02,.0,abs(fract(r*5.-t*.45)-.5)-.035)*smoothstep(.5,.12,r); k=mix(k,vec3(1.,.93,1.),b*.8); float o=smoothstep(.1+g*.2,.06+g*.18,r+.012*sin(atan(p.y,p.x)*7.+t*3.)); k=mix(k,vec3(.03,.002,.034),o); gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
    }`})); yuz.position.z=.35
  const cer=mesh([P(kutu(w+1.6,h+1.6,.5),R.krem),P(kutu(3.6,1.3,.2),R.cam,-w/2,h/2,.34,0,0,.7),P(kutu(3.6,1.3,.2),R.cam,w/2,h/2,.34,0,0,-.7)],{canli:true}); cer.castShadow=false
  const isik=new T.Mesh(new T.PlaneGeometry(h*1.75,h*1.75),new T.MeshBasicMaterial({map:ISIN,transparent:true,alphaTest:.3,side:T.DoubleSide,fog:false})); isik.position.set(0,0,0); const arka=yuz.clone(); arka.rotation.y=PI; arka.position.z=-.35; g.add(arka)
  const yz=new T.Mesh(new T.PlaneGeometry(w*1.1,w*.2),new T.MeshBasicMaterial({map:tuval(1100,200,(c,W,H)=>{ c.font='150px Anton'; c.textAlign='center'; c.lineJoin='round'; c.lineWidth=34; c.strokeStyle='#310633'; c.strokeText(ad,W/2,155,1040); c.fillStyle='#f4ff36'; c.fillText(ad,W/2,155,1040) }),transparent:true,alphaTest:.2,fog:false})); yz.position.set(0,h/2+w*.17,.5)
  g.add(isik,cer,yuz,yz); g.position.set(x,y+h/2,z); g.rotation.y=ry; grup.add(g); const nx=sin(ry), nz=cos(ry); let once=null
  return {git,x,y,z,nx,nz,adim(t,dt,D){ u.t.value=t; isik.rotation.z=t*.12; const n=(D.x-x)*nx+(D.z-z)*nz, l=(D.x-x)*nz-(D.z-z)*nx, yk=Math.hypot(n,l); u.g.value+=(Math.max(0,1-yk/26)-u.g.value)*Math.min(1,dt*5); const gec=once!==null&&once*n<=0&&abs(once-n)<6&&abs(l)<w/2+1.2&&D.y<y+h; once=n; return gec },sifirla(){ once=null }} }
