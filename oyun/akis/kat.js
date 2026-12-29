// Yukarı kat: duvardan sarkan geniş asma kat ve dört ada. Uçarak konulur, üstünde kayılır, kenarından atlayıp yeniden uçulur
import * as T from 'three'
import {R,P,mesh,sil,top,kutu,halka,odaG,odaK,odaR,raylar,K,profil,egriP,RP,L} from './oda.js'
const {PI,sin,cos}=Math, TAVAN=74, Y=50, p=[], ipl=[]
export const katlar=[]
const kati=(ad,x,z,w,d,y,ek={})=>{ const k=K(x,z,w,d,y,{ince:1.8,n:ad,...ek}); if(ek.ince===undefined||ek.kat){ k.kat=ad; katlar.push(k) } odaK.push(k); return k }
const esya=(x,z,w,d,a,ek)=>{ const k=K(x,z,w,d,a,ek); odaK.push(k); return k }, ip=(x,y,z,r=.14)=>ipl.push(P(sil(r,r,TAVAN-y,6),R.krem,x,(TAVAN+y)/2,z))
// ---- Asma kat
kati('Asma kat',0,109,132,33,Y)
for(let i=0;i<22;i++) p.push(P(kutu(5.94,1.1,32.4),['#f2b78c','#f6c29a','#ecab7e'][i%3],-63+i*6,Y-.56,109))
p.push(P(kutu(132.6,1.7,.9),R.sari,0,Y-.7,92.4),P(kutu(.9,1.7,33),R.sari,-66,Y-.7,109),P(kutu(.9,1.7,33),R.sari,66,Y-.7,109)); for(const x of [-65,-22,22,65]) ip(x,Y,92.6,.2)
for(const s of [-1,1]){ const x=s*(66-L/2), ry=s*PI/2, e=egriP(RP,L), dol=[[0,-.05],...e.slice(1),[L,-.05]].map(([r,h])=>[r-L/2,h]), yuz=e.map(([r,h])=>[r-L/2,h+.03]).concat(e.map(([r,h])=>[r-L/2,h+.06]).reverse()); p.push(P(profil(dol,31),s>0?R.mavi:R.mercan,x,Y,109,0,ry),P(profil(yuz,24),R.krem,x,Y,109,0,ry)); esya(x,109,31,L,0,{egri:RP,ry,y0:Y,ince:3}) }
p.push(P(profil([[-4.5,-.02],[-4.5,2.4],[4.5,-.02]],10),R.sari,0,Y,97.5),P(profil([[-4.4,2.43],[-4.4,2.47],[4.2,.12],[4.2,.08]],3),R.mercan,0,Y,97.5)); esya(0,97.5,10,9,Y+2.4,{b:Y,ince:2.4}) // uçuş rampası
for(const [x,c] of [[-30,R.cam],[30,R.pembe]]){ p.push(P(sil(.34,.34,24,14),c,x,Y+1.45,104,0,0,PI/2),P(new T.ConeGeometry(.34,1.2,14),R.krem,x+12.6,Y+1.45,104,0,0,-PI/2)); for(const q of [-9,0,9]) p.push(P(kutu(.5,1.2,1.1),R.mor,x+q,Y+.6,104)); const r={a:[x-12.4,Y+1.85,104],b:[x+12.8,Y+1.85,104],n:'Kalem'}; raylar.push(r); odaR.push(r) }
{ const n=10; for(let i=0;i<n;i++) p.push(P(new T.ConeGeometry(5.4,9,2,1,true,i/n*PI*2,PI*2/n),i%2?R.krem:R.mercan,22,Y+4.5,118)); p.push(P(top(.6),R.sari,22,Y+9.2,118)); esya(22,118,7.4,7.4,Y+7,{ince:7}) } // çadır
p.push(P(top(1,24,16),R.lila,44,Y+1.1,117,0,0,0,3.8,1.5,3.6),P(top(1,18,12),R.lila,45.4,Y+2.1,118.2,0,0,0,2.3,1.2,2.1)); esya(44,117,6,5.8,Y+2.2,{zipla:1.25,n:'Armut koltuk',ince:2.2})
p.push(P(sil(.5,.8,5,16),R.mavi,-46,Y+4.4,117,PI/2-.35),P(sil(.95,.95,.7,16),R.sari,-46,Y+5.3,114.6,PI/2-.35)); for(let i=0;i<3;i++){ const a=i*2.1; p.push(P(sil(.12,.12,4.4),R.mor,-46+cos(a)*.9,Y+2.1,117+sin(a)*.9,-sin(a)*.4,0,cos(a)*.4)) } esya(-46,117,2.6,3,Y+4.4,{ince:4.4})
// ışık dizisi
const am=[]; for(let i=0;i<=52;i++){ const x=-65+i*2.5, q=((x+65)%43.3)/43.3, y=70-9*4*q*(1-q)*.7; am.push(P(top(.42,10,8),[R.sari,R.pembe,R.cam,R.mercan][i%4],x,y,92.6)) }
// ---- Adalar
const ada=(ad,x,y,z,w,d,par,ek)=>{ kati(ad,x,z,w,d,y,ek); for(const g of par) p.push(g); for(const a of [-1,1]) for(const b of [-1,1]) ip(x+a*(w/2-.6),y,z+b*(d/2-.6)) }
ada('Kitap adası',138,42,-86,24,20,[P(kutu(24.6,.6,20.6),R.mavi,138,41.7,-86),P(kutu(23.6,1.5,19.6),R.krem,138.3,40.7,-86),P(kutu(24.6,.6,20.6),R.mavi,138,39.7,-86),P(kutu(.7,2.6,20.6),R.mavi,126,40.7,-86),P(kutu(13,.12,5),R.sari,138,42.04,-88),P(kutu(9,.12,1),R.mercan,138,42.04,-82)])
ada('Kaset adası',-138,46,-86,28,18,[P(kutu(28,2,18),R.pembe,-138,45,-86),P(kutu(22,.1,9),R.krem,-138,46.02,-87.5),P(kutu(11,.12,4),R.mor,-138,46.05,-87.5),P(sil(1.5,1.5,.16,20),R.sari,-141.5,46.07,-87.5),P(sil(1.5,1.5,.16,20),R.sari,-134.5,46.07,-87.5)])
ada('Trambolin',-140,40,88,15,15,[P(new T.TorusGeometry(9,.9,10,40),R.sari,-140,39.7,88,PI/2),P(sil(8.6,8.6,.5,40),R.mavi,-140,39.75,88),P(sil(4,4,.54,32),R.cam,-140,39.76,88)],{zipla:1.25,ince:1.8,kat:1})
ada('Plak adası',140,50,84,17,17,[P(sil(11,11,.9,48),R.mor,140,49.55,84),...[9.4,7.8,6.2].map(r=>P(new T.TorusGeometry(r,.07,5,48),R.gri,140,50.02,84,PI/2)),P(sil(4,4,.94,32),R.mercan,140,49.56,84),P(sil(.6,.6,1,16),R.krem,140,49.6,84)])
for(const [a,o] of [[p,{canli:true}],[ipl,{canli:true,ince:true}],[am,{canli:true,ince:true}]]){ const m=mesh(a,o); m.castShadow=false; odaG.add(m) }
// Uçarken kenarına az kala yukarı taşır, içine çarpmazsın
export function katYardim(D,dt){ for(const k of katlar){ const a=Math.abs(D.x-k.x)-k.hx, b=Math.abs(D.z-k.z)-k.hz; if(Math.max(a,b)>0&&a<9&&b<9&&D.y<k.a+.5&&D.y>k.a-6&&(k.x-D.x)*D.vx+(k.z-D.z)*D.vz>0){ D.y+=20*dt; D.pit=Math.max(D.pit,.05) } } }
