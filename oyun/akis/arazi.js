// Evin zemini baştan sona kaykay parkı: oda katları, kıvrık duvar dipleri, çukurlar, tümsekler. Sürüş, kamera ve görüntü aynı H'yi kullanır.
// Birim: karakter yaklaşık 2,6 boyunda. Ölçüler 1,5'in katı; park.js örgüsü bu aralıkla çizer.
const {abs,min,max,hypot,sqrt,sin,cos,PI}=Math
export const GX=390, GZ=240, KOSE=27, KAL=3, KR=15, KL=13.5, UST=KR-sqrt(KR*KR-KL*KL), W={ad:'oda',y:0}
export const sm=(a,b,x)=>{ const t=max(0,min(1,(x-a)/(b-a))); return t*t*(3-2*t) }
// İç duvarlar [x1,z1,x2,z2]; aralarındaki boşluklar geniş kapılar
export const DX=-54, DZ=-27, DUVAR=[[DX,-240,DX,-175],[DX,-85,DX,78],[DX,172,DX,240],[-288,DZ,DX,DZ]]
export const ODALAR=[{ad:'Genç odası',y:20,o:[-190,-112],i:(x,z)=>x<DX&&z<DZ},{ad:'Salon',y:9,o:[180,110],i:x=>x>=DX},{ad:'Mutfak',y:0,o:[-300,100],i:(x,z)=>x<DX&&z>=DZ},{ad:'Uçuş odası',y:9,o:[150,373],i:(x,z)=>z>244}]
// Eski oda: salonun güney kapısından girilir. EX,EZ ortası; içindeki her şey eski ölçüsüyle durur
export const EX=150, EZ=373, EGX=170, EGZ=125, EK=48, KAPI=45
export const odaBul=(x,z)=>z>244?3:x>=DX?1:z<DZ?0:2
const dis=(x,z)=>{ const a=abs(x)-GX+KOSE, b=abs(z)-GZ+KOSE; return hypot(max(a,0),max(b,0))+min(max(a,b),0)-KOSE }
const eskiD=(x,z)=>{ const a=abs(x-EX)-EGX+EK, b=abs(z-EZ)-EGZ+EK; return hypot(max(a,0),max(b,0))+min(max(a,b),0)-EK }
export const kenar=(x,z)=>{ let m=dis(x,z); if(z>200) m=min(m,eskiD(x,z),max(abs(x-EX)-KAPI,225-z,z-263)); if(x<DX+20) for(const [a,b,c,d] of DUVAR){ const u=c-a, v=d-b, t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v))); m=max(m,KAL-hypot(x-a-u*t,z-b-v*t)) } return m } // eksi: içeride
// Kat yükseklikleri; kapılardan sonra yumuşak inişle birleşir
const ara=(v,a,b,p)=>sm(a-p,a,v)*sm(b+p,b,v)
export function kat(x,z){ if(x>=DX) return 9+11*sm(12,-48,x)*ara(z,-172,-88,18); if(z<DZ) return 20; return 9*sm(-114,-60,x)*ara(z,81,169,18)+20*sm(84,-18,z)*sm(-268,-288,x) }
// ---- Çukurlar: s eksi içeride. R duvar yarıçapı, cik yumuşak çıkış payı, cl çıkış boyu
const yumB=(a,b,k)=>{ const h=max(0,k-abs(a-b))/k; return min(a,b)-h*h*k*.25 }
const YIL=[[0,-12],[26,-21],[52,-24],[78,-18],[105,-8],[132,3],[160,8],[190,6],[216,0]]
const cizgiD=(L,x,z)=>{ let m=1e9; for(let i=1;i<L.length;i++){ const [a,b]=L[i-1], u=L[i][0]-a, v=L[i][1]-b, t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v))), p=x-a-u*t, q=z-b-v*t; m=min(m,p*p+q*q) } return sqrt(m) }
export const atkiZ=x=>-82+10*sin(x*.06), ATK=Array.from({length:21},(_,i)=>[-50+i*4.3,atkiZ(-50+i*4.3)])
export const CUKUR=[
 {ad:'Mürekkep çukuru',oda:0,R:10.5,kutu:[-154,-178,-80,-114],ic:[-128,-151],s:(x,z)=>yumB(hypot(x+128,z+151)-19,hypot(x+102,z+141)-14,10),cik:x=>sm(-136,-144,x),cl:14},
 {ad:'Halı havuzu',oda:1,R:15,kutu:[198,-88,296,84],ic:[246,-45],s:(x,z)=>yumB(yumB(hypot(x-246,z+45)-31.5,hypot(x-259,z)-24,10),hypot(x-240,z-42)-28.5,10),cik:(x,z)=>sm(266,276,x)*sm(-24,-12,z),cl:20},
 {ad:'Koltuk altı',oda:1,R:9.5,kutu:[-15,-42,225,24],ic:[52,-24],s:(x,z)=>cizgiD(YIL,x,z)-10.5,cik:x=>sm(8,-2,x),cl:14},
 {ad:'Masa altı çanağı',oda:2,R:12,kutu:[-237,24,-173,88],ic:[-205,56],s:(x,z)=>hypot(x+205,z-56)-25.5,cik:x=>sm(-193,-185,x),cl:18},
 {ad:'Tava',oda:2,R:13.5,kutu:[-292,111,-126,169],ic:[-210,140],s:(x,z)=>hypot(x-max(-262,min(-156,x)),z-140)-21,cik:x=>max(sm(-162,-152,x),sm(-256,-266,x)),cl:22},
 {ad:'Kaşık',oda:2,R:10.5,kutu:[-348,108,-302,156],ic:[-325,132],s:(x,z)=>hypot(x+325,z-132)-18,cik:(x,z)=>sm(126,119,z),cl:14},
 ...[{ad:'Eski havuz',kutu:[-150,-84,-72,82],ic:[-113,-46],s:(x,z)=>yumB(yumB(hypot(x+113,z+46)-29,hypot(x+101,z-2)-20,9),hypot(x+115,z-46)-27,9),R:(x,z)=>14-5.5*sm(-40,40,z),cik:(x,z)=>sm(-104,-94,x)*sm(16,9,abs(z-50)),cl:18},
  {ad:'Atkı',kutu:[-72,-114,58,-50],ic:[-8,-86.6],s:(x,z)=>cizgiD(ATK,x,z)-14,R:12,cik:x=>sm(-50,-58,x)+sm(36,44,x),cl:13},
  {ad:'Tabak',y:4,kutu:[58,-84,154,12],ic:[106,-36],s:(x,z)=>hypot(x-106,z+36)-33,R:13,cik:(x,z)=>{ const a=Math.atan2(z+36,x-106), f=b=>abs(Math.atan2(sin(a-b),cos(a-b))); return max(sm(.55,.25,f(-2.453)),sm(.55,.25,f(1.046))) },cl:17}].map(p=>({...p,oda:3,kutu:[p.kutu[0]+EX,p.kutu[1]+EZ,p.kutu[2]+EX,p.kutu[3]+EZ],ic:[p.ic[0]+EX,p.ic[1]+EZ],s:(x,z)=>p.s(x-EX,z-EZ),R:p.R.call?(x,z)=>p.R(x-EX,z-EZ):p.R,cik:(x,z)=>p.cik(x-EX,z-EZ)}))]
const icinde=(p,x,z)=>x>p.kutu[0]&&x<p.kutu[2]&&z>p.kutu[1]&&z<p.kutu[3]
export const cukurBul=(x,z)=>{ let b=null, m=0; for(const p of CUKUR) if(icinde(p,x,z)){ const h=cukurH(p,x,z); if(h<m){ m=h; b=p } } return b }
export const cukurS=(x,z)=>{ let m=99; for(const p of CUKUR) if(icinde(p,x,z)) m=min(m,p.s(x,z)); return m }
export function cukurH(p,x,z){ const d=-p.s(x,z); if(d<=0) return 0; const R=p.R.call?p.R(x,z):p.R, L=.9*R, D=.564*R, w=p.cik?p.cik(x,z):0; let h=d>=L?-D:-D+R-sqrt(R*R-(L-d)*(L-d)); if(w) h+=(-D*sm(0,p.cl,d)-h)*min(1,w); return h }
// ---- Tümsekler: kutu [x0,z0,x1,z1], h(x,z) yükseklik
const piramit=(ad,oda,x,z,a,L,h)=>({ad,oda,x,z,kutu:[x-a-L,z-a-L,x+a+L,z+a+L],ust:h,h:(X,Z)=>h*max(0,min(1,(a+L-max(abs(X-x),abs(Z-z)))/L))})
const sirt=(ad,oda,x,z0,z1,R,r,p)=>({ad,oda,x,z:(z0+z1)/2,kutu:[x-r-1.5,z0,x+r+1.5,z1],ust:R-sqrt(R*R-r*r),h:(X,Z)=>{ const q=max(0,min(r,r+1.5-abs(X-x))); return (R-sqrt(R*R-q*q))*sm(z0,z0+p,Z)*sm(z1,z1-p,Z) }})
export const TUMSEK=[
 piramit('Sözlük',0,-207,-129,6,12,4.5),
 sirt('Sırt yastığı',1,60,-211.5,-130.5,16.5,10.5,15), piramit('Minder',1,150,-168,9,15,6),
 {ad:'Dalga halı',oda:1,x:87,z:138,kutu:[30,102,144,174],ust:3.4,h:(X,Z)=>1.7*(1-cos((X-30)*2*PI/28.5))*sm(102,111,Z)*sm(174,165,Z)},
 piramit('Peynir',2,-105,67.5,6,9,3),
 sirt('Yorgan',1,45,36,96,16.5,10.5,15), piramit('Zar',1,172.5,91.5,4.5,9,4.5),
 {ad:'Tabak yamacı',oda:3,x:EX+106,z:EZ-36,r:46,kutu:[EX+57,EZ-85,EX+155,EZ+13],ust:4,h:(X,Z)=>4*sm(45,36,hypot(X-EX-106,Z-EZ+36))},
 {ad:'Dev yastık',oda:3,x:EX+105,z:EZ+64,r:37,kutu:[EX+67,EZ+26,EX+143,EZ+102],ust:8,h:(X,Z)=>{ const r=hypot(X-EX-105,Z-EZ-64); return r<36?4*(1+cos(PI*r/36)):0 }},
 {ad:'Dalga minderi',oda:3,x:EX,z:EZ+81,kutu:[EX-57,EZ+60.5,EX+55.5,EZ+101],ust:3.5,h:(X,Z)=>{ X-=EX; Z-=EZ; return sm(-56,-45,X)*sm(54,43,X)*sm(62,70,Z)*sm(100,92,Z)*1.75*(1-cos(X*2*PI/22)) }}]
export const tumBul=(x,z)=>TUMSEK.find(t=>x>t.kutu[0]&&x<t.kutu[2]&&z>t.kutu[1]&&z<t.kutu[3]&&(!t.r||hypot(x-t.x,z-t.z)<t.r))
export function H(x,z){ let h=kat(x,z), c=0; for(const p of CUKUR) if(icinde(p,x,z)) c=min(c,cukurH(p,x,z)); h+=c; const t=tumBul(x,z); if(t) h+=t.h(x,z); const d=kenar(x,z)+KL; if(d>0) h+=d<KL?KR-sqrt(KR*KR-d*d):UST; return h }
export const egim=(x,z,o)=>{ const e=.06; o.gx=(H(x+e,z)-H(x-e,z))/(2*e); o.gz=(H(x,z+e)-H(x,z-e))/(2*e); return o }
