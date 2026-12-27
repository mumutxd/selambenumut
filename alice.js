// Fritz Hansen x Alice Harikalar Diyarında: tek kural ölçü. Aynı mobilya bir yerde dev, bir yerde minik. Karakter çizimi yok, sadece eşyalar.
const ALICE_URUNLER=[
  {id:'yumurta',ad:'HUMPTY',yazi:'Yumurta koltuk bu sefer gerçekten yumurta, altında da düşeceği duvar. Çatlakları altınla onardık, bir daha düşerse değeri artar.',en:808/1245},
  {id:'uzun',ad:'DRINK ME',yazi:'Şişeden bir yudum al, küçülürsün. Sandalye aynı sandalye ama artık merdivenle çıkılıyor.',en:431/1240},
  {id:'pasta',ad:'EAT ME',yazi:'Bir lokma al, büyürsün. Koca koltuk altında pasta kadar kalır. Kreması kadife, kuş üzümleri düğme.',en:1150/674},
  {id:'masa',ad:"SIX O'CLOCK",yazi:'Bu masada saat hep altı, yani hep çay vakti. Bulaşık yıkanmaz, bir yana kayılır. Saat tereyağının içinde.',en:1534/720},
  {id:'lamba',ad:'THE GRIN',yazi:'Kedi gitti, sırıtışı kaldı. Işığı açınca odada biri var gibi olur, kapatınca da emin olamazsın.',en:720/1243},
  {id:'dolap',ad:'KEYHOLE',yazi:'Kapının içinde kapı, onun içinde kapı. Beş kapı, tek anahtar. En küçüğünü açmak için önce küçülmen gerek.',en:792/1237},
  {id:'mantar',ad:'ONE SIDE',yazi:'Üç boy sehpa tek kökten çıkar. Bir yanından ısıran uzar, öbür yanından ısıran kısalır. Biri denemiş.',en:1140/1241},
  {id:'taht',ad:'OFF WITH IT',yazi:'Kraliçe kelle istedi, koltuk da verdi. Başlığı kesik ama yaylı, yaslanınca geri gelir.',en:733/1248},
]
const AL={pembe:'#ff6fae',sari:'#ffd24a',yesil:'#1f9d5b',kirmizi:'#e8283c',krem:'#fff4dc',murekkep:'#2a1038'}
const AL_YAZI="font-family:Georgia,'Times New Roman',serif;font-weight:700"
// harfler p0'dan p1'e büyür (ya da küçülür): markanın imzası
const buyuyen=(t,x,y,p0,p1,c,ek='')=>`<text x="${x}" y="${y}" fill="${c}" style="${AL_YAZI}" ${ek}>${[...t].map((h,i)=>`<tspan font-size="${(p0+(p1-p0)*i/(t.length-1)).toFixed(1)}">${h}</tspan>`).join('')}</text>`
const dama=(x,y,k,n,m,c1,c2)=>`<rect x="${x}" y="${y}" width="${k*n}" height="${k*m}" fill="${c1}"/><path fill="${c2}" d="${[...Array(n*m)].map((_,i)=>(i%n+(i/n|0))%2?`M${x+i%n*k} ${y+(i/n|0)*k}h${k}v${k}h${-k}z`:'').join('')}"/>`
// 100x100 kutuda kabuk sandalye; ayak: ayak boyu (100 = normal)
const sandalye=(x,y,o,c,m,ayak=46,k=3)=>`<g transform="translate(${x} ${y}) scale(${o})" stroke="${AL.murekkep}" stroke-width="${k}" stroke-linejoin="round" stroke-linecap="round"><path d="M30 52 20 ${52+ayak}M44 56 41 ${56+ayak}M66 56 69 ${56+ayak}M80 52 90 ${52+ayak}" stroke-width="${k*2.6}"/><path d="M30 52 20 ${52+ayak}M44 56 41 ${56+ayak}M66 56 69 ${56+ayak}M80 52 90 ${52+ayak}" stroke="${c}" stroke-width="${k*1.1}"/><path d="M12 4C14-4 30-4 38 4 52 18 58 28 76 26 96 22 100 26 98 38 94 56 78 62 56 62 30 62 18 52 14 34z" fill="${c}"/><path d="M30 38C44 30 78 32 88 36 84 48 72 50 56 50 40 50 32 46 30 38z" fill="${m}"/></g>`
const fincan=(x,y,o,d,c,c2)=>`<g transform="translate(${x} ${y}) rotate(${d}) scale(${o})" stroke="${AL.murekkep}" stroke-width="3" stroke-linejoin="round"><path d="M56 12c22-6 24 24-4 22" fill="none" stroke-width="8"/><path d="M56 12c22-6 24 24-4 22" fill="none" stroke="${c2}" stroke-width="3.5"/><path d="M0 4h60c0 28-12 40-22 42H22C12 44 0 32 0 4z" fill="${c}"/><ellipse cx="30" cy="4" rx="30" ry="7" fill="${c2}"/><path d="M9 20q21 9 42 0" fill="none" stroke="${c2}" stroke-width="5"/></g>`
const demlik=(x,y,o,d,c,c2)=>`<g transform="translate(${x} ${y}) rotate(${d}) scale(${o})" stroke="${AL.murekkep}" stroke-width="3" stroke-linejoin="round"><path d="M104 32c34-10 34 40-4 36" fill="none" stroke-width="13"/><path d="M104 32c34-10 34 40-4 36" fill="none" stroke="${c2}" stroke-width="7"/><path d="M26 44C8 42 8 20-8 12l-6 8C-2 34 0 62 30 70z" fill="${c}"/><path d="M20 52C20 26 40 16 64 16s44 10 44 36S88 92 64 92 20 78 20 52z" fill="${c}"/><path d="M40 20c4-12 44-12 48 0-8 6-40 6-48 0z" fill="${c2}"/><circle cx="64" cy="5" r="7" fill="${c2}"/><path d="M24 58q40 18 80 0" fill="none" stroke="${c2}" stroke-width="7"/></g>`
const saatAlti=(cx,cy,r)=>`<g stroke="${AL.murekkep}" stroke-width="${r*.1}" stroke-linecap="round"><circle cx="${cx}" cy="${cy}" r="${r}" fill="${AL.krem}"/><path d="M${cx} ${cy-r*.7}V${cy+r*.55}"/>${[...Array(12)].map((_,i)=>`<path d="M${cx} ${cy-r*.86}v${r*.04}" transform="rotate(${i*30} ${cx} ${cy})"/>`).join('')}</g><circle cx="${cx}" cy="${cy}" r="${r*.11}" fill="${AL.kirmizi}"/>`
// iç içe kapılar: sol alt köşe x,y ve en büyük kapının genişliği
const kapilar=(x,y,w,k,renk)=>renk.map((c,i)=>{ const g=w*Math.pow(.68,i), h=g*1.75, a=x+w*.07*i; return `<path d="M${a} ${y}v${-h+g*.3}q0 ${-g*.3} ${g/2} ${-g*.3}t${g/2} ${g*.3}V${y}z" fill="${c}" stroke="${AL.murekkep}" stroke-width="${k}" stroke-linejoin="round"/><circle cx="${a+g*.86}" cy="${y-h*.42}" r="${g*.045}" fill="${AL.krem}" stroke="${AL.murekkep}" stroke-width="${k*.6}"/>` }).join('')
const ALICE={
  ad:'Fritz Hansen x Alice',r:AL.kirmizi,k:AL.murekkep,a:AL.krem,zemin:AL.pembe,renk:[AL.pembe,AL.sari,AL.yesil,AL.kirmizi,AL.krem],
  sekil:'<path d="M50 92C10 62 2 44 2 28 2 10 16 4 27 4c11 0 19 7 23 15C54 11 62 4 73 4c11 0 25 6 25 24 0 16-8 34-48 64z"/>',
  klasor:'assets/kimlik/alice',urunler:ALICE_URUNLER,tema:'alice',baslik:u=>u.ad,
  gorsel:{w:972,h:1366,boy:650,kapi:[368,958,608,1273],tepe:[488,26]},
  cephe(b){
    const yay=(id,y)=>`<path id="${id}" d="M218 ${y+42}Q488 ${y-42} 758 ${y+42}" fill="none"/>`
    // harfler büyüyerek gider, tabelanın kavisine oturur
    const yaz=(id,t,p0,p1)=>`<text fill="${AL.murekkep}" text-anchor="middle" style="${AL_YAZI}"><textPath href="#${id}" startOffset="50%">${[...t].map((h,i)=>`<tspan font-size="${(p0+(p1-p0)*i/(t.length-1)).toFixed(1)}">${h}</tspan>`).join('')}</textPath></text>`
    return cepheGorsel(b,`${yay('fh1',236)}${yay('fh2',322)}${yaz('fh1','FRITZ',44,64)}${yaz('fh2','HANSEN',74,112)}
<text x="488" y="822" font-size="66" fill="${AL.krem}" text-anchor="middle" style="${AL_YAZI};font-style:italic">× Alice</text>
<g transform="rotate(-6 690 1160)"><rect x="634" y="1130" width="112" height="56" rx="9" fill="${AL.krem}" stroke="${M}" stroke-width="8"/><text x="690" y="1169" font-size="34" text-anchor="middle" fill="${M}" style="${AL_YAZI}">Açık</text></g>`)
  },
  dekor(b,dikey){
    // harfler duvardaki fincanlar gibi havada, soldan sağa büyür: [harf,x,y,boy,açı]
    const l=(dikey?[[30.5,20,9],[36,17,10.5],[43,19,12],[47,15,13.5],[55.500,17,15],[30.5,34,8],[36,32,8.600],[42,34,9.200],[48,32,9.800],[53,34.500,10.400],[58,31.5,11]]
      :[[31,6,4.400],[34.600,4.600,5.200],[39.200,5.800,6],[41.800,4.200,6.800],[47.200,5,8],[30.200,24.500,4],[33.200,23,4.500],[36.700,25,5],[58.300,27,5.400],[61.300,25.600,5.900],[64.300,28.500,6.500]])
      .map((p,i)=>['FRITZHANSEN'[i],...p,[-14,8,-6,10,-9,9,-8,6,-10,7,-6][i]])
    return `${mekanFoto(b)}<h2 class="al-ad" aria-label="Fritz Hansen">${l.map(([h,x,y,s,a],i)=>`<i aria-hidden="true" style="--x:${x};--y:${y};--s:${s};--a:${a}deg;--i:${i}">${h}</i>`).join('')}</h2><b class="al-kapi">× Alice</b>`
  },
}
