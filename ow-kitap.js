// Off-White kimlik kitabının sayfaları. Kurallar Umut'un konsept çalışmasından: 45° çizgi, dört köşede tırnaklı kelime, ortada tek figür, turuncu yalnızca etikette.
const OW_KITAP=(()=>{
  const T='#37d5d2', S='#0d0d10', P='#4a37a0', O='#ff6a4d', Y='#a4e04a'; let no=0
  const y=(t,x,yy,b,c=S,ek='')=>`<text x="${x}" y="${yy}" font-size="${b}" fill="${c}" ${ek}>${t}</text>`, son='text-anchor="end"', orta='text-anchor="middle"', ince='font-weight="400"'
  const p=(l,x,yy,c=S,b=24)=>l.map((t,i)=>y(t,x,yy+i*b*1.35,b,c,ince)).join('')
  const kutu=(x,yy,w,h,c,ek='')=>`<rect x="${x}" y="${yy}" width="${w}" height="${h}" fill="${c}" ${ek}/>`
  // işaret: 18 birimlik kare, kol 7, kalınlık 2, çapraz 45°
  const OK='<path d="M0 0H7V2H3.414L9 7.586 14.586 2H11V0H18V7H16V3.414L10.414 9 16 14.586V11H18V18H11V16H14.586L9 10.414 3.414 16H7V18H0V11H2V14.586L7.586 9 2 3.414V7H0z"/>'
  const isaret=(x,yy,w,c=S)=>`<g transform="translate(${x} ${yy}) scale(${w/18})" fill="${c}">${OK}</g>`
  const serit=(x,yy,w,h,a,c=S)=>{ const id='owk'+no++; return `<clipPath id="${id}"><rect x="${x}" y="${yy}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})" fill="${c}">${[...Array(Math.ceil((w+h)/a/2)+1)].map((_,j)=>`<path d="M${x+j*2*a-h} ${yy+h}l${h} ${-h}h${a}l${-h} ${h}z"/>`).join('')}</g>` }
  // dört köşe kuralı: her yüzey bununla dizilir
  const yuz=(x,yy,w,h,k,ic='',zemin=T,c=S,b=Math.max(10,Math.min(w,h)/14))=>{ const m=Math.min(w,h)/12, q=t=>t?`"${t}"`:''; return `${kutu(x,yy,w,h,zemin)}${y(q(k[0]),x+m,yy+m+b*.72,b,c)}${y(q(k[1]),x+w-m,yy+m+b*.72,b,c,son)}${y(q(k[2]),x+m,yy+h-m,b,c)}${y(q(k[3]),x+w-m,yy+h-m,b,c,son)}${ic}` }
  const olcu=(t,x,yy,c=T)=>y(t,x,yy,20,c,ince), foto=(ad,x,yy,w,en,d=0)=>{ const h=w/en, q=30; return `<g class="bak" data-u="${ad}"><g transform="rotate(${d} ${x+w/2} ${yy+h/2})"><image href="assets/kimlik/off-white/kabartma/${ad}.webp" x="${x-q}" y="${yy-q}" width="${w+2*q}" height="${h+2*q}"/><rect class="yer" x="${x}" y="${yy}" width="${w}" height="${h}" fill="none" pointer-events="none"/></g></g>` } // kabartma görselleri araclar/magaza/kabart.py'den, w değişirse yeniden üret
  const isik=h=>{ const v=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4); return .2126*v[0]+.7152*v[1]+.0722*v[2] }
  const oran=(a,b)=>{ const [u,v]=[isik(a),isik(b)].sort((a,b)=>b-a); return ((u+.05)/(v+.05)).toFixed(1).replace('.',',') }
  const gofre=f=>`${[[-3,-3.500,'#a9fffb',.75],[-1.500,-1.800,'#d9fffd',.9],[4,5,'#0a6f74',.55],[2,2.500,'#07484c',.8]].map(([x,y,c,o])=>`<g transform="translate(${x} ${y})" opacity="${o}">${f(c)}</g>`).join('')}${f('url(#gofre)')}`
  const EN=u=>OW_URUNLER.find(x=>x.id===u).en
  const sayfalar=()=>{ no=0; return [
    // ön kapak
    yuz(0,0,600,800,['LOGO','RENK','YAZI','DESEN'],`<defs><linearGradient id="gofre" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2b33"/><stop offset=".45" stop-color="${S}"/><stop offset="1" stop-color="#000"/></linearGradient></defs>${gofre(c=>kutu(150,170,300,72,c)+isaret(150,254,300,c)+y('"KİMLİK"',300,664,92,c,orta))}`,T,S,30),
    // logo
    (()=>{ const u=14, X=174, Yy=250, A=98; return `${kutu(0,0,600,800,T)}${y('"LOGO"',40,96,72)}<path d="${[...Array(19)].map((_,i)=>`M${X+i*u} ${Yy-20}v${18*u+40}M${X-20} ${Yy+i*u}h${18*u+40}`).join('')}" stroke="${S}" stroke-width="1" opacity=".35"/>${isaret(X,Yy,18*u)}
<rect x="${X-A}" y="${Yy-A}" width="${18*u+2*A}" height="${18*u+2*A}" fill="none" stroke="${S}" stroke-width="3" stroke-dasharray="9 8"/><path d="M${X-A} ${Yy+126}h${A-24}M${X} ${Yy-34}h${7*u}M${X} ${Yy-42}v16M${X+7*u} ${Yy-42}v16" stroke="${S}" stroke-width="3"/>${y('7',X+49,Yy-44,26,S,orta)}${y('7',X-58,Yy+114,26,S,orta)}
${p(['18 birimlik kare. Kol 7, kalınlık 2, çapraz 45°.','Çevresinde en az bir kol boyu boşluk kalır.'],40,672,S,23)}` })(),
    `${kutu(0,0,600,800,S)}${isaret(40,60,150,T)}${kutu(250,60,110,28,T)}${isaret(250,92,110,T)}${y('"OFF-WHITE"',40,346,86,T,'textLength="520" lengthAdjust="spacingAndGlyphs"')}${y('İşaret',40,244,22,T,ince)}${y('Barlı',250,244,22,T,ince)}${y('Kelime',40,382,22,T,ince)}${isaret(430,146,24,T)}${y('En küçük',410,214,22,T,ince)}${y('8 mm',410,244,22,T,ince)}
${y('"YAPMA"',40,476,60,T)}${[['Döndürme',`<g transform="rotate(24 100 565)">${isaret(62,527,76)}</g>`],['Esnetme',`<g transform="translate(182 540) scale(5.6 2.8)" fill="${S}">${OK}</g>`],['İçini boşaltma',`<g transform="translate(330 528) scale(4.1)" fill="none" stroke="${S}" stroke-width=".45">${OK}</g>`],['Boyama',isaret(466,527,76,O)]].map(([t,s],i)=>{ const x=40+i*134; return `${kutu(x,506,118,118,T)}${s}<path d="M${x} 624l118-118" stroke="${S}" stroke-width="4"/>${y(t,x,656,i===2?18:20,T,ince)}` }).join('')}
${p(['İşaret tek renktir.','Turkuazda siyah, siyahta turkuaz.'],40,714,T,23)}`,
    // renk: şeritlerin boyu gerçek oran
    `${kutu(0,0,600,480,T)}${kutu(0,480,600,160,S)}${kutu(0,640,600,88,P)}${kutu(0,728,600,40,O)}${kutu(0,768,600,32,Y)}${y('"RENK"',40,96,72)}${y('60',30,420,330,S,'letter-spacing="-18"')}${y('Turkuaz',560,412,24,S,son)}${y(T.toUpperCase(),560,444,24,S,son)}${y('20',36,612,140,T,'letter-spacing="-6"')}${y('Siyah',560,582,24,T,son)}${y(S.toUpperCase(),560,614,24,T,son)}${y('11',38,708,68,T)}${y('Mor '+P.toUpperCase(),560,694,24,T,son)}${y('5',40,757,28)}${y('Turuncu '+O.toUpperCase(),560,756,22,S,son)}${y('4',40,792,24)}${y('Fıstık '+Y.toUpperCase(),560,791,22,S,son)}`,
    `${kutu(0,0,600,800,P)}${[[T,S,'Ana ikili'],[S,T,'Kapı, sürüm'],[P,T,'Duvar'],[O,S,'Yalnız etiket'],[Y,S,'Yalnız astar'],[S,P,'Olmaz']].map(([z,c,t],i)=>{ const x=40+i%2*266, v=40+Math.floor(i/2)*196; return `${kutu(x,v,254,184,z,z===P?`stroke="${T}" stroke-width="3"`:'')}${y('"AÇIK"',x+18,v+66,52,c)}${y(oran(z,c)+' : 1',x+18,v+126,24,i===5?T:c)}${y(t,x+18,v+158,22,i===5?T:c,ince)}${i===5?`<path d="M${x} ${v+184}l254-184" stroke="${T}" stroke-width="4"/>`:''}` }).join('')}${y('Beyaz yok.',40,696,52,T)}${y('Adı zaten söylüyor.',40,750,52,T,'textLength="500" lengthAdjust="spacingAndGlyphs"')}`,
    // yazı
    `${kutu(0,0,600,800,T)}${y('"',20,430,560)}${y('"',580,430,560,S,son)}${y('KAPI',300,410,200,S,orta)}${y('"KUTU" "FİŞ"',40,540,72)}${y('"YAZI"',40,618,72)}${p(['Her şeyin üstünde ne olduğu yazar.','Büyük harf, kalın, tırnak içinde. İstisnası yok.'],40,692)}`,
    `${kutu(0,0,600,800,S)}${y('"FİŞ"',28,206,200,T)}${olcu('9 kat, tabela',40,244)}${y('"FİŞ"',36,346,66,T)}${olcu('3 kat, başlık',40,380)}${y('"FİŞ"',40,440,22,T)}${olcu('1 kat, bilgi',40,470)}${kutu(40,520,520,4,T)}${['ABCÇDEFGĞHIİJ','KLMNOÖPRSŞT','UÜVYZ 0123456789'].map((t,i)=>y(t,40,584+i*58,50,T,`textLength="${[480,440,520][i]}" lengthAdjust="spacingAndGlyphs"`)).join('')}${olcu('Helvetica Neue Bold. Uzun metin aynı ailenin incesi.',40,756)}`,
    // desen, yerleşim
    `${kutu(0,0,600,800,T)}${serit(0,0,600,590,52)}${kutu(0,0,330,130,T)}${y('"DESEN"',40,96,72)}<g transform="translate(0 0)">${kutu(210,330,208,64,T)}<path d="M210 330v64M262 330v64M314 330v64M366 330v64M418 330v64" stroke="${S}" stroke-width="3"/>${['a','a','a','a'].map((t,i)=>y(t,236+i*52,372,28,S,orta)).join('')}</g>${p(['45° sağa yükselir. Çizgi kadar boşluk.','Yüzeyin en çok yarısını kaplar,','işaretin arkasına girmez.'],40,656)}`,
    `${kutu(0,0,600,800,P)}${yuz(40,40,330,440,['ÜST','SAĞ','ALT','KÖŞE'],isaret(125,180,160),T,S,24)}<path d="M67.500 40v440M342.500 40v440M40 67.500h330M40 452.500h330" stroke="${S}" stroke-width="1.500" stroke-dasharray="6 6" opacity=".6"/>${yuz(400,40,160,96,['KART','','','55 MM'],isaret(460,68,40),S,T,14)}${yuz(400,160,74,220,['ET','','','İKET'],isaret(413,246,48),O,S,14)}${yuz(490,160,70,220,['Fİ','','','Ş'],serit(490,205,70,130,8),T,S,14)}${yuz(400,404,160,76,['BANT','BANT','',''],'',Y,S,14)}
${y('"YERLEŞİM"',40,574,72,T,'textLength="520" lengthAdjust="spacingAndGlyphs"')}${p(['Dört köşede kelime, ortada tek figür.','Kenar payı kısa kenarın on ikide biri.','Kart da tabela da aynı kuralla dizilir.'],40,646,T)}`,
    // kırtasiye
    `${kutu(0,0,600,800,P)}${y('"KIRTASİYE"',40,96,72,T,'textLength="520" lengthAdjust="spacingAndGlyphs"')}${yuz(40,136,280,396,['ANTETLİ','KÂĞIT','',''],`${isaret(162,196,36)}${[0,1,2,3,4,5,6].map(i=>kutu(63,276+i*22,[232,216,226,140,232,204,96][i],5,'#0d0d1044')).join('')}${serit(40,496,280,36,14)}`,T,S,16)}${olcu('A4',40,560)}
${yuz(344,136,216,108,['','','ZARF','DL'],`${serit(344,136,216,36,14)}`,T,S,14)}${olcu('220 × 110 mm',344,270)}${yuz(344,296,216,140,['','','',''],isaret(414,328,76,T),S,T)}${yuz(344,448,216,140,['İSİM','GÖREV','TELEFON','E-POSTA'],'',T,S,16)}${olcu('85 × 55 mm',344,616)}
${yuz(40,586,280,174,['PERSONEL','','İSİM','2026'],`${kutu(63,640,60,60,S)}${isaret(75,652,36,T)}${serit(236,609,61,91,9)}`,T,S,18)}${p(['Yazışma alanı boş kalır,','desen yalnız kenarda.'],344,694,T,21)}`,
    `${kutu(0,0,600,800,P)}${foto('antet',50,40,340,EN('antet'))}${foto('personel',404,300,140,EN('personel'),5)}${foto('kart',60,480,300,EN('kart'))}`,
    // mağaza
    `${kutu(0,0,600,800,P)}${y('"MAĞAZA"',40,96,72,T)}<path d="M106 190v-30a60 44 0 0 1 120 0v30" fill="none" stroke="${S}" stroke-width="12"/>${yuz(40,186,252,316,['POŞET','','',''],`${isaret(126,246,80)}${serit(40,360,252,142,20)}`,T,S,22)}${olcu('Alt yarı desen',40,530)}
${yuz(320,136,240,240,['','','',''],`${serit(340,156,200,58,15)}${serit(340,298,200,58,15)}${y('"KUTU"',440,272,46,S,orta)}`)}${olcu('Desen, kelime, desen',320,404)}
<path d="M364 430v36" stroke="${O}" stroke-width="12"/>${kutu(320,460,88,176,O)}${y('"ETİKET"',0,0,34,S,`${orta} transform="translate(376 548) rotate(-90)"`)}${olcu('Turuncu yalnız burada',320,664)}
${yuz(440,430,120,206,['FİŞ','','',''],`${[0,1,2,3,4].map(i=>kutu(450,476+i*18,[70,58,76,50,64][i],5,S)+kutu(534,476+i*18,16,5,S)).join('')}${kutu(450,574,100,4,S)}${y('"TOPLAM"',450,604,15)}`,T,S,20)}
${kutu(0,700,600,58,T)}${[0,1,2].map(i=>serit(i*200,700,90,58,15)+y('"BANT"',i*200+145,738,24,S,orta)).join('')}${p(['Aynı üç parça: işaret,','kelime, çizgi.'],40,592,T,24)}`,
    `${kutu(0,0,600,800,P)}${foto('poset',40,50,300,EN('poset'))}${foto('tisort',330,60,240,EN('tisort'))}${foto('kutu',340,300,220,EN('kutu'))}${foto('etiket',90,500,170,EN('etiket'),-6)}`,
    // ürün
    `${kutu(0,0,600,800,S)}${y('"ÜRÜN"',40,96,72,T)}${foto('hoodie',70,130,460,EN('hoodie'),-3)}${p(['Ürüne bas, eline gelsin.'],40,742,T)}`,
    `${kutu(0,0,600,800,P)}${foto('canta',40,40,250,EN('canta'),-4)}${foto('kitap',330,60,220,EN('kitap'))}${foto('sapka',130,460,350,EN('sapka'))}`,
    // Umut'un ilk çalışması, iki sayfaya yayılır
    ...[0,-600].map(k=>`<g class="bak" data-u="tum"><image href="assets/kimlik/off-white/tum.webp" x="${k-14}" y="0" width="1228" height="800" preserveAspectRatio="xMidYMid slice"/></g>`),
    // arka kapak
    yuz(0,0,600,800,['UMUT','SEÇKİN','KONSEPT','2026'],serit(110,200,380,380,27),T,S,30),
  ] }
  return {ad:'Off-White kimlik kitabı',etiket:'"KİMLİK KİTABI"',sayfalar,g:[42.300,40.8,15.4],d:[33,107.5,34]}
})()
