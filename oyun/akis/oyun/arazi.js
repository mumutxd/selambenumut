// Kaykaycının evinin zemini: salon, yatak odası ve bahçe tek kesintisiz yüzeydir. Her parça bir formüldür; oyun da çizim de (../dunya.js) buradan okur.
// Ölçü: 25 birim = 1 metre. Ev z<0, bahçe z>0. Salon x<20, yatak odası x>20.
const {min,max,abs,hypot,sqrt,sin,cos,PI}=Math
export const W={ad:'oda',y:0}, X0=-320, X1=320, Z0=-260, Z1=280, TAVAN=190
export const tavanY=(x,z)=>z<2?78:TAVAN
export const S=u=>{ u=max(0,min(1,u)); return u*u*(3-2*u) }
// köşesi yuvarlak dikdörtgenin kenarına uzaklık (içeride eksi)
export const yuvar=(x,z,cx,cz,w,d,R)=>{ const a=abs(x-cx)-w/2+R, b=abs(z-cz)-d/2+R; return hypot(max(a,0),max(b,0))+min(max(a,b),0)-R }
const birles=(a,b,k)=>{ const h=max(k-abs(a-b),0)/k; return min(a,b)-h*h*k/4 }
// çeyrek boru: dipte düz, dudakta eğimi 1.8. h yüksekliği için genişlik GEN*h
const EG=1.8, KK=EG/hypot(1,EG), HK=1-sqrt(1-KK*KK)
export const GEN=KK/HK
export const ceyrek=(u,h)=>{ const r=h/HK; u=max(0,min(KK*r,u)); return r-sqrt(r*r-u*u) }
// ---- Çukurlar: s içeride eksi. Derinlik en çok 5.5, ağız dik (yoksa çukurdan havaya çıkılmaz)
const daire=(x,z,cx,cz,r)=>hypot(x-cx,z-cz)-r
export const kanalZ=x=>206+30*sin((x+20)*.03)
export const CUKUR=[
 {ad:'Halı çukuru',t:2,d:5.5,x0:-240,x1:-80,z0:-188,z1:-82,s:(x,z)=>birles(daire(x,z,-190,-140,42),daire(x,z,-124,-128,38),16)},
 {ad:'Park havuzu',t:3,d:5.5,x0:166,x1:304,z0:-160,z1:-30,s:(x,z)=>birles(birles(daire(x,z,206,-120,33),daire(x,z,264,-98,35),16),daire(x,z,216,-68,27),14)},
 {ad:'Süs havuzu',t:6,d:5.5,x0:-266,x1:-164,z0:112,z1:216,s:(x,z)=>daire(x,z,-215,164,48)},
 {ad:'Kıvrılan kanal',t:7,d:5,x0:-150,x1:140,z0:155,z1:260,s:(x,z)=>max(abs(z-kanalZ(x))*.86-15,x-132,-142-x),uc:x=>S((132-x)/34)*S((x+142)/34)}]
const cukurH=(c,x,z)=>{ const s=c.s(x,z); if(s>=0) return 0; const d=c.d; return (ceyrek(GEN*d+s,d)-d)*(c.uc?c.uc(x,z):1) }
export const cukurS=(x,z)=>{ let m=99; for(const c of CUKUR) if(x>c.x0-6&&x<c.x1+6&&z>c.z0-6&&z<c.z1+6) m=min(m,c.s(x,z)); return m }
// ---- Tümsekler ve duvara tırmanan dalgalar
const kubbe=(ad,t,cx,cz,r,h)=>({ad,t,x0:cx-r,x1:cx+r,z0:cz-r,z1:cz+r,s:(x,z)=>daire(x,z,cx,cz,r),h:(x,z)=>h*S(1-hypot(x-cx,z-cz)/r)})
const piramit=(ad,t,cx,cz,w,d,h,e)=>({ad,t,x0:cx-w/2,x1:cx+w/2,z0:cz-d/2,z1:cz+d/2,s:(x,z)=>yuvar(x,z,cx,cz,w,d,e),h:(x,z)=>h*S(-yuvar(x,z,cx,cz,w,d,e)/e)})
// oda kenarı boyunca kıvrılan dalga duvar: m maskesi başını ve sonunu yere indirir
const dalga=(ad,t,cx,cz,w,d,R,h,m,b)=>({ad,t,x0:b[0],x1:b[1],z0:b[2],z1:b[3],s:(x,z)=>max(-(yuvar(x,z,cx,cz,w,d,R)+GEN*h),(.04-m(x,z))*60),h:(x,z)=>ceyrek(yuvar(x,z,cx,cz,w,d,R)+GEN*h,h)*m(x,z)})
// ---- Parkurlar: her biri başka bir hareket ister. rampa: tek yöne kalkan atlama; sirt: iki yüzü çeyrek boru; masa: arka teker düzlüğü; kambur: üstü düz tümsek
// Kenarlar gerçek parkur rampası gibi keskin: yanlar dik duvar (çarpması k2ev.js parkur), tepe köşeli. yer(u,v): u en, v boy
const rampa=(ad,cx,cz,w,L,h,der)=>{ const c=cos(der*PI/180),n=sin(der*PI/180),R=hypot(w/2,L/2), T=L/2; return {ad,bic:'rampa',w,L,yuk:h,yer:(u,v)=>[cx+u*c+v*n,cz-u*n+v*c],t:3,x0:cx-R,x1:cx+R,z0:cz-R,z1:cz+R,s:(x,z)=>{ const v=(x-cx)*n+(z-cz)*c,u=(x-cx)*c-(z-cz)*n; return max(abs(u)-w/2,abs(v)-T) },h:(x,z)=>{ const v=(x-cx)*n+(z-cz)*c,u=abs((x-cx)*c-(z-cz)*n); if(abs(v)>T||u>w/2) return 0; const q=(v+T)/(L-6); return h*(q<1?q*q*(1.6-.6*q):(T-v)/6) }} }
const sirt=(ad,cx,cz,boy,h,yon)=>{ const g=GEN*h, X=yon==='z'?g:boy/2, Z=yon==='z'?boy/2:g; return {ad,bic:'sirt',w:boy,L:2*g,yuk:h,yer:(u,v)=>yon==='z'?[cx+v,cz-u]:[cx+u,cz+v],t:3,x0:cx-X,x1:cx+X,z0:cz-Z,z1:cz+Z,s:(x,z)=>max(abs(x-cx)-X,abs(z-cz)-Z),h:(x,z)=>{ const u=abs(yon==='z'?x-cx:z-cz),v=abs(yon==='z'?z-cz:x-cx); return v>boy/2?0:ceyrek(g-u,h) }} }
const masa=(ad,cx,cz,w,d,h,ex,ez)=>({ad,bic:'masa',w,L:d,yuk:h,ex,ez,yer:(u,v)=>[cx+u,cz+v],t:3,x0:cx-w/2,x1:cx+w/2,z0:cz-d/2,z1:cz+d/2,s:(x,z)=>max(abs(x-cx)-w/2,abs(z-cz)-d/2),h:(x,z)=>h*max(0,min(1,(w/2-abs(x-cx))/ex,(d/2-abs(z-cz))/ez))})
export const PARKURLAR=[
 {...masa('Kambur demir',-202,-22,46,24,2.3,11,9),is:'demir',oda:0,ek:'yalniz tumsek'},
 {...rampa('Armut atlayışı',-58,-124,26,22,4.4,180),is:'atla',oda:0},
 {...masa('Dil masası',-148,-36,44,12,1.5,5.5,2.2),is:'teker',oda:0},
 {...sirt('Yatak sırtı',138,-131,40,5,'z'),is:'cevir',oda:1},
 {...masa('Basamak',66,-108,36,13,1.5,2.4,4),is:'teker',oda:1},
 {...sirt('Pencere sırtı',132,34,36,5,'z'),is:'tut',oda:2},
 {...rampa('Çifte atlama',148,172,24,22,4.6,0),is:'atla',oda:2},
 {...rampa('Çifte atlama inişi',148,195,24,22,4.6,180),is:'',oda:2},
 {...masa('Göl masası',-174,226,52,13,1.5,5.5,2.2),is:'teker',oda:2},
 {...sirt('Yarım boru',186,200,38,5,'x'),is:'cevir',oda:2},
 {...sirt('Yarım boru karşısı',186,227,38,5,'x'),is:'',oda:2}]
export const SLALOM=[0,1,2,3,4].map(i=>[-130+i*16,i%2?148:142])
// bekçiler: [x,z,baktığı yön], görev sırasıyla
export const BEKCI=[[-202,-7,PI],[-40,-120,-PI/2],[-150,-15,PI],[136,-102,PI],[94,-94,-PI*.7],[134,-11,PI],[112,48,PI*.7],[123,187,PI/2],[-152,210,-.6],[158,245,PI*.75],[-98,128,.0],[54,160,0]]
// köşe rampaları (k2ev.js levhayla kaplar): x,z köşe; sx,sz duvarın yönü; lx,lz kolların boyu; R köşe yayı
export const KOSE=[{x:-320,z:-2,sx:-1,sz:1,R:24,h:9,lx:72,lz:35},{x:18,z:-2,sx:1,sz:1,R:20,h:7,lx:33,lz:25},{x:18,z:-98,sx:1,sz:0,R:0,h:7,lx:0,lz:107},{x:22,z:-260,sx:-1,sz:-1,R:30,h:10,lx:100,lz:52},{x:22,z:-2,sx:-1,sz:1,R:24,h:8,lx:100,lz:27}]
export const TUMSEK=[...PARKURLAR,
 dalga('Karton dalga duvar',1,-150,-130,340,260,62,12,(x,z)=>S((-176-x)/34)*S((-104-z)/34),[-320,-176,-260,-104]),
 {ad:'Battaniye dalgaları',t:4,x0:-86,x1:4,z0:-104,z1:-14,s:(x,z)=>yuvar(x,z,-41,-59,90,90,16),h:(x,z)=>3.6*(.5+.5*cos((x+14)*2*PI/27))*S((x+86)/12)*S((4-x)/12)*S((45-abs(z+59))/16)},
 // köşe rampaları: evin boş köşeleri ve televizyonun altındaki duvar kayılır
 dalga('Sofra köşesi',1,-151,-131,338,258,24,9,(x,z)=>S((-246-x)/22)*S((z+38)/10),[-320,-246,-38,0]),
 dalga('Kapı köşesi',3,-151,-131,338,258,20,7,(x,z)=>S((x+16)/9)*S((z+28)/8),[-16,20,-28,0]),
 dalga('Televizyon rampası',3,-151,-131,338,258,24,7,(x,z)=>S((x+20)/6)*S((z+206)/14)*S((-98-z)/12),[-6,20,-206,-98]),
 dalga('Yatak köşesi',3,171,-131,298,258,30,10,(x,z)=>S((124-x)/26)*S((-206-z)/16),[20,124,-260,-206]),
 dalga('Oyuncak köşesi',1,171,-131,298,258,24,8,(x,z)=>S((124-x)/24)*S((z+30)/9),[20,124,-30,0]),
 kubbe('Dev armut koltuk',3,-58,-176,25,7.5),
 kubbe('Yastık tepesi',3,146,-204,15,3.6),
 piramit('Oyuncak kutusu',3,76,-60,64,58,4.6,15),
 dalga('Büyük dalga duvar',3,170,-130,300,260,66,14,(x,z)=>S((x-240)/30)*S((z+196)/30)*S((-8-z)/26),[236,320,-196,-6]),
 dalga('Çimen dalgası',5,0,140,640,280,80,12,(x,z)=>S((z-34)/44),[-320,320,34,280]),
 kubbe('Çiçekli tepe',5,62,92,46,9), kubbe('Yan tepe',5,2,118,30,5.5), kubbe('Köstebek tepesi',5,-96,112,24,5), kubbe('Köstebek tepesi 2',5,-140,92,20,4), kubbe('Uzak tepe',5,-262,72,40,8), kubbe('Dere tepesi',5,120,150,24,4.5),
 {ad:'Çimen dalgaları',t:5,x0:-46,x1:60,z0:22,z1:62,s:(x,z)=>yuvar(x,z,7,42,106,40,12),h:(x,z)=>2.8*(.5+.5*cos((x-7)*2*PI/26.5))*S((x+46)/14)*S((60-x)/14)*S((20-abs(z-42))/9)}]
// ---- Büyük kot: yatak odasındaki park 8 birim yukarıdadır, pencereden bahçedeki tepeye aynı kotla geçer
export const kot=(x,z)=>x<112?0:z<=0?8*S((x-114)/36)*S((z+214)/34):8*S((x-114)/36)*S((66-z)/54)*S((330-x)/34)
export const PRK={ac:1} // 0: parkursuz zemin (zemin çizilirken)
export function H(x,z){ let y=kot(x,z), t=0; for(const p of TUMSEK) if((PRK.ac||!p.bic)&&x>p.x0&&x<p.x1&&z>p.z0&&z<p.z1) t=max(t,p.h(x,z)); y+=t; for(const c of CUKUR) if(x>c.x0&&x<c.x1&&z>c.z0&&z<c.z1) y+=cukurH(c,x,z); if(HAVUZ_ORTA){ const q=hypot(x+215,z-164); if(q<13) y+=5*S((13-q)/9) } return y }
const HAVUZ_ORTA=1
// kayılan yüzeyin türü ve kenarına uzaklığı (çizim için): 0 düz zemin
const TS={s:99,t:0}; export function tur(x,z){ TS.s=99; TS.t=0; for(const l of [TUMSEK,CUKUR]) for(const p of l) if(x>p.x0-14&&x<p.x1+14&&z>p.z0-14&&z<p.z1+14){ const s=p.s(x,z); if(s<TS.s){ TS.s=s; TS.t=p.t; TS.p=p } } return TS }
const egu=(a,b,c,e)=>{ const m=(b-a)/(2*e); if(abs(m)<3) return m; const p=(b-c)/e,q=(c-a)/e; return abs(p)<abs(q)?p:q } // dik yan duvarın dibinde eğim sayılmaz
export const egim=(x,z,o)=>{ const e=.06,c=H(x,z); o.gx=egu(H(x-e,z),H(x+e,z),c,e); o.gz=egu(H(x,z-e),H(x,z+e),c,e); return o }
export const kenar=(x,z)=>max(X0-x,x-X1,Z0-z,z-Z1)
export const ODALAR=[{ad:'Salon',o:[-150,-80]},{ad:'Yatak odası',o:[170,-60]},{ad:'Bahçe',o:[0,120]}]
export const odaBul=(x,z)=>z>0?2:x<20?0:1
export const KIVRIM=[]
