// Akış haritası (&kat=1): yüksek başlangıç, üç geniş teras, damalı dev park, kutu parkı ve tavana asılı üst güverte.
// Yüzeyler formüldür: fizik (oyun.js ustu k.f) ve çizim aynı formülü okur. Her parça kendi yüzeyidir, yanı dik duvardır, üst kenarı demirdir ve kayılır.
// Kural: yüksekten düşen hep başka bir parkurun üstüne düşer; parçaların arası geniş ve düzdür.
import {GEN,ceyrek,yuvar,S} from './oyun/arazi.js'
const {min,max,abs,cos,PI,hypot}=Math
export const KAT=/[?&]kat=1\b/.test(globalThis.location?.search||'')
export const T1=32, T2=21, T3=10, GUV=30 // teraslar ve yatak odasının üst güvertesi
const ega=(x,a,b)=>max(0,min(1,(x-a)/(b-a)))
const dik=(x,z,K)=>max(K.x0-x,x-K.x1,K.z0-z,z-K.z1)
export const KATLAR=[]
const yuzey=(ad,tur,K,taban,f,alt)=>{ const q={ad,n:ad,tur,x:(K.x0+K.x1)/2,z:(K.z0+K.z1)/2,hx:(K.x1-K.x0)/2,hz:(K.z1-K.z0)/2,s:0,c:1,r:0,ince:1.6,alt,zipla:0,a:taban,b:taban,f:{s:(x,z)=>dik(x,z,K),y:f},K,y0:taban}; KATLAR.push(q); return q }
const kut=(x0,x1,z0,z1)=>({x0,x1,z0,z1})
// lavabo: tezgaha gömülü çukur
const cukur=(x,z,cx,cz,r,d)=>{ const s=hypot(x-cx,z-cz)-r; return s>=0?0:ceyrek(GEN*d+s,d)-d }
// yatık köşe: kenar boyunca yükselen çeyrek boru, m ile yumuşakça başlar
const yatik=(x,z,K,R,h,m)=>m<=0?0:ceyrek(yuvar(x,z,(K.x0+K.x1)/2,(K.z0+K.z1)/2,K.x1-K.x0,K.z1-K.z0,R)+GEN*h,h)*m
// rampa: a ucunda sıfır, b ucunda h; masa: iki ucu eğik düz kutu (e=x ya da z)
const rampa=(ad,tur,K,y,h,e,ters)=>{ const a=K[e+0],b=K[e+1]; return yuzey(ad,tur,K,y,(x,z)=>{ let u=ega(e==='x'?x:z,a,b); if(ters) u=1-u; return y+h*u*u*(1.6-.6*u) },y-1.6) }
const masa=(ad,tur,K,y,h,e,uc)=>yuzey(ad,tur,K,y,(x,z)=>{ const v=e==='x'?x:z; return y+h*min(S((v-K[e+0])/uc),S((K[e+1]-v)/uc)) },y-1.6)
const dalga=(ad,tur,K,y,h,e,n)=>yuzey(ad,tur,K,y,(x,z)=>y+h*(.5-.5*cos(((e==='x'?x:z)-K[e+0])/(K[e+1]-K[e+0])*2*PI*n)),y-1.6)
// yan duvar: verilen kenara doğru yükselen çeyrek boru, arkasında dar sahanlık yok; dudaktan çıkan havalanıp geri iner. k: 'z0','z1','x0','x1'
const yan=(ad,tur,K,y,h,k)=>{ const q=yuzey(ad,tur,K,y,(x,z)=>y+ceyrek(GEN*h-(k==='z0'?z-K.z0:k==='z1'?K.z1-z:k==='x0'?x-K.x0:K.x1-x),h),y-1.6); q.tepe=y+h; return q }
// sırt: iki çeyrek boru sırt sırta. e: aşılan yön
const sirt=(ad,tur,cx,cz,boy,y,h,e)=>{ const g=GEN*h, q=yuzey(ad,tur,e==='x'?kut(cx-g,cx+g,cz-boy/2,cz+boy/2):kut(cx-boy/2,cx+boy/2,cz-g,cz+g),y,(x,z)=>y+ceyrek(g-abs(e==='x'?x-cx:z-cz),h),y-1.6); q.sirt=1; return q }
// yanardağ: koni ve ağzında çanak
const volkan=(ad,tur,cx,cz,r,y,h,a)=>{ const q=yuzey(ad,tur,kut(cx-r,cx+r,cz-r,cz+r),y,(x,z)=>{ const d=hypot(x-cx,z-cz); return y+(d>a?h*S((r-d)/(r-a)):h-1.5*S((a-d)/a)) },y-1.6); q.f.s=(x,z)=>hypot(x-cx,z-cz)-r; q.cember=[cx,cz,r]; return q }
// kutu: dört yanı eğimli piramit masa
const piramit=(ad,tur,K,y,h,e)=>yuzey(ad,tur,K,y,(x,z)=>y+h*min(1,max(0,-dik(x,z,K))/e),y-1.6)
// dolu: yere kadar inen gövde. duz: üstü düz (yol oraya dik bağlanır). demir: üst kenarında kayılan demir (hangi kenarlar)
const dolu=(q,o={})=>Object.assign(q,{ince:0,dolu:1},o)
const blok=(ad,tur,K,y,demir='z0z1x0x1')=>dolu(yuzey(ad,tur,K,y,()=>y),{duz:1,demir})
const yamac=(ad,K,y0,y1)=>dolu(yuzey(ad,'teras',K,y0,(x,z)=>y0+(y1-y0)*S((z-K.z0)/(K.z1-K.z0))),{demir:'x0x1'})
export const katDik=KAT&&((x,y,z)=>KATLAR.some(q=>!q.dolu&&y>q.a-1&&y<q.a+9&&q.f.s(x,z)<.2))
export const katAkar=(x,y,z)=>KATLAR.some(q=>q.sirt&&abs(y-q.a-2)<5&&q.f.s(x,z)<1.5)?.45:0
if(KAT){
 // ---- Salon: arka duvardan bahçe kapısına inen üç teras. Birinci terasın altı boştur: iki yandan girilen gizli mağara
 const A=-158,B=-58
 Object.assign(yuzey('teras 1','teras',kut(A,B,-259.6,-214),T1,()=>T1),{ince:3,duz:1,demir:'x0x1'})
 yamac('yamaç 1',kut(A,B,-214,-186),T1,T2); Object.assign(blok('teras 2','teras',kut(A,B,-186,-160),T2),{demir:'x0x1'})
 yamac('yamaç 2',kut(A,B,-160,-132),T2,T3); Object.assign(blok('teras 3','teras',kut(A,B,-132,-106),T3),{demir:'x0x1'})
 yamac('yamaç 3',kut(A,B,-106,-76),T3,.06)
 masa('teras sekisi','seki',kut(-128,-116,-129,-109),T3,1.5,'z',4.5).demir='x0x1'
 yan('mağara kuzeyi','magara',kut(-150,-66,-259.6,-259.6+GEN*6),.05,6,'z0'); yan('mağara güneyi','magara',kut(-150,-66,-214-GEN*6,-214),.05,6,'z1')
 // ---- Damalı dev park: batı duvarı boyunca yan yana dalgalar, güneyde her yandan çıkılan alçak tepe
 const Y=.1; yuzey('dama zemin batı','dama',kut(-299,-249,-216,-88),Y,()=>Y).ince=0; yuzey('dama zemin güney','dama',kut(-299,-170,-88,-28),Y,()=>Y).ince=0
 dalga('büyük dalga','dama',kut(-298,-283,-212,-92),Y,6,'z',3).demir='x0x1'
 dalga('ritim','dama',kut(-279,-267,-204,-92),Y,2.3,'z',7)
 masa('dama platformu','dama',kut(-263,-251,-196,-108),Y,3,'z',13).demir='x0x1'
 piramit('dama tepesi','dama',kut(-266,-212,-84,-34),Y,5.5,16)
 dalga('yan dalga','dama',kut(-206,-174,-82,-36),Y,3.4,'z',2).demir='x0x1'
 // ---- Yatak odası: bilerek dar tek yer. Oyuncak kutuları, araları bir kaykay zıplaması
 blok('kutu A','kutu',kut(106,122,-142,-120),8); blok('kutu B','kutu',kut(135,157,-144,-126),15); blok('kutu C','kutu',kut(112,126,-106,-84),11); blok('kutu D','kutu',kut(139,158,-112,-95),14.5); blok('kutu E','kutu',kut(138,154,-80,-64),11.5)
 rampa('kutu rampası','kutu',kut(106,122,-120,-107),0,8,'z',1)
 // ---- Üst güverte: tavana asılı, kendi başına bir park. Kuzeyinden atlayan mor kavise iner
 const G=kut(96,216,-214,-164); Object.assign(yuzey('güverte','guverte',G,GUV,()=>GUV),{asili:1,duz:1,demir:'z0z1x0x1'})
 masa('uzun duvar','seki',kut(122,188,-187.5,-184),GUV,1.3,'x',5) 
 dalga('güverte dalgası','guverte',kut(112,148,-210,-198),GUV,1.9,'x',2); sirt('güverte sırtı','guverte',166,-174.5,15,GUV,2.6,'x'); yan('güverte duvarı','guverte',kut(216-GEN*4.2,216,-206,-178),GUV,4.2,'x1')
 // ---- ara adalar: uzun geçişleri ortadan böler, durulup oynanır
 for(const [ad,K,y] of [['akvaryum adası',kut(0,48,-259,-228),38.4]]) Object.assign(yuzey(ad,'guverte',K,y,()=>y),{asili:1,duz:1,demir:'z0z1'})
 sirt('ada sırtı','guverte',24,-236,13,38.4,2.2,'x');
 // ---- Dev masa: park havuzunun üstünü kapatır. Ortasındaki delikten havuza düşülür, güverteden üstüne atlanır, güneyden rampayla çıkılır
 const MY=19, MK=kut(178,292,-146,-50), HX=238, HZ=-98, HR=11, masaUstu=Object.assign(yuzey('dev masa','masa',MK,MY,()=>MY),{demir:'x0x1z0z1',delik:[HX,HZ,HR],ayak:1})
 // ---- Köşe üst parkuru (mor duvarın önü): yerden hız al, kavisli rampada dönerek çık, dudaktan terasa atla, rampadan dev masaya geç
 { const cx=256,cz=-176,r0=14,r1=32,h=13, q=dolu(yuzey('dönüş rampası','teras',kut(cx-r1,cx+r1,cz-r1,cz),0,(x,z)=>{ const d=hypot(x-cx,z-cz), u=z>cz?(x>cx?0:1):Math.atan2(cz-z,x-cx)/PI; return 8+h*u*u*(1.6-.6*u)+3*Math.sin(PI*u)*max(0,(d-19)/(r1-19))**2+.06 })); q.f.s=(x,z)=>max(r0-hypot(x-cx,z-cz),hypot(x-cx,z-cz)-r1,z-cz); q.halka=[cx,cz,r0,r1] }
 blok('köşe terası','kutu',kut(222,248,-168,-146),MY,'x0x1') // dev masayla aynı yükseklikte: üstünden doğrudan masaya geçilir
 masaUstu.f.s=(x,z)=>max(dik(x,z,MK),HR-hypot(x-HX,z-HZ))
 yamac('masa rampası',kut(204,228,-50,-6),MY,8.05)
 yan('masa duvarı','masa',kut(246,288,-146,-146+GEN*5),MY,5,'z0'); yan('masa yan duvarı','masa',kut(292-GEN*6,292,-132,-76),MY,6,'x1')
 sirt('masa sırtı kuzey','masa',HX,-123,24,MY,2.6,'z'); sirt('masa sırtı güney','masa',HX,-73,24,MY,2.6,'z')
 rampa('atlama dili','masa',kut(210,222,-104,-92),MY,2.8,'x'); rampa('iniş dili','masa',kut(254,266,-104,-92),MY,2.8,'x',true)
 piramit('kitap yığını','masa',kut(182,206,-142,-120),MY,3.4,8); piramit('köşe kitabı','masa',kut(256,280,-70,-52),MY,3,8)
 dalga('masa dalgası','masa',kut(188,206,-108,-86),MY,1.8,'z',2); masa('cetvel sekisi','masa',kut(184,198,-68,-62),MY,1.4,'x',4)
 for(const [i,x,z] of [[1,214,-118],[2,262,-118],[3,214,-80],[4,262,-80]]) volkan('fincan '+i,'masa',x,z,7,MY,2.6,3.2)
 masa('silgi','seki',kut(216,246,-142,-133),MY,2.2,'x',6); dalga('kalem dalgası','masa',kut(228,250,-66,-52),MY,1.6,'x',2)
 yan('masa batı duvarı','masa',kut(178,178+GEN*4,-118,-72),MY,4,'x0')
 // masanın altı, havuzun içi (taban y 2,5)
 const HY=2.5; sirt('havuz sırtı','havuz',HX,-98,24,HY,3.4,'x'); piramit('havuz tepesi','havuz',kut(196,218,-134,-112),HY,3.8,9); volkan('havuz çanağı','havuz',204,-76,9,HY,3.2,3.5); dalga('havuz dalgası','havuz',kut(262,280,-138,-104),HY,2.8,'z',3)
 // ---- Gizli yuva: güvertenin batısından daha yukarı
 Object.assign(yuzey('yuva','yuva',kut(28,62,-132,-94),44,()=>44),{asili:1,duz:1,demir:'x0x1z1'}); volkan('yuva çanağı','yuva',45,-113,10,44,2.6,4)
}
const n=(x,y,z,m='karton')=>[x,y,z,'r',m], g=(x,z)=>[x,null,z,'p']
// uc: plakanın k kenarına dik giren uç. [3 birim içeride, tam kenarda, d birim dışarıda]; m kenar boyunca yer
const uc=(ad,k,m,d=7,dy=0)=>{ const q=KATLAR.find(q=>q.ad===ad), K=q.K, e=K[k], t=k[1]==='0'?-1:1, x=k[0]==='x'; return [-3,0,d].map((v,i)=>x?n(e+t*v,q.a+(i===2?dy:0),m):n(m,q.a+(i===2?dy:0),e+t*v)) }, son=(...a)=>uc(...a).reverse()
export const KATYOL=!KAT?[]:[
 // damadan birinci terasa arka çıkış: duvarı dolanıp yükselir
 {ad:'Arka çıkış',w:12,p:[g(-246,-176),n(-246,null,-188),n(-244,2.2,-200),n(-238,7,-217),n(-224,13.5,-231),n(-204,20.5,-238),n(-184,27,-239),...son('teras 1','x0',-239,11,-1.3)]},
 // ikinci terastan oda kapısına
 {ad:'Kapı yolu',w:11,p:[...uc('teras 2','x1',-173,9,-.8),n(-35,17.8,-170),n(-22,14.4,-158),n(-16,10.6,-141),n(-15,6.6,-122),n(-14,2.9,-104),n(-11,.9,-91),n(-7,null,-80),g(2,-64)]},
 // pencereden güverteye, park havuzunun üstünden
 // güverteden akvaryum adasına, oradan birinci terasa
 {ad:'Akvaryum geçidi',w:9,p:[...uc('güverte','x0',-204,9,.6),n(72,33,-214),n(62,36.4,-230),...son('akvaryum adası','x1',-244,8,-.5)]},
 {ad:'Teras geçidi',w:9,p:[...uc('akvaryum adası','x0',-246,8,.4),n(-24,38,-247),n(-42,35.2,-246),...son('teras 1','x1',-245,7,1)]},
 {ad:'Güverte inişi',w:6,p:[...uc('güverte','z1',190,6,-.6),n(192,27,-147),n(199,24,-141),n(208,21.4,-146),...son('köşe terası','x0',-157,7,.4)]},
 {ad:'Yuva yolu',w:7,p:[...uc('güverte','x0',-176,8,.9),n(72,33.6,-175),n(56,37.4,-169),n(47,41,-157),...son('yuva','z0',45,10,-.9)]}]
// Demirler
export const KATDEMIR=!KAT?[]:[
 {ad:'Yamaç demiri',p:[[-140,T1+1.8,-222],[-140,T1+1.6,-213],[-140,27.4,-198],[-140,T2+1.9,-184],[-140,T2+1.8,-174]]},
 {ad:'Uzun duvar demiri',p:[[127,GUV+3,-185.75],[183,GUV+3,-185.75]]}, {ad:'Kutu köprüsü',p:[[122,10,-130],[135,15.3,-134]]}, {ad:'Kutu köprüsü 2',p:[[149,16,-112],[147,15.2,-102]]},
 {ad:'Delik cetveli',p:[[219,19+2.1,-85.5],[228,19+2.1,-91.5],[248,19+2.1,-104.5],[257,19+2.1,-110.5]]}, {ad:'Lamba kablosu',p:[[222,GUV+1.8,-167],[222,28,-154],[223,23,-139],[224,19+2,-130]]}, {ad:'Yuva ipi',tur:'ip',p:[[45,45.8,-95],[46,38,-82],[46,24,-66],[44,10,-50],[42,2,-38]]}]
// geçişlerdeki demirler: yolun bir yanında, yol çizgisine koşut. yon: +1/-1, a..b: yolun hangi noktaları
const yanDemir=(ad,yol,yon,a,b,pay)=>{ const q=KATYOL.find(y=>y.ad===yol), L=q.p.slice(a,b+1), d=(q.w-(pay||2.3))*yon; return {ad,p:L.map((c,i)=>{ const o=L[max(0,i-1)],e=L[min(L.length-1,i+1)],x=e[0]-o[0],z=e[2]-o[2],l=hypot(x,z); return [+(c[0]+z/l*d).toFixed(2),+(c[1]+1.75).toFixed(2),+(c[2]-x/l*d).toFixed(2)] })} }
// kıvrımlı inişin iki yanı kayılır, yukarı da aşağı da
if(KAT) for(const [ad,yon] of [['İniş demiri sol',1],['İniş demiri sağ',-1]]) KATDEMIR.push(yanDemir(ad,'Güverte inişi',yon,1,7,.9))
// parçaların demir kenarı: çizilen ve kayılan aynı çizgi. Yere inen uçlar ve yolun bağlandığı yer boş kalır
export const KENARLAR=[]
if(KAT) for(const q of KATLAR) if(q.demir) for(const k of q.demir.match(/../g)){ const K=q.K, x=k[0]==='x', e=K[k], a0=x?K.z0:K.x0, a1=x?K.z1:K.x1, N=Math.max(1,Math.ceil((a1-a0)/2)), ic=x?(k==='x0'?.12:-.12):(k==='z0'?.12:-.12); let L=[]
 const bitir=()=>{ if(L.length>2) KENARLAR.push({q,k,L}); L=[] }
 for(let i=0;i<=N;i++){ const t=a0+(a1-a0)*i/N, X=x?e+ic:t, Z=x?t:e+ic, y=q.f.y(X,Z), yol=KATYOL.some(r=>r.p.some((c,i)=>{ const d=r.p[i+1]; if(!d||c[1]===null||d[1]===null) return false; const ux=d[0]-c[0],uz=d[2]-c[2],u=max(0,min(1,((X-c[0])*ux+(Z-c[2])*uz)/(ux*ux+uz*uz||1))); return abs(c[1]+(d[1]-c[1])*u-y)<2.2&&hypot(c[0]+ux*u-X,c[2]+uz*u-Z)<r.w+3 })); if(yol||q.ayak&&KATLAR.some(o=>o!==q&&o.f.s(X,Z)<1.2&&o.f.y(X,Z)>y+.25)||q.ayak&&X>203&&X<229&&Z>-52||y<q.a+(q.alt!==undefined?.5:-99)&&!q.duz||y<.6) bitir(); else L.push([X,y,Z]) } bitir() }
for(const e of KENARLAR){ const adim=e.q.f.y===undefined||e.q.duz?e.L.length-1:3; KATDEMIR.push({ad:e.q.ad+' kenarı',tur:'kenar',p:e.L.filter((_,i)=>i%adim===0||i===e.L.length-1).map(([x,y,z])=>[x,+(y+.12).toFixed(2),z])}) }
// hızlandıran şeritler: [x,z,yön,boy,kat yüksekliği]
export const KATHIZ=!KAT?[]:[[-246,-168,180,14,.1],[186,-180,270,14,GUV],[106,-190,270,12,GUV],[-290,-82,180,12,.1],[216,6,180,10]]
export const AYAK=[]
// Görünüş: her yüzey odasından bir eşya. p yerdeki nokta, w piksel payı, yn yan yüz mü. c: parçanın ortası
const KG=`float h0(float b){ return hs(vec2(b,3.))*34.; } float cz(float v,float p,float w,float a){ return (1.-smoothstep(w,w+a,abs(fract(v/p+.5)-.5)*p))*(1.-smoothstep(p*.2,p*.6,a)); }
vec3 kabuk(vec3 k,vec2 q,vec2 h,float w){ vec2 d=h-abs(q); float e=min(d.x,d.y); k=mix(k,vec3(.95,.74,.30),(1.-smoothstep(.16,.22+w,abs(e-1.1)))); return k; }`
// Canavar derileri: kayılan yüz düz ve parlak, desen hayvan sırtı gibi. ke: kenara uzaklık
const RIM=(r,y)=>`{ float kd=ke-1.5-.55*abs(sin((p.x+p.y)*.5)); alb=mix(alb,vec3(${r}),1.-smoothstep(-w*.5,w*.5+.05,kd)); alb*=1.-.28*(1.-smoothstep(.0,.25+w,abs(kd))); } if(yn) alb=vec3(${y}); isl=.5; pr=.30; sss=.45;`
// benek: iki boy yuvarlak leke, büyüğünün içinde açık göbek
const BENEK=(a,b,c)=>`alb=vec3(${a})*(.97+.05*sin(p.x*.11+1.7*sin(p.y*.09))); for(int i=0;i<2;i++){ float S=i==0?13.:6.; vec2 k=p/S+float(i)*5.3,o=floor(k),f=fract(k)-.5-(vec2(hs(o),hs(o+4.))-.5)*.34; float h=hs(o+9.),an=atan(f.y,f.x),r=(i==0?.25:.15)*(.7+.5*h)*(1.+.10*sin(an*3.+h*20.)),d=length(f),px=w/S; if(h>(i==0?.22:.5)){ alb=mix(alb,vec3(${b}),1.-smoothstep(r-px*.5,r+px*.5+.01,d)); if(i==0) alb=mix(alb,vec3(${c}),1.-smoothstep(r*.52-px*.5,r*.52+px*.5+.01,d)); } }`
// leopar: kesik halkalar
const LEO=(a,b,c)=>`alb=vec3(${a}); { vec2 k=p/8.5,o=floor(k),f=fract(k)-.5-(vec2(hs(o),hs(o+4.))-.5)*.30; float h=hs(o+9.),an=atan(f.y,f.x)+h*6.28,r=.25*(.75+.4*h)*(1.+.12*sin(an*2.)),d=length(f),px=w/8.5; alb=mix(alb,vec3(${c}),1.-smoothstep(r-px*.5,r+px*.5+.01,d)); float hk=(1.-smoothstep(.055,.065+px*.5,abs(d-r)))*smoothstep(-.75,-.55,sin(an*1.5+h*9.)); alb=mix(alb,vec3(${b}),hk*(1.-.5*smoothstep(.2,.6,px))); }`
// kaplan: çizgiler kenardan girip orta hatta incelir
const KAPLAN=(a,b,c)=>`alb=mix(vec3(${c}),vec3(${a}),smoothstep(.10,.55,abs(q.y)/hb.y)); { float t=abs(q.y)/hb.y, s=p.x/10.5+.16*sin(p.y*.33)+.10*sin(p.y*.9+p.x*.2), o=floor(s), h=hs(vec2(o,step(0.,q.y))), en=.30*smoothstep(.18+.34*h,1.,t); alb=mix(alb,vec3(${b}),(1.-smoothstep(en-w*.06,en+w*.06+.01,abs(fract(s)-.5)))*step(.18+.34*h,t)); }`
const PUL=(a,b)=>`{ vec2 k=p/4.6; float bt=0.; for(int i=0;i<3;i++){ float r=floor(k.y*2.)+1.-float(i),o=.5*mod(r,2.); vec2 m=vec2(floor(k.x-o+.5)+o,r*.5); float d=length(k-m); if(bt<.5&&d<.56){ bt=1.; float h=hs(m*3.1); alb=mix(vec3(${a}),vec3(${b}),.25+.5*h+.25*smoothstep(.5,.1,d))*(1.-.34*smoothstep(.40,.56,d)*(1.-smoothstep(.3,1.,w))); } } }`
// zürafa: iri hücreler, aralarında açık damar
const ZURAFA=(a,b)=>`{ vec2 k=p/9.,o=floor(k); float d1=9.,d2=9.,id=0.; for(int i=-1;i<2;i++) for(int j=-1;j<2;j++){ vec2 c=o+vec2(float(i),float(j)); vec2 f=c+.5+(vec2(hs(c),hs(c+7.))-.5)*.7-k; float d=dot(f,f); if(d<d1){ d2=d1; d1=d; id=hs(c+3.); } else if(d<d2) d2=d; } float e=sqrt(d2)-sqrt(d1); alb=mix(vec3(${b}),vec3(${a})*(.93+.14*id),smoothstep(.13-w*.06,.13+w*.06+.03,e)); }`
// çukurun içi kocaman göz: ak, çizgili iris, bebek, parıltı
const GOZ=(x,z,R,a,b)=>`{ vec2 g=p-vec2(${x.toFixed(1)},${z.toFixed(1)}); float d=length(g)/${R.toFixed(1)},pw=w/${R.toFixed(1)},an=atan(g.y,g.x); if(d<1.24){ alb=mix(alb,vec3(.30,.13,.20),1.-smoothstep(1.17-pw,1.17+pw,d)); alb=mix(alb,vec3(.98,.95,.87),1.-smoothstep(1.08-pw,1.08+pw,d)); vec3 ir=mix(vec3(${a}),vec3(${b}),smoothstep(.30,.62,d+.05*sin(an*22.)+.03*sin(an*37.))); alb=mix(alb,ir,1.-smoothstep(.64-pw,.64+pw,d)); alb*=1.-.45*(1.-smoothstep(.0,.03+pw,abs(d-.64))); alb=mix(alb,vec3(.09,.06,.11),1.-smoothstep(.29-pw,.29+pw,d)); alb=mix(alb,vec3(1.,.98,.93),1.-smoothstep(.10-pw,.10+pw,length(g/${R.toFixed(1)}-vec2(.17,-.19)))); } }`
// kenarı yumuşatılmış dama: k 0/1
const DAMA=(s,a,b)=>`{ vec2 t=(abs(fract(p/${(2*s).toFixed(1)}+.25)-.5)-.25)*${(4*s).toFixed(1)}/(w+.02); t=clamp(t,-1.,1.); alb=mix(vec3(${a}),vec3(${b}),.5+.5*t.x*t.y); }`
// yan yüz: üst üste renkli kontrplak katları
const YAN=(...r)=>`if(yn){ float k=vP.y/2.6,i=floor(k),m=mod(i,${r.length}.); alb=${r.slice(0,-1).map((c,i)=>`m<${i}.5?vec3(${c}):`).join('')}vec3(${r.at(-1)}); alb*=1.-.30*cz(vP.y,2.6,.09,fwidth(vP.y)); alb*=.96+.06*sin((vP.x+vP.z)*.8+i*3.); isl=.3; pr=.45; }`
// açık tahta: uzun tahtalar, ince derz, az damar
const TAHTA=(a,b)=>`{ float b=floor(p.x/5.),h=hs(vec2(b,floor((p.y+h0(b))/34.))); alb=mix(vec3(${a}),vec3(${b}),h)*(1.+.035*sin(p.x*3.3+sin(p.y*.21+h*9.)*1.7)*(1.-smoothstep(.2,.9,w))); alb*=1.-.35*max(cz(p.x+2.5,5.,.07,w),cz(p.y+h0(b),34.,.07,w)); }`
const TY=YAN('.16,.46,.50','.93,.62,.28','.97,.90,.76','.84,.36,.30')
const DUZT=TAHTA('.90,.72,.47','.95,.79,.55')+`{ float e=min(hb.x-abs(q.x),hb.y-abs(q.y)); alb=mix(alb,vec3(.18,.47,.50),1.-smoothstep(.10,.18+w,abs(e-4.))); } isl=.5; pr=.28;`+TY
// yamaç: iniş yönünü gösteren geniş ok kuşakları
const OK=(a,b,c)=>`{ float t=p.y-abs(q.x)*.42, k=fract(t/18.), o=w/18.; alb=mix(vec3(${a}),vec3(${b}),smoothstep(.0,o+.005,k)*(1.-smoothstep(.5,.5+o+.005,k))); float i=(1.-smoothstep(.02,.02+o,abs(k-.56))); alb=mix(alb,vec3(${c}),i); } isl=.55; pr=.26;`+TY
// damalı park: kuzeyde turuncu-mavi, güneye indikçe turuncu-krem; geçiş kare kare dağılır
const DP=`{ float S=7.; vec2 t=clamp((abs(fract(p/(2.*S)+.25)-.5)-.25)*4.*S/(w+.02),-1.,1.); vec2 c=floor(p/S+.5); float g=smoothstep(-150.,-96.,c.y*S+(hs(c)-.5)*34.); vec3 b=mix(vec3(.20,.42,.72),vec3(.98,.92,.79),step(.5,g)); alb=mix(vec3(.94,.50,.17),b,.5+.5*t.x*t.y); alb*=1.+.03*sin(p.x*3.1+sin(p.y*.23)*1.6)*(1.-smoothstep(.2,.9,w)); } isl=.5; pr=.28;`+YAN('.94,.50,.17','.98,.92,.79','.20,.42,.72')
const KUT=(a,b)=>DAMA(4,a,b)+`{ float e=min(hb.x-abs(q.x),hb.y-abs(q.y)); alb=mix(alb,vec3(.99,.95,.84),1.-smoothstep(1.5,1.5+w,e)); } isl=.6; pr=.22; if(yn){ float yy=vP.y, X=abs(wn.x)>.5?q.y:q.x; alb=vec3(${a}); float d=length(vec2(X,yy-@TEPE@+4.2)); alb=mix(alb,vec3(${b}),1.-smoothstep(2.7,2.7+w,d)); alb=mix(alb,vec3(${a}),1.-smoothstep(1.3,1.3+w,d)); alb=mix(alb,vec3(.99,.95,.84),1.-smoothstep(1.,1.+w,@TEPE@-yy)); }`
const GUVD=DAMA(6,'.97,.76,.26','.99,.93,.78')+`isl=.5; pr=.28;`+`if(yn) alb=vec3(.84,.38,.28);`
const SEKI=`alb=mix(vec3(.66,.70,.74),vec3(.74,.78,.81),hs(floor(p/3.))); alb*=1.-.25*cz(p.y+p.x,1.4,.08,w); if(yn) alb=vec3(.90,.40,.28); isl=.9; pr=.16;`
// hepsi aynı malzeme: boyalı oyuncak tahtası (uzun tahtalar, ince derz) ve yanda kat kat kontrplak. Resim, dama, benek yok
const RENK={mercan:['.93,.47,.34','.96,.54,.38'],turkuaz:['.24,.60,.57','.29,.66,.62'],hardal:['.95,.70,.28','.98,.76,.33'],krem:['.94,.82,.60','.97,.87,.66'],mese:['.86,.60,.36','.92,.68,.42'],gul:['.90,.52,.56','.94,.59,.62'],erik:['.56,.38,.62','.62,.43,.68']}
const BOYA=(r,ek='')=>TAHTA(...RENK[r])+'isl=.5; pr=.28;'+ek+TY, DIK=r=>'{ vec2 p=abs(wn.x)>.5?vP.zy:vP.xy; float w=fwidth(p.x)+fwidth(p.y)+.02; '+TAHTA(...RENK[r])+' } isl=.55; pr=.26;'
const GRUP={mese:['teras 1','teras 2','teras 3','dama zemin batı','dama zemin güney','dev masa','güverte','akvaryum adası'],
 krem:['teras sekisi','uzun duvar','cetvel sekisi','silgi','kalem kutusu','ritim','fincan 1','fincan 3'],
 turkuaz:['yamaç 1','yamaç 3','büyük dalga','kutu B','güverte sırtı','masa sırtı güney','masa dalgası','havuz sırtı'],
 mercan:['yamaç 2','masa rampası','atlama dili','iniş dili','kutu A','kutu rampası','güverte dalgası','dama tepesi','havuz tepesi'],
 hardal:['dama platformu','kutu C','köşe kitabı','fincan 2','fincan 4','havuz çanağı','yuva'],
 gul:['kutu E','masa sırtı kuzey','kitap yığını','havuz dalgası','ada sırtı'],
 erik:['yan dalga','kutu D','yuva çanağı']}
const GOR=Object.fromEntries(Object.entries(GRUP).flatMap(([r,L])=>L.map(ad=>[ad,BOYA(r)])))
GOR['dönüş rampası']=BOYA('mese')
GOR['köşe terası']=BOYA('mercan')
for(const ad of ['mağara kuzeyi','mağara güneyi']) GOR[ad]='{ vec2 p=vec2(u,v); '+TAHTA(...RENK.erik)+' } isl=.6; pr=.24;'
Object.assign(GOR,{'güverte duvarı':DIK('turkuaz'),'masa duvarı':DIK('mercan'),'masa yan duvarı':DIK('turkuaz'),'masa batı duvarı':DIK('hardal')})

// parlak çelik: gökyüzünü üstünde, yeri altında taşıyan ince bant
export const CELIK=`{ vec3 R=reflect(normalize(vP-cameraPosition),normalize(wn)); float h=R.y; alb=mix(vec3(.50,.53,.60),vec3(.96,.97,.98),smoothstep(-.25,.55,h)); alb=mix(alb,vec3(.34,.37,.46),.7*(1.-smoothstep(.0,.16,abs(h+.02)))); isl=.9; pr=.14; }`
export function katKur(T,G,cel){ const KM=(q,alt)=>{ const K=q.K, cx=((K.x0+K.x1)/2).toFixed(2), cy=((K.z0+K.z1)/2).toFixed(2); return cel({ad:'yol',cift:1,ek:KG,desen:`{ vec2 p=vP.xz,q=p-vec2(@${cx}@,@${cy}@); float w=fwidth(vP.x)+fwidth(vP.z)+.4*fwidth(vP.y),u=p.x,v=@${K.z0<-180?1:-1}@*(p.y-@${(K.z0<-180?K.z0:K.z1).toFixed(1)}@); v=${GEN.toFixed(3)}*4.2-v+(vP.y-@${q.a.toFixed(1)}@); vec2 hb=vec2(@${((K.x1-K.x0)/2).toFixed(2)}@,@${((K.z1-K.z0)/2).toFixed(2)}@); float ke=min(hb.x-abs(q.x),hb.y-abs(q.y)); bool yn=abs(wn.y)<@${alt?2:.08}@; sss=.25; ${(GOR[q.ad]||'').replaceAll('@TEPE@','@'+q.a.toFixed(2)+'@')} if(vP.y>@${q.tepe&&!alt?(q.tepe-.42).toFixed(2):999}@) alb=vec3(.99,.94,.84); }`}) }, R={cubuk:cel({ad:'yol',desen:'{ alb=vec3(.97,.90,.76); isl=.5; pr=.3; }'})}
 const kutu=(x,y,z,w,h,d,k,kati)=>{ const o=new T.Mesh(new T.BoxGeometry(w,h,d),k); o.position.set(x,y+h/2,z); o.receiveShadow=true; o.castShadow=y<30; o.userData[kati?'kati':'golge']=1; G.add(o) }
 // üst güverte tavana asılı: yere ayak inmez, altı boş kalır
 for(const q of KATLAR.filter(q=>q.asili)) for(const x of[q.K.x0+.6,q.K.x1-.6]) for(const z of[q.K.z0+.6,q.K.z1-.6]) kutu(x,q.a,z,.5,78-q.a,.5,R.cubuk)
 for(const q of KATLAR){ const K=q.K, parca=q.alt!==undefined, ust=KM(q), dip=q.dolu?-.3:parca?q.a-.05:q.a-1.6, ad=q.K.x1-q.K.x0, de=q.K.z1-q.K.z0, nx=q.duz&&!q.delik?4:Math.ceil(ad),nz=q.duz&&!q.delik?4:Math.ceil(de),P=[],ix=[]
  // kavisli rampa: yarım halka örülür, yanları yere iner
  if(q.halka){ const [cx,cz,r0,r1]=q.halka, N=72,M=14, nok=(i,j)=>{ const a=i/N*Math.PI,d=r0+(r1-r0)*j/M,x=cx+Math.cos(a)*d,z=cz-Math.sin(a)*d; return [x,q.f.y(x,z),z] }, ag=(L,I,m)=>{ const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(L,3)); g.setIndex(I); g.computeVertexNormals(); const o=new T.Mesh(g,m); o.castShadow=o.receiveShadow=true; o.userData.golge=1; G.add(o) }
    for(let j=0;j<=M;j++) for(let i=0;i<=N;i++){ P.push(...nok(i,j)); if(i<N&&j<M){ const k=j*(N+1)+i; ix.push(k,k+N+1,k+1,k+1,k+N+1,k+N+2) } } { const ax=P[3]-P[0],az=P[5]-P[2],bx=P[(N+1)*3]-P[0],bz=P[(N+1)*3+2]-P[2]; if(az*bx-ax*bz<0) for(let i=0;i<ix.length;i+=3) [ix[i+1],ix[i+2]]=[ix[i+2],ix[i+1]] } ag(P,ix,ust)
    const W=[],WI=[], serit=L=>L.forEach((p,i)=>{ W.push(p[0],p[1],p[2],p[0],-.3,p[2]); if(i){ const m=W.length/3-4; WI.push(m,m+1,m+2,m+2,m+1,m+3) } }), sira=(f,c)=>Array.from({length:c+1},(_,i)=>f(i)); serit(sira(i=>nok(i,M),N)); serit(sira(i=>nok(i,0),N)); serit(sira(j=>nok(N,j),M)); ag(W,WI,cel({ad:'yol',cift:1,desen:'{ alb=vec3(.93,.80,.58); isl=.5; pr=.3; if(yn) alb=vec3(.84,.38,.28); }'}))
    for(const [j,rr] of [[M,.5],[0,.5]]){ const t=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(sira(i=>new T.Vector3(...nok(i,j)),36).filter((_,k)=>k%2===0).map(v=>v)),72,rr,8),cel({ad:'yol',desen:'{ alb=vec3(.99,.92,.76); isl=.7; pr=.22; }'})); t.userData.golge=1; G.add(t) }
    continue }
  // yanardağ: halka halka örülür, kenarı yuvarlak
  if(q.cember){ const [cx,cz,r0]=q.cember, N=56,M=26; for(let j=0;j<=M;j++) for(let i=0;i<=N;i++){ const a=i/N*Math.PI*2,d=r0*j/M,x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d; P.push(x,q.f.y(x,z)+.03,z); if(i<N&&j<M){ const k=j*(N+1)+i; ix.push(k,k+1,k+N+1,k+1,k+N+2,k+N+1) } } const o=new T.Mesh(new T.BufferGeometry(),ust); o.geometry.setAttribute('position',new T.Float32BufferAttribute(P,3)); o.geometry.setIndex(ix); o.geometry.computeVertexNormals(); if(o.geometry.attributes.normal.getY(200)<0){ for(let i=0;i<ix.length;i+=3) [ix[i],ix[i+1]]=[ix[i+1],ix[i]]; o.geometry.setIndex(ix); o.geometry.computeVertexNormals() } o.castShadow=o.receiveShadow=true; o.userData.golge=1; G.add(o); continue }
  for(let j=0;j<=nz;j++) for(let i=0;i<=nx;i++){ const x=K.x0+ad*i/nx,z=K.z0+de*j/nz; P.push(x,q.f.y(x,z)+(parca?.03:0),z); if(i<nx&&j<nz){ const a=j*(nx+1)+i,b=a+nx+1; ix.push(a,b,a+1,a+1,b,b+1) } }
  if(q.delik){ const [cx,cz,r0]=q.delik; const t=[]; for(let i=0;i<ix.length;i+=3){ const [a,b,c]=[ix[i],ix[i+1],ix[i+2]]; if(hypot((P[a*3]+P[b*3]+P[c*3])/3-cx,(P[a*3+2]+P[b*3+2]+P[c*3+2])/3-cz)>r0) t.push(a,b,c) } const n0=P.length/3; for(let k=0;k<n0;k++) P.push(P[k*3],dip,P[k*3+2]); ix.length=0; for(let i=0;i<t.length;i+=3) ix.push(t[i],t[i+1],t[i+2]); for(let i=0;i<t.length;i+=3) ix.push(n0+t[i],n0+t[i+2],n0+t[i+1])
    const h=new T.Mesh(new T.TorusGeometry(r0+.2,.75,10,72),cel({ad:'yol',desen:'{ alb=vec3(.93,.36,.28); isl=.7; pr=.22; }'})); h.rotation.x=Math.PI/2; h.position.set(cx,q.a,cz); h.userData.golge=1; G.add(h)
    const d=new T.Mesh(new T.CylinderGeometry(r0+.1,r0+.1,q.a-dip,72,1,true),cel({ad:'yol',cift:1,desen:'{ alb=vec3(.86,.36,.28); isl=.4; pr=.3; }'})); d.position.set(cx,(q.a+dip)/2,cz); d.userData.golge=1; G.add(d) }
  if(q.ayak) for(const x of[K.x0+7,K.x1-7]) for(const z of[K.z0+7,K.z1-7]) kutu(x,-6.5,z,5,dip+6.5,5,cel({ad:'yol',desen:'{ alb=mix(vec3(.62,.32,.20),vec3(.74,.42,.26),.5+.5*sin(vP.y*1.3)); isl=.5; pr=.3; }'}),1)
  // yan duvarlar: kenar noktasından dibe
  const yan=L=>{ for(let i=1;i<L.length;i++){ const a=L[i-1],b=L[i],n0=P.length/3; for(const k of[a,b]) P.push(P[k*3],P[k*3+1],P[k*3+2],P[k*3],dip,P[k*3+2]); ix.push(n0,n0+1,n0+2,n0+2,n0+1,n0+3) } }, sira=(f,c)=>Array.from({length:c+1},(_,i)=>f(i)); yan(sira(i=>i,nx).reverse()); yan(sira(i=>nz*(nx+1)+i,nx)); yan(sira(j=>j*(nx+1),nz)); yan(sira(j=>j*(nx+1)+nx,nz).reverse())
  const o=new T.Mesh(new T.BufferGeometry(),ust); o.geometry.setAttribute('position',new T.Float32BufferAttribute(P,3)); o.geometry.setIndex(ix); o.geometry.computeVertexNormals(); o.receiveShadow=true; o.castShadow=!q.asili&&!q.delik&&q.a<30; // raflar yere gölge düşürmez, salon aydınlık kalır
  o.userData.golge=1; if(q.delik||q.tur==='masa') o.userData.isiksiz=1; G.add(o)
  if(!parca&&!q.dolu&&!q.delik&&q.K.y!==0&&q.a>1) kutu((K.x0+K.x1)/2,dip,(K.z0+K.z1)/2,ad,.1,de,KM(q,1)) }
 // demir kenar: köşeli çelik profil, kayılan çizginin tam altında
 const P=[],ix=[],r=.3; for(const {L,k} of KENARLAR){ const x=k[0]==='x', n0=P.length/3; L.forEach(([a,y,c],i)=>{ for(const [d,h] of[[-r,-.34],[-r,.1],[r,.1],[r,-.34]]) P.push(a+(x?d:0),y+h+.02,c+(x?0:d)); if(i) for(let q=0;q<3;q++){ const m=n0+(i-1)*4+q,e=m+4; x?ix.push(m,m+1,e,m+1,e+1,e):ix.push(m,e,m+1,m+1,e,e+1) } }); for(const m of[n0,P.length/3-4]) ix.push(m,m+1,m+2,m,m+2,m+3,m,m+2,m+1,m,m+3,m+2) }
 const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(P,3)); g.setIndex(ix); const duz=g.toNonIndexed(); duz.computeVertexNormals(); const o=new T.Mesh(duz,cel({ad:'yol',cift:1,desen:'{ alb=vec3(.99,.92,.76); isl=.7; pr=.22; }'})); o.receiveShadow=true; o.userData.golge=1; G.add(o) }
