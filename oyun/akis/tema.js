// Sert sokak görünümü: düz temiz renk, keskin kenarlı nane gölge, aydınlık gündüz. Bütün dünya bu tek boyayı kullanır.
import * as T from 'three'; import {AZ} from './kalite.js'
export const TEMA=true, GUNES=new T.Vector3(-.46,1,.52).normalize(), GUC=3
export const K2=typeof location!=='undefined'&&!/[?&]eski\b/.test(location.search)
const bir4=new T.DataTexture(new Uint8Array([150,110,95,255]),1,1); bir4.needsUpdate=true; const sif=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1); sif.needsUpdate=true
export const IH={value:bir4},IT={value:sif}
export const LAV=`float lvS(vec3 p){ return sin(p.x*.23+1.7*sin(p.z*.11))+sin(p.z*.27+1.4*sin(p.x*.13+p.y*.2))+sin((p.x+p.z)*.15+p.y*.3); }
float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float cz(float v,float w){ float a=fwidth(v)+1e-4; return 1.-smoothstep(w-a,w+a,abs(v)); }`
// egil: bitki, oyuncu yaklaşınca yana eğilir; kimse yaprağın içinden geçmez
export const OYU={value:new T.Vector3(0,-99,0)}
// desen: 'alb' rengini değiştiren GLSL; vP dünya konumu, vU doku konumu
export function cel({renk='#fff',map=null,desen='',ek='',ozn='',cift=0,ad='',saydam=0,golge=1,kendi=0,parlak=0,koseRenk=false,egil=0,dok=null}={}){
 const sab=[]; // renkler (ekran rengi) ve @sayı@ ile işaretli ölçüler gölgelendiriciye ayrı gönderilir: aynı desenin her rengi için yeni program derlenmez
 desen=desen.replace(/vec3\((\.?\d*\.?\d*),(\.?\d*\.?\d*),(\.?\d*\.?\d*)\)|@(-?[\d.]+)@/g,(_,a,b,c,n)=>{ sab.push(n!==undefined?new T.Vector3(+n,0,0):new T.Vector3(...[a,b,c].map(v=>Math.pow(+v,2.2)))); return `uSab[${sab.length-1}]${n!==undefined?'.x':''}` })
 const m=new T.MeshLambertMaterial({color:renk,map,side:cift?T.DoubleSide:T.FrontSide,vertexColors:koseRenk,name:ad}); if(saydam){ m.transparent=true; m.opacity=saydam; m.depthWrite=false }
 m.onBeforeCompile=s=>{ if(K2){ s.uniforms.uIH=IH; s.uniforms.uIT=IT } if(dok) Object.assign(s.uniforms,dok); if(sab.length) s.uniforms.uSab={value:sab}
  if(egil){ s.uniforms.uOyu=OYU; s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform vec3 uOyu;').replace('#include <begin_vertex>',`#include <begin_vertex>
   { mat4 MM=modelMatrix;
   #ifdef USE_INSTANCING
   MM=modelMatrix*instanceMatrix;
   #endif
   vec3 w=(MM*vec4(transformed,1.)).xyz; vec2 d=w.xz-uOyu.xz; float l=length(d)+.001, yk=w.y-uOyu.y, g=max(0.,3.4-l)*smoothstep(.05,.9,yk)*(1.-smoothstep(5.,10.,yk)); if(g>0.) transformed+=inverse(mat3(MM))*vec3(d.x/l*g,-.25*g,d.y/l*g); }`) }
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nvarying vec3 vP; varying vec2 vU; ${ozn?ozn[0]:''}`).replace('#include <fog_vertex>',`#include <fog_vertex>
   vec4 dp=vec4(transformed,1.);
   #ifdef USE_INSTANCING
   dp=instanceMatrix*dp;
   #endif
   vP=(modelMatrix*dp).xyz; ${ozn?ozn[1]:''} ${desen.includes('vU')?'vU=uv;':'vU=vec2(0.);'}`)
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vP; varying vec2 vU; ${K2?'uniform sampler2D uIH,uIT;':''} ${sab.length?`uniform vec3 uSab[${sab.length}];`:''} ${ozn?ozn[2]:''}\n${LAV}\n${ek}`).replace('#include <map_fragment>',`${egil?'{ float kd=length(vViewPosition); if(kd<6.5&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>(kd-3.5)/3.) discard; }':''}
  #ifdef USE_MAP
   vec4 mt=texture2D(map,vMapUv,${ad==='canavar'?'0.':'-.6'}); diffuseColor*=mt; { float l=dot(diffuseColor.rgb,vec3(.3,.59,.11)); diffuseColor.rgb=pow(max(mix(vec3(l),diffuseColor.rgb,1.22),0.),vec3(.82)); }
  #endif`).replace('#include <opaque_fragment>',`
   vec3 alb=diffuseColor.rgb, wn=inverseTransformDirection(normal,viewMatrix); ${K2?`float ao=1.;
 float isl=${parlak?.6:.1},pr=${parlak?.3:.6},sss=0.,kb=0.;`:''} ${desen}
   float gn=dot(reflectedLight.directDiffuse,vec3(1.))/(dot(diffuseColor.rgb,vec3(1.))+1e-4)*${(Math.PI/GUC).toFixed(4)}, aw=fwidth(gn)*.8+.012;
   float gunes=${golge?'smoothstep(.16-aw,.16+aw,gn)':'1.'};
   vec3 nane=mix(vec3(.47,.70,.76),vec3(.60,.82,.85),smoothstep(-.2,.75,wn.y)), isik=vec3(1.05,1.02,.96); { float mx=max(alb.r,max(alb.g,alb.b)), dy=clamp((alb.r-alb.b)/(mx+.001),0.,1.); nane=mix(nane,vec3(.70,.60,.74),dy*.85); }
   ${K2&&!kendi?YUMUSAK:`outgoingLight=${kendi?'alb':'alb*mix(nane,isik,gunes)'};`}
   ${parlak&&!K2?`{ vec3 vd=normalize(vViewPosition), gl=normalize(directionalLights[0].direction+vd); outgoingLight+=vec3(1.,.97,.88)*${(.34*parlak).toFixed(3)}*smoothstep(.965,.975,dot(normal,gl))*gunes; float kn=1.-max(dot(normal,vd),0.); outgoingLight+=alb*.35*smoothstep(.62,.70,kn)*smoothstep(-.1,.5,wn.y); }`:''}
   #include <opaque_fragment>`) }
 m.customProgramCacheKey=()=>(K2?'k2':'')+'cel'+desen+ek+(ozn?ozn.join():'')+golge+kendi+parlak+egil+(map?(ad==='canavar'):''); return m }
// K2: yumuşak iç ışık. Pencereden yatık giren güneş, sıcak yansıma, ıslak yüzeyde pencere parıltısı.
const YUMUSAK=AZ?`{ vec3 V=normalize(vViewPosition), L=directionalLights[0].direction, N=normal; float nl0=max(dot(N,L),0.), sh=clamp(gn/max(nl0,.10),0.,1.); vec3 wN=wn; float pen=1.; if(vP.z<1.5&&vP.y<77.5){ vec2 w=vec2(vP.x+.62*vP.z,vP.y-.50*vP.z); float yu=.6+.030*abs(vP.z); vec2 k=abs(vec2(mod(w.x+20.,86.)-43.,w.y-40.))-vec2(23.,25.); float p=1.-smoothstep(-yu,yu,max(k.x,k.y)); pen=mix(.20,1.,p); }
 float nl=max((dot(N,L)+.22)/1.22,0.); vec2 hu=(vP.xz+vec2(320.,260.))/vec2(640.,540.); vec4 ih=texture2D(uIH,vec2(hu.x,1.-hu.y)); float yk=vP.y-texture2D(uIT,hu).r, dis=step(1.5,vP.z), yy=smoothstep(0.,15.,yk); ao*=mix(max(ih.a,.72*step(abs(wN.y),.35)*(1.-dis)),1.,yy);
 vec3 gunesR=mix(vec3(1.62,1.20,.72),vec3(1.32,1.16,.86),dis), usti=mix(vec3(.82,.70,.62),vec3(.80,.88,.95),dis), alti=mix(vec3(.74,.50,.38),vec3(.58,.62,.42),dis); alti=mix(alti,ih.rgb*1.25+.06,.65*(1.-yy*.7)); usti=mix(usti,usti*(.72+ih.rgb*.8),.5*(1.-yy));
 vec3 c=alb*(gunesR*nl*sh*pen*mix(.7,1.,ao)+mix(alti,usti,wN.y*.5+.5)*ao*mix(.80,.74,dis)); float yn=1.-abs(dot(N,V)); c+=alb*sqrt(alb)*sss*vec3(.42,.20,.16)*yn*mix(.5,1.,ao)+vec3(.72,.60,.54)*(.045+.9*yn*yn*yn*yn*yn)*isl*mix(.4,1.,ao);
 outgoingLight=c/(1.+max(c-.72,0.)*.55); }`:`{ vec3 V=normalize(vViewPosition), L=directionalLights[0].direction, N=normal; float nl0=max(dot(normal,L),0.), sh=clamp(gn/max(nl0,.10),0.,1.);
 if(kb!=0.){ vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,N),r2=cross(N,px); float d=dot(px,r1); vec3 g=sign(d)*(dFdx(kb)*r1+dFdy(kb)*r2); N=normalize(max(abs(d),1e-6)*N-g); }
 vec3 wN=inverseTransformDirection(N,viewMatrix); float pen=1.; if(vP.z<1.5&&vP.y<77.5){ vec2 w=vec2(vP.x+.62*vP.z,vP.y-.50*vP.z); float yu=.6+.030*abs(vP.z); vec2 k=abs(vec2(mod(w.x+20.,86.)-43.,w.y-40.))-vec2(23.,25.); float p=1.-smoothstep(-yu,yu,max(k.x,k.y)); p*=smoothstep(.0,yu,abs(mod(w.x+20.,86.)-43.)-.9)*.35+.65; pen=mix(.20,1.,p); }
 float nl=max((dot(N,L)+.22)/1.22,0.); vec2 hu=(vP.xz+wN.xz*3.5*step(abs(wN.y),.5)+vec2(320.,260.))/vec2(640.,540.); vec4 ih=texture2D(uIH,vec2(hu.x,1.-hu.y)); float yk=vP.y-texture2D(uIT,hu).r, dis=step(1.5,vP.z), yy=smoothstep(0.,15.,yk); ao*=mix(max(ih.a,.72*step(abs(wN.y),.35)*(1.-dis)),1.,yy);
 vec3 gunesR=mix(vec3(1.62,1.20,.72),vec3(1.32,1.16,.86),dis), usti=mix(vec3(.82,.70,.62),vec3(.80,.88,.95),dis), alti=mix(vec3(.74,.50,.38),vec3(.58,.62,.42),dis); alti=mix(alti,ih.rgb*1.25+.06,.65*(1.-yy*.7)); usti=mix(usti,usti*(.72+ih.rgb*.8),.5*(1.-yy));
 vec3 dol=mix(alti,usti,wN.y*.5+.5)*ao; vec3 c=alb*(gunesR*nl*sh*pen*mix(.7,1.,ao)+dol*mix(.80,.74,dis)); c+=alb*sqrt(alb)*sss*vec3(.42,.20,.16)*(1.-abs(dot(N,V)))*mix(.5,1.,ao);
 vec3 R=inverseTransformDirection(reflect(-V,N),viewMatrix), E=mix(vec3(.50,.33,.27),vec3(.92,.86,.82),smoothstep(-.3,.6,R.y)); float pc=smoothstep(.80-pr,.80+pr*.4,dot(normalize(R.xz+1e-4),vec2(-.35,.94)))*smoothstep(-.05,.25,R.y)*(1.-smoothstep(.62,.62+pr,R.y)); E+=pc*vec3(1.7,1.5,1.2);
 float F=.045+.955*pow(1.-max(dot(N,V),0.),5.); c+=E*F*isl*mix(.4,1.,ao); float us=mix(260.,10.,sqrt(pr)); c+=vec3(1.,.93,.8)*pow(max(dot(N,normalize(L+V)),0.),us)*isl*(.12+.55*(1.-pr))*sh*mix(.35,1.,pen);
 outgoingLight=c/(1.+max(c-.72,0.)*.55); }`
export const temaBoya=()=>{}, temaRenk=()=>'', temaIsik=I=>I, temaKur=c=>{ c.toneMapping=T.NoToneMapping }
