// Dior x 40.000 kimlik kitapçığı: moda dergisi düzeninde düz sayfalar. Evren bilgileri kaynaktan doğrulandı (DEVIR.md). 3D sürüm: denemeler/dior-3d-kitap.
const DIOR_KITAP=(()=>{
  const K='#17120f', A='#c9a24d', R='#8f1420', F='#f1e7d6', T='#cfc3b6', son='text-anchor="end"', orta='text-anchor="middle"', egik='font-style="italic"'
  const y=(t,x,yy,p,c,ek='')=>`<text x="${x}" y="${yy}" font-size="${p}" fill="${c}" ${ek}>${t}</text>`
  const en=(t,yy,p,c,x=300,w=528)=>y(t,x,yy,p,c,`${orta} textLength="${w}" lengthAdjust="spacingAndGlyphs"`)
  // metni satırlara böler: n = satırdaki en çok harf
  const par=(t,x,yy,c,n=47,b=23,ek='')=>t.split(' ').reduce((l,s)=>{ const a=l[l.length-1]; a&&(a+' '+s).length<=n?l[l.length-1]=a+' '+s:l.push(s); return l },[]).map((s,i)=>y(s,x,yy+i*b*1.42,b,c,'class="duz" '+ek)).join('')
  const zemin=c=>`<rect width="600" height="800" fill="${c}"/>`, no=(n,c)=>y(n,564,768,19,c,son)
  const yildiz='<path d="M50 0 62 38 100 50 62 62 50 100 38 62 0 50 38 38z"/>'
  // galaksi: iki sayfaya yayılan sarmal, yarık ortasından geçer
  let t=7; const r=()=>(t=t*16807%2147483647)/2147483647
  const boy=['','',''], sis=[]
  for(let i=0;i<1500;i++){ const u=Math.pow(r(),.62), a=(i%4)*Math.PI/2+u*5.2+(r()-.5)*(.9-.35*u), d=u*560; boy[r()<.68?0:r()<.8?1:2]+=`M${(600+Math.cos(a)*d*1.02).toFixed(0)} ${(365+Math.sin(a)*d*.56).toFixed(0)}h0` }
  const yarik='M58 612C170 520 214 560 318 470S470 470 566 384 716 356 790 268 960 262 1142 96C1010 246 930 262 838 322S716 400 628 440 500 500 394 520 214 566 58 612z'
  const galaksi=k=>`${zemin('#0c0808')}<g transform="translate(${-k} 0)"><ellipse cx="600" cy="365" rx="190" ry="96" fill="#c9a24d" opacity=".1"/><ellipse cx="600" cy="365" rx="90" ry="46" fill="#f1e7d6" opacity=".16"/>
<g fill="none" stroke-linecap="round"><path d="${boy[0]}" stroke="#a99b8a" stroke-width="2.200"/><path d="${boy[1]}" stroke="${F}" stroke-width="3.600"/><path d="${boy[2]}" stroke="${A}" stroke-width="5.500"/></g>
<path class="yarik" d="${yarik}" fill="${R}" stroke="#d2384a" stroke-width="3"/><g class="fener"><circle cx="330" cy="318" r="26" fill="${A}" opacity=".28"/><circle cx="330" cy="318" r="58" fill="none" stroke="${A}" stroke-width="1.500" opacity=".7"/><circle cx="330" cy="318" r="98" fill="none" stroke="${A}" stroke-width="1.500" opacity=".35"/></g><g transform="translate(308 296) scale(.44)" fill="${F}">${yildiz}</g>${y('Terra',330,270,30,F,orta)}</g>`
  const kadin=(ad,x,yy,w,h,ek='')=>`<image href="assets/kimlik/dior/kadin/${ad}.webp" x="${x}" y="${yy}" width="${w}" height="${h}" ${ek}/>`
  // gofre baskılı ürün, basınca ele gelir. Görseller araclar/magaza/kabart.py dior; genişlik değişirse yeniden üret.
  const gofre=(id,x,yy,w,d=0)=>{ const h=w/DIOR_URUNLER.find(u=>u.id===id).en, q=30; return `<g class="bak" data-u="${id}"><g transform="rotate(${d} ${x+w/2} ${yy+h/2})"><image href="assets/kimlik/dior/kabartma/${id}.webp" x="${x-q}" y="${yy-q}" width="${w+2*q}" height="${h+2*q}"/><rect class="yer" x="${x}" y="${yy}" width="${w}" height="${h}" fill="none" pointer-events="none"/></g></g>` }
  // ürün künyesi: adı, altında Dior'dan gelen × 40k'dan gelen
  const kunye=(id,dior,w40,x,yy,c,c2,p=34,ek='')=>`${y(DIOR_URUNLER.find(u=>u.id===id).ad,x,yy,p,c,ek)}${y(dior,x,yy+32,20,c,ek+' class="duz"')}${y('× '+w40,x,yy+60,20,c2,ek+' class="duz"')}`
  return {
    ad:'Dior kimlik kitapçığı',etiket:'Dergiyi aç',g:[43.900,31.200,12.200],d:[37.500,113.200,25],bekle:1,
    // kapak açılınca miğfer bir kez iner kalkar; yüze basınca değişir
    basla(k){ const c=k.l[0].querySelector('.kapakSvg'); clearTimeout(this.s); c.classList.remove('maskeli'); if(!sakin.matches) this.s=setTimeout(()=>{ c.classList.add('maskeli'); this.s=setTimeout(()=>c.classList.remove('maskeli'),2600) },1400) },
    is(e){ clearTimeout(this.s); e.closest('.kapakSvg').classList.toggle('maskeli') },
    sayfalar:()=>[
      `<defs><radialGradient id="dkap" cx=".5" cy=".34" r=".8"><stop offset="0" stop-color="#c22338"/><stop offset=".55" stop-color="${R}"/><stop offset="1" stop-color="#4d0a12"/></radialGradient><linearGradient id="dalt" x2="0" y2="1"><stop offset="0" stop-color="#12060a" stop-opacity="0"/><stop offset="1" stop-color="#12060a" stop-opacity=".92"/></linearGradient></defs><g class="kapakSvg">${zemin('url(#dkap)')}${en('DIOR',254,262,F,300,556)}
${kadin('kapak',-10,84,620,806)}${kadin('maske',-10,84,620,806,'class="maske"')}<rect y="520" width="600" height="280" fill="url(#dalt)"/><ellipse data-is="maske" aria-label="Miğferi indir ya da kaldır" cx="325" cy="232" rx="66" ry="84" fill="transparent"/></g>
${y('KIŞ 40.000',28,34,19,F)}${y('KONSEPT 2026',572,34,19,F,son)}${y('Karanlıkta sadece couture var',300,716,42,F,orta+' '+egik)}${y('Yüzüne bas, miğferi insin',300,760,20,F,orta+' class="duz"')}`,
      // iki tarih karşı karşıya
      `${zemin(F)}${en('1947',300,300,R)}${y('Paris, 30 Avenue Montaigne',36,386,33,K)}${par('12 Şubat günü Christian Dior ilk defilesini yapar. Omuz yumuşak, bel ince, etek çiçek gibi açık.',36,440,K)}${par('Harper’s Bazaar’dan Carmel Snow adını koyar: New Look. Savaş bitmiştir, kumaş geri döner.',36,592,K)}${no(1,K)}`,
      `${zemin(K)}${en('40.000',300,212,A)}${y('Terra, Altın Taht',36,386,33,F)}${par('İmparator on bin yıldır tahtında, ne ölü ne diri. Onu ayakta tutmak için her gün bin psişik can verir.',36,440,F)}${par('İnsanlık galaksiye yayılmıştır ve bütün cephelerde savaşır. Burada savaş hiç bitmez.',36,592,F)}${no(2,A)}`,
      // collab
      `${zemin(R)}${en('DIOR',236,250,F)}<path d="M36 300h204M360 300h204" stroke="${A}" stroke-width="3"/>${y('×',300,334,110,A,orta)}${en('WARHAMMER',442,100,F)}${en('40.000',600,170,A)}${par('Bir couture evi, sonu gelmeyen bir savaşa kıyafet dikerse ne olur? Sekiz parça ve bir kitap.',36,670,F)}${no(3,F)}`,
      `${zemin(F)}${y('Kim ne getirdi',36,96,68,K)}${y('Dior',36,166,33,R)}${y('Warhammer 40.000',564,166,33,K,son)}${[['Bel hattı','Seramit gövde'],['Kapitone','Zırh plakası'],['İnci','Perçin'],['Dantel','Savaş yarası'],['Kırmızı dudak','Kırmızı vizör'],['Atölye','Katedral']].map(([a,b],i)=>`<path d="M36 ${192+i*82}h528" stroke="${A}" stroke-width="2"/>${y(a,36,246+i*82,36,K)}${y('×',300,247+i*82,38,A,orta)}${y(b,564,246+i*82,36,K,son)}`).join('')}<path d="M36 684h528" stroke="${A}" stroke-width="2"/>${par('Her parça bir satır Dior, bir satır savaş.',36,732,K)}${no(4,K)}`,
      // ürünler 1
      `${zemin(R)}${gofre('migfer',90,56,420)}${kunye('migfer','1947 şapkası','savaş miğferi',300,574,F,'#f0c96a',54,orta)}${y('Kabartmaya bas, parça eline gelsin',300,740,20,F,orta+' class="duz"')}${no(5,F)}`,
      `${zemin(F)}${gofre('omuzluk',36,48,280,-3)}${kunye('omuzluk','dantel gül','güçlü zırh omuzluğu',564,250,K,R,35,son)}${gofre('topuklu',254,402,310,3)}${kunye('topuklu','kırmızı taban','kılıç topuk',36,600,K,R,40)}${no(6,K)}`,
      // galaksi haritası
      `${galaksi(0)}${y('Evren',36,96,74,F)}${y('Astronomican',36,650,33,A)}${par('Terra’da yanan ruhani fener. Gemiler Warp’ta yolunu onun ışığıyla bulur.',36,690,F,42,21)}`,
      `${galaksi(600)}${y('Büyük Yarık',564,650,33,'#e8566a',son)}${par('41. binyılın sonunda galaksi boydan boya yırtıldı. Öbür yakaya fenerin ışığı ulaşmıyor.',564,690,F,46,21,son)}`,
      // rahibeler
      `${zemin(T)}${y('Yasak',36,130,112,K)}${y('erkeklere',36,216,86,R,egik)}${par('Kilise bir kez ordu kurdu ve başındaki Goge Vandire zorbaya dönüştü. 36. binyılda karar çıktı: Kilise bir daha silahlı erkek besleyemez.',36,296,K)}${par('Kararname kadınlardan söz etmiyordu.',36,492,R)}${par('Adepta Sororitas, savaşan rahibeler, bu boşluktan doğdu. Güçlü zırh giyer, inançla dövüşürler. Kapaktaki kadın bizim çizimimiz, ama kapıyı ona onlar açtı.',36,560,K)}${no(9,K)}`,
      `${zemin(R)}${kadin('yuruyus',-112,18,800,800)}${no(10,F)}`,
      // ürünler 2
      `${zemin(T)}${gofre('canta',44,48,270,-2)}${kunye('canta','kapitone çanta','zırh plakası',44,446,K,R)}${gofre('parfum',384,50,155,3)}${kunye('parfum','parfüm şişesi','cam şapel',564,446,K,R,34,son)}${gofre('testere',50,556,500,-2)}${y('PEARL REQUIEM',36,768,30,K)}${y('inci × zincirli kılıç',318,767,20,R,'class="duz"')}${no(11,K)}`,
      `${zemin(R)}${gofre('eldiven',56,60,195,-3)}${gofre('ruj',400,92,130,5)}${kunye('eldiven','manikür','zırh eldiven',36,660,F,'#f0c96a',32)}${kunye('ruj','dudak boyası','mermi kovanı',564,660,F,'#f0c96a',32,son)}${no(12,F)}`,
      // zırh
      `${zemin(K)}${y('Zırh',36,96,74,F)}${[['19','organ','Bir Space Marine’e nakledilir. Yeni nesil Primaris’te sayı 22.'],['1.000','savaşçı','Bir Chapter’ın tamamı. Kitap böyle emreder: Codex Astartes.'],['1','ikinci deri','Black Carapace. Sinirleri zırha bağlar, seramit gövde beden gibi oynar.']].map(([a,b,c],i)=>`<path d="M36 ${138+i*212}h528" stroke="${A}" stroke-width="2"/>${y(`${a}<tspan font-size="36" dx="14" fill="${F}">${b}</tspan>`,36,232+i*212,106,A)}${par(c,36,276+i*212,F)}`).join('')}${no(13,A)}`,
      // kaos
      `${zemin(R)}${y('Dört tanrı',36,96,74,F)}${[['Khorne','savaş ve kan'],['Tzeentch','değişim ve büyü'],['Nurgle','hastalık ve çürüme'],['Slaanesh','haz ve aşırılık']].map(([a,b],i)=>`<path d="M36 ${138+i*122}h528" stroke="${F}" stroke-width="1.500" opacity=".5"/>${y(a,36,220+i*122,70,F)}${y(b,564,216+i*122,22,F,son+' class="duz"')}`).join('')}<path d="M36 626h528" stroke="${F}" stroke-width="1.500" opacity=".5"/>${par('Kaos Warp’ta yaşar. Kapıda ayrıca Orklar, Tyranidler, Necronlar, Aeldari ve T’au bekler.',36,672,F)}${no(14,F)}`,
      // kimlik
      `${zemin(F)}${y('Logo',36,96,74,K)}<path d="M36 206h528M36 372h528M72 176v226M528 176v226" stroke="${A}" stroke-width="2" stroke-dasharray="7 7"/>${en('DIOR',372,232,K,300,456)}${par('Çevresinde bir D genişliği boşluk kalır. İnce çizgiler inceltilmez, harfe gölge girmez.',36,454,K)}
<rect x="36" y="560" width="252" height="160" fill="${K}"/><rect x="312" y="560" width="252" height="160" fill="${R}"/><g transform="translate(112 590)" fill="${A}">${yildiz}</g>${y('DIOR',438,642,62,F,orta+' letter-spacing="5"')}${y('× 40.000',438,684,28,F,orta+' letter-spacing="3"')}${no(15,K)}`,
      `${[['Lake','#17120f',F,300,'%50'],['Altın',A,K,140,'%20'],['Vitray',R,F,130,'%15'],['Dantel','#fbf5ea',K,120,'%10'],['Taş',T,K,110,'%5']].reduce(([h,Y],[a,c,m,b,o])=>[h+`<rect y="${Y}" width="600" height="${b+1}" fill="${c}"/>${y(a,36,Y+b-34,50,m)}${y(o,564,Y+b-34,50,m,son)}${y(c,300,Y+b-38,20,m,orta+' class="duz"')}`,Y+b],['',0])[0]}${y('Renk',36,96,74,F)}`,
      `${zemin(T)}${y('Yazı',36,96,74,K)}${y('Aa',300,430,390,R,orta)}${y('Didot',36,546,74,K)}${par('Kalın gövde zırh, ince çizgi iplik. Başlıkta küçük harf, logoda büyük.',36,594,K)}${y('Helvetica Neue',36,694,33,K,'class="duz"')}${par('Uzun metin ve teknik bilgi.',36,732,K,44,21)}${no(17,K)}`,
      // ortak imza
      `${zemin(K)}${y('Ortak imza',36,96,74,F)}${[[210,R,F,A],[390,F,K,R]].map(([Y,z,c,c2])=>`<rect x="36" y="${Y-60}" width="528" height="150" fill="${z}"/>${y('DIOR',66,Y+38,66,c,'textLength="176" lengthAdjust="spacingAndGlyphs"')}${y('×',300,Y+34,54,c2,orta)}${y('40.000',534,Y+38,66,c,son+' textLength="176" lengthAdjust="spacingAndGlyphs"')}`).join('')}${par('İki isim aynı genişlikte durur, biri öbürünü ezmez. Aradaki çarpı tek vurgudur.',36,556,F)}${par('Ürün adı büyük harf Didot. Altına önce Dior’dan geleni, sonra savaştan geleni yaz.',36,672,F)}${no(18,A)}`,
      `${zemin(R)}<g transform="translate(222 230) scale(1.56)" fill="${A}">${yildiz}</g>${y('DIOR',300,510,96,F,orta+' letter-spacing="10"')}${y('× 40.000',300,556,32,F,orta+' letter-spacing="5"')}${y('Umut Seçkin',300,716,32,F,orta+' '+egik)}${y('KONSEPT 2026',300,754,19,F,orta)}`,
    ],
  }
})()
DIOR.kitap=DIOR_KITAP
