// Dior x 40.000: karanlıkta sadece couture var. Katedral kılığında butik; zırhlar kendi tasarımımız, oyunun karakter ve sembolleri yok.
const DIOR_URUNLER=[
  {id:'migfer',ad:'THE WIDOW',yazi:'1947 şapkası, altında savaş miğferi. Tülün arkasından kırmızı bakıyor. Cenazeye de olur, kuşatmaya da.',en:1168/1169,g:[40.5,29.6,19],d:[3,127,39]},
  {id:'canta',ad:'LADY ARMOUR',yazi:'Kapitone desen bu sefer zırh plakasından, her kesişimde altın perçin. İçine ruj sığar, dışına top mermisi işlemez.',en:916/1137,g:[3.5,25,12.6],d:[3,81,33]},
  {id:'parfum',ad:'MISS WAR',yazi:'Cam bir şapel. Üst notalar gül, orta notalar barut, dipte yanmış mum. Mühür kırılmadan açılmaz.',en:540/1149,g:[18.5,25,7.4],d:[41,81,18]},
  {id:'eldiven',ad:'RED MANICURE',kisa:'MANICURE',yazi:'Eklemli zırh eldiven, tırnaklar kırmızı lake. Üç sıra inci, bir sıra dantel. El öptürmek için, el sıkışmak için değil.',en:445/1162,g:[74.5,25,6.2],d:[66,81,15]},
  {id:'ruj',ad:'ROUGE 40K',kisa:'ROUGE',yazi:'Mermi kovanından ruj. Tek rengi var. Biraz sürülmüş, demek ki savaş başlamış.',en:328/1154,g:[88,25,4.4],d:[86,81,11]},
  {id:'omuzluk',ad:'NEW LOOK',yazi:'Omuzda dantel gül, altında inci apolet. Beli ince gösterir, omzu gemi gibi.',en:1062/1167,g:[8.5,44.4,14],d:[2,182.4,33]},
  {id:'topuklu',ad:"J'ATTAQUE",yazi:'Burnu şövalye çizmesi, topuğu kılıç. Kırmızı taban iz bırakır.',en:1140/1093,g:[75,44.4,15.500],d:[55,127,41]},
  {id:'testere',ad:'PEARL REQUIEM',yazi:'Testerenin zincirini söküp yerine inci dizdik. Kesmiyor, büyülüyor.',en:1260/407,g:[31.5,44,37],d:[38,182.4,59],calis:1},
]
const diorHarf=(t,x,y,p,c,ek='')=>`<text x="${x}" y="${y}" font-size="${p}" fill="${c}" text-anchor="middle" style="font-family:Didot,'Bodoni 72','Playfair Display','Times New Roman',serif" ${ek}>${t}</text>`
// sivri kemer yolu: sol x, tepe y, genişlik, alt y
const kemer=(x,y,w,alt)=>`M${x} ${alt}V${y+w*.8}Q${x} ${y+w*.28} ${x+w/2} ${y}Q${x+w} ${y+w*.28} ${x+w} ${y+w*.8}V${alt}z`
const gulPencere=(cx,cy,r,k,a,g)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${k}" stroke="${g}" stroke-width="${r*.1}"/>${[...Array(8)].map((_,i)=>`<ellipse cx="${cx}" cy="${cy-r*.6}" rx="${r*.19}" ry="${r*.27}" fill="${i%2?a:'#e0a63c'}" stroke="${g}" stroke-width="${r*.045}" transform="rotate(${i*45} ${cx} ${cy})"/>`).join('')}<circle cx="${cx}" cy="${cy}" r="${r*.24}" fill="${a}" stroke="${g}" stroke-width="${r*.06}"/>`
const DIOR={
  ad:'Dior x 40.000',r:'#8f1420',k:'#17120f',a:'#f1e7d6',zemin:'#cfc3b6',renk:['#17120f','#c9a24d','#8f1420','#f1e7d6','#cfc3b6'],
  sekil:'<path d="M50 0 62 38 100 50 62 62 50 100 38 62 0 50 38 38z"/>',
  klasor:'assets/kimlik/dior',urunler:DIOR_URUNLER,tema:'dior',baslik:u=>u.ad,
  gorsel:{w:1008,h:1444,boy:720,kapi:[375,848,635,1328],tepe:[504,82]},
  cephe(b){
    const g='#e8b04e'
    return cepheGorsel(b,`<path id="dr1" d="M214 790Q504 696 794 790" fill="none"/><text fill="${g}" text-anchor="middle" style="font-family:Didot,'Bodoni 72','Playfair Display','Times New Roman',serif"><textPath href="#dr1" startOffset="50%"><tspan font-size="96" letter-spacing="10">DIOR</tspan><tspan font-size="44" letter-spacing="4" dx="6" fill="${b.a}">× 40.000</tspan></textPath></text>`)
  },
  dekor(b,dikey){
    // alev yerleri: [x,y,boy]
    const alev=dikey?[[4,88,20],[13,98,16],[20,103,14],[79,108,16],[96,86,20],[3,128,20]]:[[3,16.500,16],[7,17.500,14],[21,29,13],[27,25,10],[3,35.500,15],[80,28,14],[95,19,17],[98.500,37,15],[70,37,9]]
    return `${mekanFoto(b)}<h2 class="dior-ad">DIOR</h2><span class="dior-kirk">40.000</span>
${alev.map(([x,y,w],i)=>`<i class="alev" aria-hidden="true" style="--x:${x-w/2};--y:${y-w/2};--w:${w};--s:${(1.7+i*37%11/10).toFixed(1)}s;--g:${i*-.43}s"></i>`).join('')}
<div class="karanlik" aria-hidden="true"></div>`
  },
}
