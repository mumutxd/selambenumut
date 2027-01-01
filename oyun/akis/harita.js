// Haritanın yerleşimi: duvarlar, kayılan eşyalar, demirler ve hatlar. Zemin oyun/arazi.js içinde.
import {H,ADA,YAYLA} from './oyun/arazi.js'
import {K2} from './tema.js'
import {KAT,KATYOL,KATDEMIR,KATHIZ} from './kat.js'
import {TERSHIZ} from './oyun/ters.js'
const {sin,cos,PI}=Math
// Nokta: [x,y,z,tip,malzeme]; tip o noktadan sonraki parça: p zemin, s eşyanın üstü, r yol, h hava, g demir
const p=(x,z)=>[x,+H(x,z).toFixed(2),z,'p'], r=(x,y,z,m)=>[x,y,z,'r',m], s=(x,y,z)=>[x,y,z,'s'], h=(x,y,z)=>[x,y,z,'h']
const sarmal=(x,z,R,y0,y1,a0,tur,m)=>{ const n=Math.round(Math.abs(tur)*8); return Array.from({length:n+1},(_,i)=>{ const a=a0+tur*2*PI*i/n; return r(x+R*cos(a),+(y0+(y1-y0)*i/n).toFixed(2),z+R*sin(a),m) }) }
// K2: hat uyuyan canavarın sırtından geçer; önü ve arkası dil
const K2SIRT=[[-112,0,-52],[-124,2.2,-56],[-138,6.8,-60],[-152,10.4,-62.5],[-164,12.9,-62.5],[-171.4,15.2,-62.5],[-179,18.1,-62],[-187,20.1,-62],[-198,21.6,-62],[-209,20.1,-62],[-217,18.1,-62],[-224.6,15.3,-62.5],[-232,13.5,-63],[-243,13.1,-63.5]].map(([x,y,z])=>r(x,y,z,'karton'))
// ---- Duvarlar: [x,z,genişlik,derinlik,alt,üst]
export const DUVAR=[
 // salon ile yatak odası arası (x=20): kapı z -92..-28, rafın geçtiği delik z -258..-234, y 36..60
 [20,-14,4,28,0,78],[20,-163,4,142,0,78],[20,-60,4,64,60,78],[20,-247,4,26,0,36],[20,-247,4,26,60,78],
 // ev ile bahçe arası (z=0): bahçe kapısı x -152..-72, kedi kapısı x -42..-18, yatak odası penceresi x 150..252
 [-236,0,168,4,0,78],[-112,0,80,4,62,78],[-57,0,30,4,0,78],[-30,0,24,4,22,78],[66,0,168,4,0,78],[201,0,102,4,62,78],[286,0,68,4,0,78]]
export const ACIKLIK=[{ad:'Bahçe kapısı',e:'z',a:-152,b:-72,y0:0,y1:62},{ad:'Kedi kapısı',e:'z',a:-42,b:-18,y0:0,y1:22},{ad:'Pencere',e:'z',a:150,b:252,y0:8,y1:62},{ad:'Oda kapısı',e:'x',a:-92,b:-28,y0:0,y1:60},{ad:'Raf deliği',e:'x',a:-260,b:-234,y0:36,y1:60}]
// Dev ekranlar: televizyon salonun yan duvarında, bilgisayar ekranı masanın üstünde rafın yukarısında; önlerinde eşya yok
export const TVY={x:17,y:43.5,z:-161,en:106,boy:59.6}, BLY={x:171,y:59.4,z:-258.6,en:58,boy:32.6}
// ---- Kayılan eşyalar: [ad, x, z, w, d, alt, üst, malzeme]
export const ESYA=[
 ['raf',-163,-250,194,19,41.4,43,'tahta'], ['televizyon ünitesi',-140,-249,96,20,0,10,'mor'],
 ['akvaryum dolabı',-26,-246,60,26,0,13,'tahta'], ['akvaryum',-26,-246,60,26,13,38,'cam'],
 ['yemek masası',-274,-66,64,52,11.4,13,'tahta'], ['masa ayağı',-300,-86,3,3,0,11.4,'mor'],['masa ayağı',-251,-86,3,3,0,11.4,'mor'],['masa ayağı',-300,-46,3,3,0,11.4,'mor'],['masa ayağı',-251,-46,3,3,0,11.4,'mor'],
 ['koltuk minderi',-198,-75,66,15,0,8,'kumas'], ['koltuk sırtı',-198,-63,74,10,0,14,'kumas'], 
 ['kitap',-14,-206,34,16,0,9,'kitap1'],['kitap',-14,-191,34,14,0,6,'kitap2'],['kitap',-14,-177,34,14,0,3,'kitap3'],
 ['yatak minderi',70,-168,68,50,5,13,'yorgan'], ['yatak altı',70,-168,70,52,1.5,5,'tahta'], ['yatak başı',34.5,-168,3,56,0,26,'tahta'],
 ['bilgisayar masası',170,-243,80,28,15.4,17,'tahta'],['masa ayağı',133,-243,3,24,0,15.4,'mor'],['masa ayağı',207,-243,3,24,0,15.4,'mor'],
 ['oda rafı',134,-251,224,16,38.4,40,'tahta'],
 ['ağaç gövdesi',224,168,20,20,0,110,'kabuk'],
 ['piknik bankı',-60,262,56,9,8.4,10,'tahta'],['piknik ayağı',-82,262,3,8,0,8.4,'mor'],['piknik ayağı',-38,262,3,8,0,8.4,'mor'],
 ['saksı',-238,30,18,18,0,12,'saksi'],['saksı',-28,17,10,10,0,8,'saksi']]
if(KAT) for(let i=ESYA.length;i--;) if(/^(raf|televizyon ünitesi|yemek masası|masa ayağı|koltuk minderi|koltuk sırtı|kitap|bilgisayar masası|oda rafı)$/.test(ESYA[i][0])) ESYA.splice(i,1) // yerlerinde kat.js'in parkurları
// Sokak parçaları: [ad, x, z, en, derinlik, yükseklik, tür]. Görünen ve çarpılan aynı kutudur (k2ev.js sokak)
export const SOKAK=[['uzun blok',-41,-62,30,7,1.6,'blok'],['TV bloğu',-6,-112,7,26.6,1.6,'blok'],['grafiti duvarı',-24,-50,36,2.4,13,'duvar']]
if(KAT) SOKAK.splice(0,9) // kapı önü açık
// mantarlar: üstüne inince zıplatır
export const MANTAR=[[34,76,9,7],[-10,38,8,6],[-28,168,8,6],[-214,84,9,7],[-292,132,9,7],[-88,233,8,6]]
// ---- Demirler: noktaların içinden geçen boru; kıvrılanlar küçük parçalara bölünür. y = borunun üstü
export const DEMIR=[
 {ad:'Zincir',tur:'zincir',p:[[-244,45,-237],[-206,41,-212],[-160,33,-196],[-112,24,-188],[-84,14.5,-160],[-88,6,-126],[-95,2.4,-98],[-98,1.9,-70]]},
 {ad:'Kapı demiri',p:[[-157,1.8,-16],[-173,2.2,-16],[-184,4.1,-16],[-197,4.1,-15.6],[-205,4.1,-12.2],[-211,4,-7.2]]},
 {ad:'Çukur demiri',p:[[-240,1.8,-118],[-239,1.8,-142],[-233,1.8,-160],[-221,1.8,-175]]},
 {ad:'Kitap demiri',p:[[-14,10.9,-213],[-14,10.7,-198],[-14,7.7,-183.5],[-14,4.7,-169.5],[-14,1.8,-157]]},
 {ad:'Dolap demiri',p:[[-178.5,11.6,-243],[-98,11.6,-243]]},
 {ad:'Kutu demiri',p:[[56,null,-60],[62,null,-60],[82,null,-60],[88,null,-60]]},
 // Salon zinciri: kanal ağzı > uzun blok > kıvrık demir > TV bloğu > dönüş demiri > çukur. Aralar 6 birim ve uçlar aynı hizada: demir mıknatıssızdır, pay yana yarım birimdir
 {ad:'Salon demiri',p:[[-20,1.75,-65.3],[-15,1.8,-65.7],[-10.8,1.9,-69],[-9.3,1.9,-75],[-9.3,1.8,-92.5]]},
 {ad:'Uzun blok kenarı',tur:'kenar',p:[[-55.5,1.72,-58.7],[-26.2,1.72,-58.7]]},{ad:'Uzun blok kenarı',tur:'kenar',p:[[-55.5,1.72,-65.3],[-26.2,1.72,-65.3]]},
 {ad:'TV bloğu kenarı',tur:'kenar',p:[[-9.3,1.72,-98.8],[-9.3,1.72,-124.8]]},{ad:'TV bloğu kenarı',tur:'kenar',p:[[-2.7,1.72,-98.8],[-2.7,1.72,-124.8]]},
 {ad:'Dönüş demiri',p:[[-9.3,1.75,-131],[-10.4,1.8,-137],[-15,1.9,-142],[-23,1.9,-143.8],[-34,1.9,-144],[-72,1.9,-144],[-87,1.7,-144]]},
 {ad:'İniş demiri',p:[[-184.5,11.5,-243],[-190,11,-242.2],[-194,9.8,-238],[-195,7.4,-226],[-195,3.8,-206],[-195,2.1,-191]]},
 {ad:'Rampa demiri',p:[[174,9.9,-28],[153,9.9,-28],[145,9.4,-28],[137,7.5,-28],[129,6.3,-28],[121,6.1,-28],[104,1.9,-28]]},
 {ad:'Park yılanı',tur:'yilan',p:[[142,9.4,-172],[166,9.9,-172],[196,11,-164],[232,13,-158],[256,14,-146],[292,13.4,-142],[306,11.6,-118]]},
 {ad:'Yatak demiri',p:[[112,1.8,-196],[112,1.8,-140]]},
 {ad:'Teras demiri',p:[[-80,1.8,8],[-80,1.8,24]]},
 {ad:'İp hattı',tur:'ip',p:[[193,34.7,131],[120,31,130],[30,24,124],[-18,19.3,113.4]]},
 {ad:'İp hattı 2',tur:'ip',p:[[-56,15.3,105],[-90,14.3,95.6],[-122,13.3,86]]},
 {ad:'Kanal demiri',p:[[96,1.9,252],[40,1.9,262],[10,1.9,262]]},
 {ad:'Bank demiri',p:[[-88,11.6,262],[-32,11.6,262]]},
 {ad:'Havuz demiri',p:[[-269,1.9,160],[-262,1.9,191],[-242,1.9,211],[-215,1.9,218]]},
 {ad:'Masa inişi',p:[[-262,14.6,-94],[-262,1.9,-140]]},
 {ad:'Yatak ucu demiri',p:[[34,1.8,-126],[70,1.8,-126]]},
 {ad:'Bilgisayar inişi',p:[[190,18.6,-231],[178,9.9,-188]]},
 {ad:'Duvar dibi demiri',tur:'yilan',p:[[40,1.8,-24],[56,1.8,-20],[74,1.8,-24],[90,1.8,-20]]},
 {ad:'Dere demiri',p:[[-206,1.9,238],[-168,1.9,244],[-128,1.9,238]]},
 {ad:'Tepe demiri',tur:'yilan',p:[[238,null,24],[262,null,34],[284,null,54],[292,null,82]]},
 {ad:'Kademe demiri',p:[[10,1.9,171],[24,1.9,171],[34,5,171],[48,5,171],[56,3.2,171],[64,3.2,171],[74,1.9,171]]},
 {ad:'Köstebek demiri',p:[[44,1.9,186],[64,1.9,184],[84,1.9,176]]},
 {ad:'Pencere demiri',p:[[212,17.6,37],[207,11.6,54],[199,1.9,82]]},
 {ad:'Çit demiri',p:[[-290,1.9,34],[-262,1.9,20],[-200,1.9,18]]}]
// Çiçek adalarının bordürü ve dalga duvarın tepesi de kayılır (boruyu k2ev.js çizer)
export const adaKontur=(a,n=40)=>{ let cx=0,cz=0; for(const q of a.L){ cx+=q[0]/a.L.length; cz+=q[1]/a.L.length } return Array.from({length:n},(_,i)=>{ const t=i/n*2*PI; let r=0; while(a.s(cx+r*cos(t),cz+r*sin(t))<0) r+=.05; return [cx+r*cos(t),cz+r*sin(t)] }) }
ADA.forEach((a,i)=>{ const K=adaKontur(a,26), y0=Math.max(...K.map(q=>H(q[0],q[1]))); a.y=y0+a.h; DEMIR.push({ad:'Çiçek adası '+(i+1),tur:'kenar',p:[...K,K[0]].map(([x,z])=>[x,a.y+.12,z])}) })
if(KAT){ const al=ad=>DEMIR.find(d=>d.ad===ad)
 al('Duvar dibi demiri').p=[[32,1.8,-24],[42,1.8,-20],[54,1.8,-24],[64,1.8,-21]] // lila tüpün ağzı boş kalsın
 al('Kutu demiri').p.splice(2,2,[74,null,-60])
 al('Park yılanı').p.splice(3,9,[211,11.8,-161])
 for(let i=DEMIR.length;i--;) if(/^(Zincir|Çukur demiri|Kitap demiri|Dolap demiri|Salon demiri|Uzun blok kenarı|TV bloğu kenarı|Dönüş demiri|İniş demiri|Yatak demiri|Masa inişi|Bilgisayar inişi)$/.test(DEMIR[i].ad)) DEMIR.splice(i,1)
 DEMIR.push(...KATDEMIR) }
for(const q of YAYLA) if(q.tepe) DEMIR.push({ad:q.ad+' tepesi',tur:'kenar',p:q.tepe.filter(t=>t[2]>6).filter((_,i)=>i%4===0).map(([x,z])=>[x,+(H(x,z)+.35).toFixed(2),z])})
for(const q of DEMIR) for(const n of q.p) n[1]??=+(H(n[0],n[2])+1.9).toFixed(2)
// ---- Hızlandıran şeritler: [x,z,yön(derece, 0=+z, 90=+x),boy]
// Canlı evde bunlar basılan tuşlardır (tus.js); her biri bir yolun ya da rampanın ağzında durur
export const HIZ=KAT?[[10,-60,90,19],[186,112,6,19],[250,88,45,19]]:K2?[[10,-60,90,19],[246,-166,144,19],[186,112,6,19],[250,88,45,19],[-120,-207,90,19]]:[]
HIZ.push(...KATHIZ) // beşinci sayı: katın yüksekliği
HIZ.push(...TERSHIZ) // ters dönen parkurların girişleri (oyun/ters.js)
// ---- Hatlar
const ORT=[r(20,40.2,-250,'tahta'),r(30,40.05,-251,'tahta')]
export const HARITA=[
 {ad:'Büyük tur',p:[s(-252,43,-250),s(-160,43,-250),h(-67,43,-248),s(-50,38,-246),s(-10,38,-246),r(3,38,-247,'tahta'),...ORT,s(60,40,-251),s(180,40,-251),s(236,40,-250),r(245,40,-249,'tahta'),r(262,39,-247,'tahta'),...sarmal(284,-222,19,38,11,-PI*.6,1.475,'tahta'),r(276,8.4,-196,'tahta'),p(258,-180),p(236,-150),p(226,-120),p(214,-84),p(204,-40),p(202,0),p(206,40),p(196,84),p(188,118),
  r(190,.1,138,'agac'),...sarmal(224,168,33,3,33,PI,-1.75,'agac'),r(202,33.6,133,'agac'),r(184,33,125,'agac'),h(164,32,114),
  r(152,30.4,110,'agac'),h(124,27.6,104),r(112,26,102,'agac'),h(86,23,104),r(74,21.4,106,'agac'),h(48,18,106),r(36,16.4,104,'agac'),h(12,12.6,98),r(0,11,96,'agac'),r(-32,.1,92,'agac'),p(-60,92),p(-120,104),p(-170,136),p(-215,146),p(-240,164),p(-246,130),p(-222,100),p(-190,62),p(-152,24),p(-139,0),p(-126,-18),p(-111,-36),
  ...(K2?K2SIRT:[r(-112,0,-52,'karton'),r(-138,8,-61,'karton'),s(-164,14,-63),s(-226,14,-63),h(-234,14,-63)]),s(-250,13,-64),s(-282,13,-66),r(-297,13.1,-76,'karton'),r(-307,16.5,-104,'karton'),r(-308,31,-160,'karton'),r(-306,40,-212,'karton'),r(-296,43,-238,'karton'),r(-276,43.1,-249,'karton'),s(-258,43,-250)]},
 // büyük halka: üç çukur, iki kanal, yarım boru, kabartılar, pencere, oda ve salon kutuları; yan hatlar ona bağlı
 {ad:'Büyük halka',kapali:1,p:[p(-124,-128),p(-100,-106),p(-84,-72),p(-80,-45),p(-92,-15),p(-108,15),p(-130,58),p(-165,94),p(-202,130),p(-208,164),p(-190,180),p(-165,188.5),p(-140,192),p(-110,187),p(-80,177),p(-50,182),p(-20,206),p(10,229),p(35,236),p(62,229),p(92,217),p(122,213.5),p(152,213.5),p(178,213),p(193,217),p(199,212),p(192,207),p(176,209),p(160,203),p(154,182),p(155,150),p(158,119),p(158,92),p(158,65),p(174,36),p(196,8),p(206,-26),p(214,-58),p(204,-78),p(180,-72),p(150,-64),p(122,-60),p(97,-60),p(72,-60),p(47,-60),p(20,-52),p(2,-41),p(-28,-38),p(-54,-42),p(-72,-54),p(-84,-76)]},
 {ad:'Meydan hattı',p:[p(-108,15),p(-116,44),p(-104,74),p(-84,104),p(-74,112),p(-50,112),p(-34,122),p(-14,128),p(4,128),p(25,127),p(46,126),p(68,122),p(86,118),p(98,106),p(114,96),p(136,110),p(156,122),p(158,92),p(158,66)]},
 {ad:'Salon yan hattı',p:[p(-74,-206),p(-84,-208),p(-102,-214),p(-122,-222),p(-146,-222),p(-172,-204),p(-190,-172),p(-170,-136),p(-130,-126)]},
 {ad:'Zemin turu',kapali:1,p:[p(-270,-150),p(-296,-196),p(-292,-232),p(-256,-222),p(-238,-204),p(-210,-212),p(-180,-211),p(-112,-206),p(-76,-190),p(-42,-160),p(-20,-142),p(-12,-118),p(-12,-92),p(-12,-72),p(-4,-54),p(20,-54),p(76,-60),p(124,-74),p(160,-90),p(206,-118),p(250,-112),p(286,-90),p(300,-60),p(262,-34),p(212,-22),p(200,10),p(190,60),p(150,100),p(124,150),p(110,196),p(60,226),p(0,220),p(-60,186),p(-110,176),p(-150,160),p(-206,140),p(-244,160),p(-226,196),p(-180,206),p(-150,150),p(-140,90),p(-112,44),p(-112,0),p(-120,-36),p(-134,-84),p(-150,-128),p(-190,-140),p(-232,-140)]},
 {ad:'Zincir hattı',p:[s(-256,43,-250),s(-250,43,-246),h(-247,43,-240),[-244,43,-237,'g','yok'],p(-98,-70),p(-64,-46),p(-28,-38),p(0,-41),p(20,-54),p(50,-60)]},
 {ad:'Kitap hattı',p:[p(-150,-206),p(-100,-206),r(-74,0,-206,'karton'),r(-34,9,-206,'karton'),s(-28,9,-206),h(-14,9,-202),s(-14,6,-191),s(-14,3,-178),p(-14,-162),p(-22,-154),p(-36,-151),p(-50,-151)]},
 {ad:'Yorgan hattı',p:[p(24,-60),p(50,-96),p(88,-112),r(108,0,-122,'yorgan'),r(100,8,-140,'yorgan'),r(88,13,-150,'yorgan'),s(78,13,-160),r(76,13,-190,'karton'),r(88,14.4,-212,'karton'),r(112,16.6,-236,'karton'),r(132,17,-238,'karton'),s(150,17,-236),s(192,17,-236),r(208,17,-234,'karton'),r(232,14,-226,'karton'),r(244,7.4,-196,'karton'),p(246,-184),p(262,-130)]},
 {ad:'Park turu',kapali:1,p:[p(180,-120),p(196,-140),p(222,-132),p(250,-112),p(278,-108),p(300,-90),p(306,-60),p(280,-34),p(244,-44),p(222,-56),p(204,-76),p(190,-100)]},
 {ad:'Dere hattı',p:[p(104,128),p(98,170),p(94,200),p(70,226),p(36,236),p(0,222),p(-40,196),p(-80,176),p(-120,190),p(-150,176),p(-180,164),p(-215,128),p(-250,160)]},
 {ad:'Bahçe turu',kapali:1,p:[p(-112,30),p(-60,30),p(-20,26),p(50,22),p(106,26),p(112,76),p(160,78),p(198,50),p(238,58),p(286,110),p(296,180),p(270,236),p(200,256),p(120,246),p(60,266),p(-40,248),p(-140,262),p(-240,256),p(-296,210),p(-292,140),p(-262,72),p(-210,52),p(-160,40)]},
 {ad:'İp hattı',p:[s(222,33,135),h(200,33.6,133),[193,34.7,131,'g','yok'],h(-19,19.2,113.2),s(-30,14.6,110),s(-42,14.9,108.6),h(-50,15,106.6),[-56,15.3,105,'g','yok'],h(-124,13.1,85.4),s(-145,12.4,78),s(-156,9.9,67),s(-166,1.9,57),p(-178,60),p(-200,104),p(-216,134),p(-222,170)]},
 {ad:'Arka bahçe yolu',p:[p(212,60),p(244,82),r(266,.1,104,'agac'),r(288,8,136,'agac'),r(291,15,180,'agac'),r(278,19.5,218,'agac'),r(262,20.5,234,'agac'),h(244,20.5,243),r(232,18,247,'agac'),h(206,15.8,252),r(194,14,253,'agac'),h(166,12,252),r(154,10.6,251,'agac'),r(128,9.6,246,'agac'),h(108,8.6,236),p(86,218),p(50,228),p(0,222),p(-30,200)]},
 {ad:'Mantar hattı',p:[p(-112,8),p(-60,60),p(-10,70),r(4,0,78,'agac'),r(21,8.6,76,'agac'),h(23,9,76),p(62,72),p(96,80),p(140,60),p(190,50)]},
 // orta kat: yerle tavan arası. Köprü duvar yolundan ayrılıp çukurun üstünden geçer; pencere yolu sarmaldan ayrılıp bahçeye çıkar; kemer havuzu aşar
 {ad:'Köprü',p:[r(-304.5,33.65,-172,'karton'),r(-301.5,31.7,-162,'karton'),r(-293.5,29.7,-153.5,'karton'),r(-277,27.6,-147,'karton'),r(-250,25,-141,'karton'),r(-215,23,-136,'karton'),r(-180,22.2,-133,'karton'),r(-148,21.4,-129,'karton'),r(-120,20.4,-122,'karton'),r(-96,17.2,-113,'karton'),r(-74,7.4,-104,'karton'),r(-58,.9,-101,'karton'),p(-46,-101),p(-20,-101),p(-15,-88),p(-18,-74)]},
 {ad:'Pencere yolu',p:[r(309,31.3,-212,'tahta'),r(311,30.4,-196,'tahta'),r(311,28.6,-165,'tahta'),r(310,26.4,-125,'tahta'),r(307,24.6,-88,'tahta'),r(298,22,-56,'tahta'),r(278,19.5,-32,'tahta'),r(254,17.6,-14,'tahta'),r(236,16.6,1,'tahta'),r(222,16,18,'tahta'),h(212,16.4,34),p(196,66),p(180,84)]},
 // Kanalın üstünden aşan kemer: ip buraya iner, iki yanı kıyıya
 {ad:'Kemer tüneli',w:15,p:[p(-116,107),r(-126,.06,97,'tunel'),r(-131,4.6,92,'tunel'),r(-138,9.9,85,'tunel'),r(-147,12.4,76,'tunel'),r(-156,9.9,67,'tunel'),r(-163,4.6,60,'tunel'),r(-168,.06,55,'tunel'),p(-178,45)]},
 // Dev canavarın kolları: kafası 12 birim yukarıda düzlük, her kol başka yere iner (kanal, meydan, kedi kapısı, ip)
 {ad:'Kol kanal',w:5.5,p:[r(-57,12,62,'kol'),r(-67,10.4,54.5,'kol'),r(-79,5.6,43.5,'kol'),r(-88,1.2,35,'kol'),r(-95,.06,28.5,'kol'),p(-96.7,26.7)]},
 {ad:'Kol meydan',w:5.5,p:[r(-38,12,64,'kol'),r(-24,10.2,60,'kol'),r(-7,5.2,55,'kol'),r(7,1.1,53,'kol'),r(16,.06,53,'kol'),p(27,57)]},
 {ad:'Kol kapı',w:5.5,p:[r(-48,12,57,'kol'),r(-51,10,46,'kol'),r(-50,5,33,'kol'),r(-46,1.1,22,'kol'),r(-42,.06,14,'kol'),p(-36,7)]},
 {ad:'Kol ip',w:5.5,p:[r(-43,12,76,'kol'),r(-30,12.5,84,'kol'),r(-21,13.3,96,'kol'),r(-22,14.1,107,'kol'),r(-34,14.7,110,'kol'),r(-50,15,106.6,'kol'),h(-51,15,106.3),[-62,15.1,103.3,'s']]},
 {ad:'Havuz kemeri',p:[p(-134,104),r(-144,null,116,'agac'),r(-150,3,128,'agac'),r(-160,9.5,141,'agac'),r(-177,15.8,153,'agac'),r(-198,19,160,'agac'),r(-224,19.4,168,'agac'),r(-250,16.8,178,'agac'),r(-270,12.4,192,'agac'),r(-282,7,210,'agac'),r(-284,2,228,'agac'),p(-281,240),p(-240,258)]}]
if(KAT) for(const e of ESYA) if(/^akvaryum/.test(e[0])){ e[5]*=.74; e[6]*=.74 } // teras yolu üstünden geçsin diye alçaltıldı
if(KAT){ // evin içindeki eski yollar kalktı; bahçenin yolları duruyor, üst katların yolları kat.js'te
 { const P=HARITA.find(q=>q.ad==='Büyük tur').p,i=P.findIndex(n=>n[0]===0&&n[1]===11); if(i<0||P[i+1][0]!==-32) throw Error('ahtapot'); P.splice(i,2,r(-1,12,92,'agac'),r(-8,12.1,82,'agac'),r(-21,12.15,73,'agac'),s(-36,12,69),s(-47,12,66),s(-57,12,62)) // ahtapotun başına iner, oradan dört koldan birine
  P.splice(P.findIndex(n=>n[0]===-111&&n[2]===-36)+1); P.splice(0,P.findIndex(n=>n[0]===206&&n[2]===40)) }
 for(let i=HARITA.length;i--;) if(/^(Salon yan hattı|Zemin turu|Zincir hattı|Kitap hattı|Yorgan hattı|Köprü|Pencere yolu|Büyük halka|Büyük tur|Bahçe turu|İp hattı|Arka bahçe yolu|Meydan hattı|Mantar hattı|Park turu|Dere hattı)$/.test(HARITA[i].ad)) HARITA.splice(i,1)
 HARITA.push(...KATYOL) }
for(const q of HARITA) for(const n of q.p) n[1]??=+(H(n[0],n[2])+.1).toFixed(2)
