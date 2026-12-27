// Fritz Hansen x Alice kitapçığı: harfler, sayfa numaraları ve koltuklar büyüyüp küçülür. Tarihler kaynaktan doğrulandı (DEVIR.md).
const ALICE_KITAP=(()=>{
  const {pembe:P,sari:S,yesil:Y,kirmizi:K,krem:C,murekkep:M}=AL, son='text-anchor="end"', orta='text-anchor="middle"', egik='font-style="italic"'
  const y=(t,x,yy,p,c,ek='')=>`<text x="${x}" y="${yy}" font-size="${p}" fill="${c}" ${ek}>${t}</text>`
  const en=(t,yy,p,c,x=300,w=528)=>y(t,x,yy,p,c,`${orta} textLength="${w}" lengthAdjust="spacingAndGlyphs"`)
  const par=(t,x,yy,c,n=46,b=23,ek='')=>t.split(' ').reduce((l,s)=>{ const a=l[l.length-1]; a&&(a+' '+s).length<=n?l[l.length-1]=a+' '+s:l.push(s); return l },[]).map((s,i)=>y(s,x,yy+i*b*1.42,b,c,'class="duz" '+ek)).join('')
  const zemin=c=>`<rect width="600" height="800" fill="${c}"/>`
  const no=(n,c)=>y(n,568,772,16+n*2.4,c,son) // sayfa ilerledikçe numara büyür
  const buy=(t,yy,p0,p1,c,w=528,x=300)=>buyuyen(t,x,yy,p0,p1,c,`${orta} textLength="${w}" lengthAdjust="spacingAndGlyphs"`)
  // gofre baskılı ürün. Görseller araclar/magaza/kabart.py alice; genişlik değişirse yeniden üret.
  const gofre=(id,x,yy,w,d=0)=>{ const h=w/ALICE_URUNLER.find(u=>u.id===id).en, q=30; return `<g class="bak" data-u="${id}"><g transform="rotate(${d} ${x+w/2} ${yy+h/2})"><image href="assets/kimlik/alice/kabartma/${id}.webp" x="${x-q}" y="${yy-q}" width="${w+2*q}" height="${h+2*q}"/><rect class="yer" x="${x}" y="${yy}" width="${w}" height="${h}" fill="none" pointer-events="none"/></g></g>` }
  const kunye=(id,fh,al,x,yy,c,c2,p=50,ek='')=>`${y(ALICE_URUNLER.find(u=>u.id===id).ad,x,yy,p,c,ek)}${y(fh,x,yy+36,21,c,ek+' class="duz"')}${y('× '+al,x,yy+65,21,c2,ek+' class="duz"')}`
  const kalp=(x,yy,o,c)=>`<path transform="translate(${x} ${yy}) scale(${o})" fill="${c}" d="M50 92C10 62 2 44 2 28 2 10 16 4 27 4c11 0 19 7 23 15C54 11 62 4 73 4c11 0 25 6 25 24 0 16-8 34-48 64z"/>`
  const resim=(id,x,yy,w)=>`<image href="assets/kimlik/alice/urun/${id}.webp" x="${x}" y="${yy}" width="${w}" height="${w/ALICE_URUNLER.find(u=>u.id===id).en}"/>`
  const BOY=[.22,.5,1,1.700,2.700], SOZ=['Tavana değiyorsun','Büyüdün','Kendi boyundasın','Küçüldün','Fare kadarsın']
  // farenin kuyruğu gibi kıvrılıp küçülen yazı
  const kuyruk=['Fare derdini','anlatırken Alice','kuyruğuna bakar.','Kitapta yazı da','kuyruk gibi','kıvrılır,','her satırda','biraz daha','küçülür,','sonunda','okunmaz','olur.']
  return {
    ad:'Fritz Hansen kimlik kitapçığı',etiket:'Kitabı aç',g:[42,46.300,15],d:[34.500,123.500,31],bekle:1,
    basla(k){ this.boy=2; this.koy(k.cilt.querySelector('.oda')) },
    koy(o){ o.querySelector('.boy').style.transform=`scale(${BOY[this.boy]})`; o.querySelector('.soz').textContent=SOZ[this.boy] },
    is(e){ this.boy=Math.max(0,Math.min(4,(this.boy??2)+(e.dataset.is==='ic'?1:-1))); this.koy(e.closest('.oda')) },
    sayfalar:()=>[
      // kapak
      `${zemin(P)}${dama(0,680,60,10,2,C,M)}${buy('FRITZ',138,56,160,C,540)}${buy('HANSEN',262,160,56,C,540)}${resim('uzun',356,284,160)}${resim('pasta',44,664,128)}${y('× Alice',44,392,62,M,egik)}${y('Harikalar',44,452,46,M,egik)}${y('Diyarında',44,498,38,M,egik)}${y('KONSEPT 2026',44,560,19,M,'class="duz"')}`,
      // aynı yıl, biri aynada
      `${zemin(Y)}${en('1872',300,262,C)}${y('Kopenhag',36,386,44,S)}${par('Genç bir marangoz ruhsatını alır ve kendi işine başlar. Adı Fritz Hansen.',36,440,C)}${par('Seksen altı yıl sonra atölyesinden çıkan bir koltuğa bütün dünya “yumurta” diyecek.',36,540,C)}${sandalye(60,624,1.05,S,K,40,3.500)}${sandalye(196,684,.45,C,K,40,7)}${no(1,C)}`,
      `${zemin(S)}<g transform="translate(600 0) scale(-1 1)">${en('1872',300,262,K)}</g>${y('Londra',36,386,44,K)}${par('Alice’in ikinci kitabının başlık sayfasında bu yıl yazar: Aynanın İçinden.',36,440,M)}${par('Alice bu kez tavşan deliğine düşmez, salondaki aynadan geçer. Öbür tarafta her şey terstir. Bir yumurta da orada, duvarın üstünde oturur.',36,540,M)}<g transform="translate(600 0) scale(-1 1)">${sandalye(60,662,.85,Y,K,40,3.500)}${sandalye(196,704,.3,C,K,40,7)}</g>${no(2,M)}`,
      // collab
      `${zemin(K)}${buy('FRITZ',150,60,170,C)}${buy('HANSEN',278,170,60,C)}${y('×',300,366,120,S,orta)}${buy('ALICE',512,170,60,S,520,304)}${en('HARİKALAR DİYARINDA',574,46,S)}${par('Dünyanın en sakin mobilyacısı, dünyanın en delişmen evine eşya yaparsa ne olur? Sekiz parça ve bir kitap.',36,660,C)}${no(3,C)}`,
      `${zemin(C)}${y('Kim ne getirdi',36,104,64,M)}${y('Fritz Hansen',36,166,30,K)}${y('Alice',564,166,30,Y,son)}${[['Koltuk','Yumurta'],['İnce ayak','Beni iç şişesi'],['Kadife döşeme','Pasta kreması'],['Yemek masası','Çay saati'],['Lake dolap','Küçük kapı'],['Sakinlik','Delilik']].map(([a,b],i)=>`<path d="M36 ${192+i*82}h528" stroke="${M}" stroke-width="3"/>${y(a,36,245+i*82,30,M)}${y('×',300,247+i*82,36,K,orta)}${y(b,564,245+i*82,30,M,son)}`).join('')}<path d="M36 684h528" stroke="${M}" stroke-width="3"/>${par('Biçim Kopenhag’dan, ölçü Harikalar Diyarı’ndan.',36,732,M)}${no(4,M)}`,
      // ürünler
      `${zemin(Y)}${gofre('yumurta',125,44,350)}${kunye('yumurta','yumurta koltuk, 1958','duvardaki yumurta, 1872',36,660,C,S,56)}${no(5,C)}`,
      `${zemin(M)}<defs><radialGradient id="alis"><stop offset="0" stop-color="#ffd98a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs><circle cx="300" cy="150" r="290" fill="url(#alis)" class="isil"/>${gofre('lamba',150,60,300)}${kunye('lamba','ayaklı lamba','kediden kalan sırıtış',36,660,S,P,56)}${no(6,C)}`,
      `${zemin(P)}${y('Beni',36,150,120,C)}${y('iç',36,270,140,C)}${gofre('uzun',350,60,196)}${par('Alice şişedekini içince küçülür. Sandalye yerinde durur ama artık kule gibidir.',36,360,M,24)}${kunye('uzun','kabuk sandalye','küçülten şişe',36,690,M,'#9c0f45',44)}${no(7,M)}`,
      `${zemin(S)}${y('Beni',36,150,120,K)}${y('ye',36,262,140,K)}${par('Pastayı yiyince uzar, boynu dürbün gibi açılır. Aynı koltuk ayağının altında kalır.',340,96,M,20)}${gofre('pasta',80,330,440,-2)}${kunye('pasta','alçak koltuk','büyüten pasta',36,690,M,K,44)}${no(8,M)}`,
      // çay saati
      `${zemin(K)}${y('Saat',36,110,84,C)}${y('altı',36,198,100,S,egik)}<g>${saatAlti(446,152,104)}</g>${par('Şapkacı Zaman’la mart ayında kavga etti. O günden beri saati altıda durur, yani hep çay vaktidir.',36,330,C)}${par('Fincan yıkamaya vakit kalmaz. Herkes bir yandaki sandalyeye kayar, temiz fincanı yalnız en baştaki görür.',36,480,C)}${par('Bu yüzden masa uzun, sandalye çok. Alice’e yine de “yer yok” derler.',36,630,S)}${no(9,C)}`,
      `${zemin(C)}${dama(0,0,50,12,2,C,M)}${gofre('masa',36,220,528)}${kunye('masa','oval masa, ince ayak','bitmeyen çay partisi',36,610,M,K,64)}${no(10,M)}`,
      // oyun: iç ya da ye
      `<g class="oda">${zemin(Y)}${y('Kendin dene',36,92,62,C)}<clipPath id="aloda"><rect x="36" y="128" width="528" height="400"/></clipPath><g clip-path="url(#aloda)"><rect x="36" y="128" width="528" height="400" fill="${P}"/><path d="M80 128v320M168 128v320M256 128v320M344 128v320M432 128v320M520 128v320" stroke="#ff8cc0" stroke-width="44"/>${dama(36,440,44,12,2,C,M)}${kapilar(468,440,62,4,[Y,S])}${saatAlti(108,200,34)}<g class="boy">${resim('pasta',180,370,240)}</g></g><rect x="36" y="128" width="528" height="400" fill="none" stroke="${M}" stroke-width="6"/>${y(SOZ[2],300,574,34,S,orta+' class="soz"')}
<g data-is="ic" aria-label="Şişeden iç, koltuk büyür"><rect x="36" y="600" width="252" height="124" rx="20" fill="${C}" stroke="${M}" stroke-width="5"/><g stroke="${M}" stroke-width="4" stroke-linejoin="round"><path d="M84 626h20v18c22 8 26 24 26 34 0 18-14 28-36 28s-36-10-36-28c0-10 4-26 26-34z" fill="#ffd9e8"/><path d="M60 672h68c4 24-12 34-34 34s-38-10-34-34z" fill="${K}"/><path d="M82 612h24v18H82z" fill="${S}"/></g>${y('Beni iç',150,660,31,M)}${y('koltuk büyür',150,692,19,M,'class="duz"')}</g>
<g data-is="ye" aria-label="Pastadan ye, koltuk küçülür"><rect x="312" y="600" width="252" height="124" rx="20" fill="${C}" stroke="${M}" stroke-width="5"/><g stroke="${M}" stroke-width="4" stroke-linejoin="round"><path d="M332 658h80v42h-80z" fill="${S}"/><path d="M332 658c0-34 80-34 80 0 0 16-14 16-16 4-4 14-18 14-22 0-4 16-20 14-22 0-4 12-20 10-20-4z" fill="${P}"/><circle cx="372" cy="626" r="9" fill="${K}"/></g>${y('Beni ye',428,660,31,M)}${y('koltuk küçülür',428,692,19,M,'class="duz"')}</g></g>${no(11,C)}`,
      // iki yumurta
      `${zemin(C)}${y('İki yumurta',36,104,72,M)}${[[1872,'Duvardaki',K,'Humpty Dumpty kendine “yumurta” denmesinden nefret eder. Alice ona “yumurtaya benziyorsunuz” demekle yetinir.'],[1958,'Lobideki',Y,'Arne Jacobsen Kopenhag’daki SAS Royal Hotel için oteli de koltuğu da çizer. Yüksek sırtı, kalabalık lobide sana küçük bir oda açar.']].map(([a,b,c,d],i)=>`<path d="M36 ${146+i*288}h528" stroke="${M}" stroke-width="3"/>${y(a,36,250+i*288,106,c)}${y(b,564,248+i*288,36,c,son+' '+egik)}${par(d,36,300+i*288,M)}`).join('')}${y('Bizimki ikisi birden.',36,750,28,K,egik)}${no(12,M)}`,
      `${zemin(S)}${gofre('dolap',135,44,330)}${kunye('dolap','lake dolap, ceviz ayak','kırk santimlik kapı',36,650,M,K,56)}${no(13,M)}`,
      `${zemin(P)}${gofre('mantar',90,56,420)}${kunye('mantar','sehpa üçlüsü','tırtılın mantarı',36,630,C,M,56)}${no(14,M)}`,
      `${zemin(Y)}${gofre('taht',135,48,330)}${kunye('taht','berjer koltuk','Kupa Kraliçesi’nin emri',36,680,C,S,52)}${no(15,C)}`,
      // kimlik
      `${zemin(C)}${y('Logo',36,104,72,M)}${buy('FRITZ HANSEN',300,36,108,M)}<path d="M36 262 564 206M36 314h528" stroke="${K}" stroke-width="2.500" stroke-dasharray="8 8" fill="none"/>${par('Alt çizgi hiç kıpırdamaz, harfler yürür. İlk harf son harfin üçte birinden küçük olmaz.',36,372,M)}<rect x="36" y="478" width="528" height="112" fill="${K}"/>${buyuyen('FRITZ HANSEN',60,556,22,54,C,'textLength="288" lengthAdjust="spacingAndGlyphs"')}${y('×',384,554,40,S,orta)}${buyuyen('ALICE',540,556,54,22,S,son+' textLength="120" lengthAdjust="spacingAndGlyphs"')}<rect x="36" y="590" width="528" height="112" fill="${P}"/>${buyuyen('ALICE',60,668,22,54,M,'textLength="120" lengthAdjust="spacingAndGlyphs"')}${y('×',216,666,40,C,orta)}${buyuyen('FRITZ HANSEN',540,668,54,22,M,son+' textLength="288" lengthAdjust="spacingAndGlyphs"')}${y('Biri büyürken öbürü küçülür.',36,748,24,M,egik)}${no(16,M)}`,
      `${[['Kadife',P,M,270,'%35'],['Çay',S,M,180,'%20'],['Çimen',Y,C,140,'%20'],['Kupa',K,C,115,'%15'],['Porselen',C,M,95,'%10']].reduce(([h,t],[a,c,m,b,o],i)=>[h+`<rect y="${t}" width="600" height="${b+1}" fill="${c}"/>${y(a,36,t+b-26,62-i*7,m)}${y(o,i>3?470:564,t+b-26,62-i*7,m,son)}${y(c,300,t+b-30,20,m,orta+' class="duz"')}`,t+b],['',0])[0]}${y('Renk',36,104,72,C)}${no(17,M)}`,
      `${zemin(P)}${y('Yazı',36,104,72,C)}${kuyruk.map((t,i)=>y(t,[196,150,120,130,180,262,322,350,346,318,296,300][i],[186,240,290,336,378,416,450,481,509,534,555,573][i],54-i*3.600,M)).join('')}${y('Georgia Kalın',36,640,34,C)}${par('Başlık ve isim. Büyür, küçülür.',36,672,M,44,21)}${y('Helvetica Neue',36,722,27,C,'class="duz"')}${par('Künye. Kıpırdamaz, biri sakin kalmalı.',36,754,M,44,21)}${no(18,M)}`,
      // arka kapak
      `${zemin(K)}${dama(0,680,60,10,2,C,M)}${kalp(180,150,2.400,C)}${buyuyen('FRITZ HANSEN',300,462,20,62,C,`${orta} textLength="360" lengthAdjust="spacingAndGlyphs"`)}${y('× Alice',300,512,36,S,orta+' '+egik)}${y('Umut Seçkin',300,602,34,C,orta+' '+egik)}${y('KONSEPT 2026',300,640,19,C,orta+' class="duz"')}`,
    ],
  }
})()
ALICE.kitap=ALICE_KITAP
