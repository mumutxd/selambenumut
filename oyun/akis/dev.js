// Yükseltiler, inişli demirler ve dev oyuncaklar: blok kalesi, cetvel köprü, merdivenler, üst katlardan yere inen raylar, tren, robot, roket
import * as T from 'three'
import {R,P,mesh,sil,top,kutu,halka,tuval,odaG,odaK,odaR,raylar,K,profil} from './oda.js'
import {H} from './arazi.js'
const {PI,sin,cos,atan2,hypot}=Math, p=[], q=[], ip=[] // p: gölgeli büyük parçalar, q: demirler
const k=(x,z,gx,gz,a,ek)=>{ const o=K(x,z,gx,gz,a,ek); odaK.push(o); return o }
const boru=(a,b,r,renk,hedef=q)=>{ const v=new T.Vector3().subVectors(b,a), l=v.length(), g=new T.CylinderGeometry(r,r,l,12), t=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())); hedef.push(P(g,renk,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,t.x,t.y,t.z)) }
// Kırıklı demir: noktalar arası birbirine bağlı raylar; ayak: yere inen direklerin yeri
export function demir(n,renk,ad,ayak=[],r=.32){ const V=n.map(v=>new T.Vector3(...v)), s=[]; for(let i=1;i<V.length;i++){ boru(V[i-1],V[i],r,renk); const o={a:[V[i-1].x,V[i-1].y+r+.08,V[i-1].z],b:[V[i].x,V[i].y+r+.08,V[i].z],n:ad,zin:1}; raylar.push(o); odaR.push(o); s.push(o) } s.forEach((o,i)=>{ o.ileri=s[i+1]||null; o.geri=s[i-1]||null }); for(const v of V) q.push(P(top(r*1.25,12,9),R.krem,v.x,v.y,v.z)); for(const [x,y,z,y0=0] of ayak) q.push(P(sil(r*.6,r*.6,y-y0,8),R.krem,x,(y+y0)/2,z),P(sil(r*2,r*2.4,.35,14),R.mor,x,y0+.17,z)) }
const rampa=(x,z,w,u,y0,y1,ry,r1,r2)=>{ p.push(P(profil([[-u/2,-.02],[-u/2,y0+.02],[u/2,y1],[u/2,-.02]],w),r1,x,0,z,0,ry),P(profil([[-u/2+.2,y0+.06],[-u/2+.2,y0+.1],[u/2-.2,y1+.05],[u/2-.2,y1]],w*.45),r2,x,0,z,0,ry)); k(x,z,w,u,y0,{b:y1,ry}) }
const harf=(h,r,b,x,y,z,ry)=>{ const m=new T.Mesh(new T.PlaneGeometry(b,b),new T.MeshBasicMaterial({map:tuval(256,256,c=>{ c.fillStyle=r; c.fillRect(0,0,256,256); c.strokeStyle=R.mor; c.lineWidth=12; c.strokeRect(24,24,208,208); c.fillStyle=R.mor; c.font='170px Anton'; c.textAlign='center'; c.fillText(h,128,190) })})); m.position.set(x,y,z); m.rotation.y=ry; odaG.add(m) }

// ================= Blok kalesi: rampa, iki kat, köprüye çıkış
{ const Z=-96, D=16, B=[R.sari,R.cam,R.pembe,R.mercan,R.lila,R.yesil]
  rampa(-133,Z,D,18,0,4.5,PI/2,R.mavi,R.krem)
  for(let i=0;i<4;i++) p.push(P(kutu(4.4,4.4,D),B[(i*2)%6],-121.7+i*4.5,2.25,Z)); k(-115,Z,18,D,4.5)
  rampa(-102,Z,D-6,8,4.5,9,PI/2,R.mercan,R.krem) 
  for(let i=0;i<6;i++) for(const y of [2.25,6.75]) p.push(P(kutu(4.4,4.4,D),B[(i+(y>4?3:0))%6],-95.7+i*4.5,y,Z)); k(-84.5,Z,27,D,9)
  ;['A','K','I','Ş'].forEach((h,i)=>harf(h,B[(i+4)%6],3.7,-91.2+i*4.5,6.75,Z+D/2+.06,0))
  for(const x of [-97,-72]){ p.push(P(sil(1.5,1.5,5,16),R.krem,x,11.5,Z-6.4),P(new T.ConeGeometry(2.3,3.4,16),R.mercan,x,15.7,Z-6.4)); k(x,Z-6.4,2.6,2.6,14) } p.push(P(kutu(23,1.2,1),R.krem,-84.5,13,Z-6.4),P(halka(3.4,.9,20,PI),R.pembe,-84.5,13.4,Z-6.4))
  // kaleden inen merdiven demiri ve kenar demiri
  demir([[-112,6.1,Z+6.6],[-124,6.1,Z+6.6],[-143,1.5,Z+6.6]],R.sari,'Kale demiri',[[-112,6.1,Z+6.6,4.5],[-123,6.1,Z+6.6,4.5],[-134,3.68,Z+6.6]]) }
// ================= Cetvel köprü: havuzun yanından boydan boya
{ const x=-74, z0=-88, z1=76, l=z1-z0, w=5.4; p.push(P(kutu(w,.6,l),R.sari,x,8.7,(z0+z1)/2)); for(let i=0;i<l/2;i++) p.push(P(kutu(i%5?.9:1.9,.08,.14),R.mor,x-w/2+(i%5?.45:.95),9.03,z0+1+i*2)); k(x,(z0+z1)/2,w,l,9,{ince:.65,n:'Cetvel köprü'})
  for(const z of [-24,0,24,74]) for(const s of [-1,1]) p.push(P(sil(.55,.55,8,6),s>0?R.mavi:R.mercan,x+s*2,4.6,z),P(new T.ConeGeometry(.55,.9,6),R.krem,x+s*2,.35,z,PI)); rampa(x,86,w,20,9,0,0,R.sari,R.mercan)
  demir([[x+w/2+.2,10.2,-60],[x+w/2+.2,10.2,60]],R.pembe,'Köprü demiri',[-58,-30,0,30,58].map(z=>[x+w/2+.2,10.2,z,8.8]),.22) }
// ================= Merdiven meydanı: rampa, sahanlık, on basamak, ortada kırıklı demir, yanda uzun set
{ const Z=106.6, G=9.6; rampa(-45,Z,G,16,0,6,PI/2,R.pembe,R.krem); p.push(P(kutu(14,6,G),R.lila,-30,3,Z),P(kutu(14,.3,G+.3),R.krem,-30,5.9,Z)); k(-30,Z,14,G,6)
  for(let i=0;i<10;i++){ const h=5.4-i*.6; if(h>.1){ p.push(P(kutu(2,h,G),i%2?R.mavi:R.cam,-22+i*2,h/2,Z),P(kutu(.35,.12,G+.1),R.sari,-21.2+i*2,h,Z)); } } k(-13,Z,G,20,6,{b:0,ry:PI/2})
  demir([[-33,7.5,Z],[-23,7.5,Z],[-14,4.7,Z],[-10,4.7,Z],[-1,1.5,Z],[6,1.5,Z]],R.mercan,'Kırık demir',[[-32,7.5,Z,6],[-23.5,7.5,Z,6],[-12,4.7,Z,3],[4.5,1.5,Z]])
  demir([[-34,7.2,Z-G/2+.4],[-22.6,7.2,Z-G/2+.4],[-1.5,1.3,Z-G/2+.4]],R.sari,'Merdiven demiri',[[-33,7.2,Z-G/2+.4,6],[-23,7.2,Z-G/2+.4,6],[-12,4.23,Z-G/2+.4,3]]) }
// ================= Üst kattan yere: üç dev iniş
demir([[-51,51.2,103],[-51,51.2,91],[-51,27,57],[-51,27,49],[-51,2.4,13]],R.cam,'Dev iniş',[[-51,51.2,101,50],[-51,51.2,93.4,50],[-51,27,53]],.36)
demir([[140,51.2,89],[140,51.2,74],[140,28,48],[140,28,40],[140,2.4,10]],R.pembe,'Plak inişi',[[140,51.2,87,50],[140,51.2,77,50],[140,28,44]],.36)
demir([[-146,47.2,-92],[-146,47.2,-75],[-146,25,-44],[-146,25,-36],[-146,2.4,-6]],R.sari,'Kaset inişi',[[-146,47.2,-90,46],[-146,47.2,-78,46],[-146,25,-40]],.36)
// ================= Dev oyuncaklar
// tren: vagonların üstünden geçilir
{ const x=149.5; rampa(x,33,6,10,0,4,0,R.mercan,R.krem); const vag=(z,r,l)=>{ p.push(P(kutu(6,2.7,l),r,x,2.6,z),P(kutu(6.4,.4,l+.3),R.krem,x,3.8,z)); for(const s of [-1,1]) for(const o of [-1,1]) p.push(P(sil(1.1,1.1,.6,18),R.mor,x+s*3,1.1,z+o*l*.3,0,0,PI/2),P(sil(.45,.45,.7,12),R.sari,x+s*3,1.1,z+o*l*.3,0,0,PI/2)); k(x,z,6.4,l+1.2,4) }; vag(43,R.mavi,9); vag(53.2,R.sari,9)
  vag(63.6,R.mercan,10); p.push(P(kutu(5.6,4.4,4),R.lila,x,6.1,60.6),P(kutu(6.4,.6,5),R.mor,x,8.5,60.6),P(sil(2.2,2.2,6,20),R.pembe,x,5.8,65.6,PI/2),P(sil(.7,1.1,2.4,14),R.sari,x,8.8,67),P(top(.9),R.sari,x,5.8,68.7),P(new T.ConeGeometry(3,2.4,4),R.sari,x,1.6,69.6,PI/2,PI/4)); k(x,60.6,6,5,8.8); k(x,65.8,4.6,6.4,8) ; for(const s of [-1,1]) p.push(P(kutu(.3,1.8,1.8),R.cam,x+s*2.8,6.6,60.6)) }
// robot
const rob=new T.Group(); { const a=[P(kutu(9,9,6.4),R.mavi,0,10.5,0),P(kutu(6,4.6,.5),R.krem,0,10.8,3.3),P(top(.6),R.mercan,-1.6,11.6,3.7),P(top(.6),R.sari,0,11.6,3.7),P(top(.6),R.yesil,1.6,11.6,3.7),P(kutu(4.4,.5,.3),R.mor,0,9.7,3.6),P(sil(1.3,1.3,1.6,14),R.gri,0,15.6,0)]; for(const s of [-1,1]) a.push(P(sil(1.2,1.2,5,14),R.gri,s*2.4,4,0),P(kutu(3.8,2.4,6.4),R.mercan,s*2.4,1.2,.8),P(top(1.7),R.sari,s*5.2,13,0),P(sil(.9,.9,5.4,12),R.gri,s*6.2,10.4,.6,-.15,0,s*.25),P(halka(1.4,.55,18,PI*1.5),R.mercan,s*6.9,6.9,1,0,s*.3,-PI*.25)); rob.add(mesh(a,{canli:true})) }
const kafa=new T.Group(); { const a=[P(kutu(7,5.4,5.6),R.lila,0,2.8,0),P(kutu(5.6,2.6,.4),R.mor,0,3.3,2.8),P(sil(.14,.14,2.4,8),R.mor,0,6.6,0),P(top(.7),R.mercan,0,8,0),P(kutu(3,.4,.3),R.mor,0,1.1,2.8)]; for(const s of [-1,1]) a.push(P(sil(.8,.8,.3,20),R.cam,s*1.4,3.3,3,PI/2),P(sil(1,1,.8,16),R.sari,s*3.8,2.8,0,0,0,PI/2)); kafa.add(mesh(a,{canli:true})); kafa.position.y=16.2; rob.add(kafa) } rob.position.set(-146,0,95); rob.rotation.y=2.25; odaG.add(rob); k(-146,95,9,7,16,{ry:2.25})
// roket ve halka kulesi
{ const x=148,z=96; p.push(P(sil(3.6,3.6,11,24),R.krem,x,9,z),P(sil(3.66,3.66,1.6,24),R.mercan,x,12.4,z),P(new T.ConeGeometry(3.6,6.4,24),R.mercan,x,17.7,z),P(top(.6),R.sari,x,21,z),P(sil(2.4,3.2,1.6,20),R.gri,x,2.9,z)); for(let i=0;i<4;i++){ const a=i*PI/2+PI/4; p.push(P(kutu(.6,6,3.4),R.mavi,x+cos(a)*4.4,3.6,z+sin(a)*4.4,0,-a+PI/2)) } const a=-2.2; p.push(P(sil(1.6,1.6,.5,22),R.mor,x+sin(a)*3.4,9.4,z+cos(a)*3.4,PI/2,0,-a),P(sil(1.2,1.2,.7,22),R.cam,x+sin(a)*3.4,9.4,z+cos(a)*3.4,PI/2,0,-a)); k(x,z,7,7,17) }
{ const x=147,z=-95; [[6,R.mercan],[5.2,R.sari],[4.4,R.cam],[3.6,R.pembe],[2.8,R.mavi]].forEach(([r,c],i)=>p.push(P(halka(r-1.2,1.35,32),c,x,1.35+i*2.5,z,PI/2),P(sil(r-1,r-1,2.2,24),c,x,1.35+i*2.5,z))); p.push(P(sil(.7,.7,3,12),R.krem,x,14.4,z),P(top(1.6),R.sari,x,16.4,z)); k(x,z,8.6,8.6,13) }
// zar ve yaylı kemer
{ const nok=(x,y,z,b,ry)=>{ const g=[P(kutu(b,b,b),R.krem)], d=b*.27, h=b/2, n=(...v)=>g.push(P(top(b*.085,10,8),R.mor,...v)); n(0,h,0); for(const s of [-1,1]){ n(s*d,s*d,h); n(0,0,h); n(h,s*d,d); n(h,s*d,-d); n(-h,s*d,s*d); n(s*d,d,-h); n(s*d,-d,-h); n(s*d,0,-h) } const m=mesh(g,{canli:true}); m.position.set(x,y,z); m.rotation.y=ry; m.castShadow=true; odaG.add(m); k(x,z,b,b,y+b/2,{ry}) }; nok(61.5,2.6,76,5.2,.3); nok(-64,2,60,4,-.4)
  const n=30; for(let i=0;i<=n;i++){ const a=i/n*PI, m=new T.Matrix4().makeBasis(new T.Vector3(0,0,1),new T.Vector3(cos(a),sin(a),0),new T.Vector3(-sin(a),cos(a),0)).setPosition(60+cos(a)*9,sin(a)*11,44), g=P(halka(1.8,.17,18),i%2?R.cam:R.pembe); g.applyMatrix4(m); g.attributes.yn.applyMatrix4?.(new T.Matrix4().extractRotation(m)); q.push(g) } }
for(const [a,o] of [[p,{canli:true}],[q,{canli:true,ince:true}]]){ const m=mesh(a,o); if(o.ince) m.castShadow=true; odaG.add(m) }
export function devAdim(t,D){ const a=atan2(D.x+146,D.z-95)-2.25, b=Math.atan2(sin(a),cos(a)); kafa.rotation.y+=(Math.max(-1.2,Math.min(1.2,b))-kafa.rotation.y)*.05; kafa.position.y=16.2+sin(t*2)*.12 }

// ================= Akış hattı: bütün odayı tek solukta dolaşan tur; yerdeki oklar onu gösterir
export const HAT=[[-30,106.6],[0,106.6],[40,96],[76,80],[105,64],[132,34],[128,2],[106,-36],[72,-64],[38,-72],[0,-82],[-40,-92],[-64,-74],[-100,-58],[-112,-30],[-104,10],[-110,50],[-84,52],[-63,76],[-57,99]]
export const hatYol=t=>{ const n=HAT.length, i=Math.floor(t), u=t-i, q=k=>HAT[((i+k)%n+n)%n], c=j=>{ const a=q(-1)[j],b=q(0)[j],e=q(1)[j],g=q(2)[j]; return .5*(2*b+(e-a)*u+(2*a-5*b+4*e-g)*u*u+(3*b-a-3*e+g)*u*u*u) }; return [c(0),c(1)] }
{ const v=[]; let son=null; for(let t=0;t<HAT.length;t+=.02){ const [x,z]=hatYol(t); if(son&&hypot(x-son[0],z-son[1])<5.5) continue; const [x2,z2]=hatYol(t+.02), l=hypot(x2-x,z2-z)||1, dx=(x2-x)/l, dz=(z2-z)/l, nx=dz, nz=-dx; son=[x,z]; if(odaK.some(k=>Math.abs((x-k.x)*k.c-(z-k.z)*k.s)<k.hx+1&&Math.abs((x-k.x)*k.s+(z-k.z)*k.c)<k.hz+1)) continue
    const N=(a,b)=>{ const X=x+dx*a+nx*b, Z=z+dz*a+nz*b; return [X,H(X,Z)+.07,Z] }, tip=N(1.3,0), ic=N(.2,0), sol=N(-.7,1.15), sag=N(-.7,-1.15), solu=N(.4,1.15), sagu=N(.4,-1.15); v.push(...tip,...sol,...solu, ...tip,...ic,...sol, ...tip,...sagu,...sag, ...tip,...sag,...ic) }
  const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(v,3)); const m=new T.Mesh(g,new T.MeshBasicMaterial({color:R.krem,transparent:true,opacity:.5,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4})); m.renderOrder=1; odaG.add(m) }
