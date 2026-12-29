// Zeminin tek yüzeyi: yumuşak tepeler + duvar dibinde yukarı kıvrılan kenar. Sürüş, kamera, boya ve görüntü aynı H'yi kullanır.
const {abs,min,max,hypot,sqrt,sin,cos,PI}=Math
export const GX=170, GZ=125, KOSE=48, KR=15, KL=13.2, UST=KR-sqrt(KR*KR-KL*KL)
export const sm=(a,b,x)=>{ const t=max(0,min(1,(x-a)/(b-a))); return t*t*(3-2*t) }
const ana=(x,z)=>{ const a=abs(x)-GX+KOSE, b=abs(z)-GZ+KOSE; return hypot(max(a,0),max(b,0))+min(max(a,b),0)-KOSE } // içeride eksi
// ---- Gizli odalar: duvarın dibindeki deliklerden girilir. o duvardaki orta nokta, ry dışarı yön, kapi deliklerin yeri, h iç tepeler
export const KR2=9, KL2=7.9, UST2=KR2-sqrt(KR2*KR2-KL2*KL2), W={ad:'oda',y:0}
export const GIZLI=[
 {ad:'Akvaryum',o:[-GX,58],ry:-PI/2,hw:36,dep:58,tav:40,kapi:[-12,12],h:(a,b)=>.9*(1+sin(a*.19+1)*cos(b*.23))},
 {ad:'Fare deliği',o:[GX,20],ry:PI/2,hw:30,dep:50,tav:26,kapi:[0]},
 {ad:'Prizin içi',o:[110,-GZ],ry:PI,hw:30,dep:54,tav:32,kapi:[0]},
 {ad:'Masal kitabı',o:[104,GZ],ry:0,hw:30,dep:56,tav:32,kapi:[0],h:(a,b)=>{ let h=0; for(const [x,z,r,y] of [[-13,24,11,3],[13,32,12,3.6],[-9,42,10,2.6]]){ const d=hypot(a-x,b-z); if(d<r) h+=y*.5*(1+cos(PI*d/r)) } return h }}]
for(const g of GIZLI){ g.s=Math.round(sin(g.ry)); g.c=Math.round(cos(g.ry)); g.dun=(a,b)=>[g.o[0]+a*g.c+b*g.s,g.o[1]-a*g.s+b*g.c] }
export const YE={a:0,b:0}
export function gizliBul(x,z){ if(abs(x)<GX-17&&abs(z)<GZ-17) return null; for(const g of GIZLI){ const X=x-g.o[0],Z=z-g.o[1],a=X*g.c-Z*g.s,b=X*g.s+Z*g.c; if(b>-16&&b<g.dep+16&&abs(a)<g.hw+10){ YE.a=a; YE.b=b; return g } } return null }
export const gizliS=(g,a,b)=>{ const X=abs(a)-g.hw+14, Y=abs(b-4-g.dep/2)-g.dep/2+14; return hypot(max(X,0),max(Y,0))+min(max(X,Y),0)-14 }
const kenarO=(x,z)=>{ const m=ana(x,z), g=gizliBul(x,z); if(!g||W.y>6.9&&m<.6) return m; const {a,b}=YE; let k=min(m,gizliS(g,a,b)); for(const d of g.kapi) k=min(k,max(abs(a-d)-6.5,b-24,-b-15)); return k }
export const atkiZ=x=>-82+10*sin(x*.06)
// ---- Çukurlar: s eksi içeride; duvarı daire yayı, dudağı dik. R duvar yarıçapı, y dudak yüksekliği, cik yumuşak çıkış payı
const ATK=Array.from({length:21},(_,i)=>{ const x=-50+i*4.3; return [x,atkiZ(x)] })
const yolD=(x,z)=>{ let m=1e9; for(let i=1;i<ATK.length;i++){ const a=ATK[i-1], b=ATK[i], ux=b[0]-a[0], uz=b[1]-a[1], t=max(0,min(1,((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz))), p=x-a[0]-ux*t, q=z-a[1]-uz*t; m=min(m,p*p+q*q) } return sqrt(m) }
const yumB=(a,b,k)=>{ const h=max(0,k-abs(a-b))/k; return min(a,b)-h*h*k*.25 }
export const CUKUR=[
 {ad:'Havuz',y:0,pay:4.4,kutu:[-150,-84,-72,82],ic:[-113,-46],s:(x,z)=>yumB(yumB(hypot(x+113,z+46)-29,hypot(x+101,z-2)-20,9),hypot(x+115,z-46)-27,9),R:(x,z)=>14-5.5*sm(-40,40,z),cik:(x,z)=>sm(-104,-94,x)*sm(16,9,abs(z-50)),cl:18},
 {ad:'Atkı',y:0,pay:4.4,kutu:[-72,-114,58,-50],ic:[-8,atkiZ(-8)],s:(x,z)=>yolD(x,z)-14,R:()=>12,cik:x=>sm(-50,-58,x)+sm(36,44,x),cl:13},
 {ad:'Tabak',y:4,pay:15.4,kutu:[56,-86,156,14],ic:[106,-36],s:(x,z)=>hypot(x-106,z+36)-33,R:()=>13,cik:(x,z)=>{ const a=Math.atan2(z+36,x-106), f=b=>abs(Math.atan2(sin(a-b),cos(a-b))); return max(sm(.55,.25,f(-2.453)),sm(.55,.25,f(1.046))) },cl:17}] // tabağın iki ağzı: yastıktan giriş, atkıya çıkış
const icinde=(p,x,z)=>x>p.kutu[0]&&x<p.kutu[2]&&z>p.kutu[1]&&z<p.kutu[3]
export const cukurS=(x,z)=>{ let m=99; for(const p of CUKUR) if(icinde(p,x,z)) m=min(m,p.s(x,z)); return m }
export const cukurP=(x,z)=>{ let m=99; for(const p of CUKUR) if(icinde(p,x,z)) m=min(m,p.s(x,z)-p.pay); return m }
function cukurH(p,x,z){ if(!icinde(p,x,z)) return 0; const d=-p.s(x,z); if(d<=0) return 0; const R=p.R(x,z), L=.9*R, D=.564*R, w=p.cik(x,z); let h=d>=L?-D:-D+R-sqrt(R*R-(L-d)*(L-d)); if(w) h+=(-D*sm(0,p.cl,d)-h)*min(1,w); return h }
function odaH(x,z){ let h=0; for(const p of CUKUR) h+=cukurH(p,x,z)
  { const r=hypot(x-106,z+36); if(r<48) h+=4*sm(45,36,r) } // tabağın dış yamacı
  { const w=sm(-56,-45,x)*sm(54,43,x)*sm(62,70,z)*sm(100,92,z); if(w) h+=w*1.75*(1-cos(x*2*PI/22)) } // dalga minderi
  { const r=hypot(x-105,z-64); if(r<36) h+=4*(1+cos(PI*r/36)) } // yastık
  const d=ana(x,z)+KL; if(d>0){ let y=d<KL?KR-sqrt(KR*KR-d*d):UST; const g=gizliBul(x,z)
    if(g){ const {a,b}=YE; let k=0; for(const q of g.kapi) k=max(k,sm(11,6.6,abs(a-q))); if(b<.8) y*=1-k; else { const s=gizliS(g,a,b), e=s+KL2; if(s>=.05) y=k>.9?0:UST; else { y=e>0?(e<KL2?KR2-sqrt(KR2*KR2-e*e):UST2):0; if(b<22) y*=1-k; if(g.h) y+=g.h(a,b)*sm(-KL2,-15,s) } } }
    h+=y }
  return h }
// ---- Yorgan Dağı: s = iniş mesafesi (-z), u = vadi ortasından yana
export const BOY=1420
export const orta=s=>34*sin(s*.0075)+15*sin(s*.019+1)-12.6, gen=s=>26-10*sm(1290,1390,s)
export const KIC=[[150,0,8,5],[290,-9,7,5.4],[430,9,8,5.6],[590,0,11,7],[760,-10,7,5.4],[900,8,8,6],[1050,0,10,7.4],[1210,-6,8,6]]
const taban=s=>-.37*(s<1290?s:1290+55*(1-Math.exp(-(s-1290)/55)))+6*sin(s*.021)*sm(20,90,s)*sm(1330,1240,s)
function dagH(x,z,ref){ const s=-z, u=abs(x-orta(s)), w=max(0,u-gen(s)); let h=taban(s)+w*w*.021
  for(const [s0,u0,g,k] of KIC) if(ref<=s0&&ref>s0-16){ const t=max(0,(s-s0+16)/16); h+=k*t*t*sm(g,g-2.5,abs(x-orta(s)-u0)) } return h }
export const H=(x,z,ref=-z)=>W.ad==='dag'?dagH(x,z,ref):odaH(x,z)
export const kenar=(x,z)=>W.ad==='dag'?max(abs(x-orta(-z))-gen(-z)-24,-z-BOY-14,z-16):kenarO(x,z)
export const egim=(x,z,o)=>{ const e=.06; o.gx=(H(x+e,z,-z)-H(x-e,z,-z))/(2*e); o.gz=(H(x,z+e,-z)-H(x,z-e,-z))/(2*e); return o }
