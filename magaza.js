// Ürünleri tek tek duran mağaza (Off-White burada, Nike nike.js'te, Dior dior.js'te). kimlik.js'teki markada "urunler" varsa içerisi buradan kurulur.
// Yer: sahne birimi --u. Yatay sahne 100x56, dikey sahne 100x206. x sol kenar, y asılı üründe üst, duranda alt, w genişlik.
// Markanın kitabı varsa (kitap.js) ürünler sahnede değil kitabın sayfalarında durur, g ve d gerekmez.
// Ürün eklemek: {id, ad, yazi, en:genişlik/yükseklik, asili:1 (askıdaysa), g:[x,y,w], d:[x,y,w]}, görsel klasor/id.webp (saydam zemin)
const OW_URUNLER=[
  {id:'poset',ad:'SHOPPING BAG',yazi:'Üst yarıda işaret, alt yarıda çizgiler. Uzaktan çizgi, yakından işaret okunur. Yan yüzü siyah.',en:821/1152},
  {id:'tisort',ad:'T-SHIRT',yazi:'Tek renk zemin, tek dev işaret. Uzaktan da okunsun diye oklar bütün gövdeyi kaplıyor.',en:1154/1028},
  {id:'personel',ad:'STAFF',yazi:'Yaka kartı. Fotoğrafın yerinde bile işaret var, adın yazacağı köşede ne yazacağı yazıyor.',en:429/1399},
  {id:'antet',ad:'LETTER',yazi:'Antetli kâğıt ve zarf. Köşede ne olduğu yazar, ortası sana kalır, çizgi yalnız kenarda.',en:1114/1021},
  {id:'hoodie',ad:'HOODIE',yazi:'Göğüste çapraz oklar, sol kolda tabelanın çizgileri. Etiketi söküp atma, tasarımın parçası.',en:995/1134},
  {id:'canta',ad:'TOTE',yazi:'Üstünde ne olduğu yazıyor: çanta. Alt yarısı dükkânın çizgileri, sapında turuncu etiket.',en:727/1137},
  {id:'sapka',ad:'CAP',yazi:'Oklar nakış, çizgiler siperde. Etiket yandaki halkadan sarkıyor.',en:1012/840},
  {id:'kitap',ad:'BOOK',yazi:'Kalın bir ICONS kitabı. Kapakta kelimeyi ikiye böldüm, ortasına işareti koydum. Sayfa kenarları siyah.',en:735/1124},
  {id:'kutu',ad:'BOX',yazi:'Ürünün geldiği kutu. İki çizgili bandın arasında kabartma yazı, kapak aralığında ince bir mor.',en:770/1128},
  {id:'etiket',ad:'HANGTAG',yazi:'Karabinaya takılı dokuma etiketler. Turkuaz, siyah ve fıstık yeşili aynı ailede.',en:763/1139},
  {id:'kart',ad:'BUSINESS CARDS',yazi:'Fırçalanmış metal kartvizit. Önünde işaret, arkasında ne olduğu yazıyor.',en:1090/976},
  {id:'tum',ad:'POSTER',yazi:'Her şeyin çıktığı ilk çalışma. Bütün ürünler bu tabloyla başladı.',en:1.534,cerceve:1},
]
// Mağazaya özel olan: tema (css sınıfı), baslik(ürün), dekor(marka, dikey mi, raf çizici)
// Mekân: GPT'de üretilen fotoğraf sahnenin kendisi, ölçüler fotoğrafın yüzdesi (yatay 100x63.4, dik 100x155.6). Stil mekan.css.
const mekanFoto=b=>`<picture class="mekan"><source media="(max-aspect-ratio:1/1)" srcset="${b.klasor}/mekan-dik.webp"><img src="${b.klasor}/mekan.webp" alt="" draggable="false"></picture>`
const OW_DEKOR=b=>`${mekanFoto(b)}<h2 class="ow-ad">"OFF-WHITE"</h2><b class="ow-beton">"KAİDE"</b><i class="ow-isik" aria-hidden="true"></i><i class="ow-flo" aria-hidden="true"></i>`
const Magaza={
  kur(kap,b){
    this.b=b; this.l=b.urunler; const d=innerWidth<innerHeight?'d':'g', src=u=>u.cerceve?`${b.klasor}/${u.id}.webp`:`${b.klasor}/urun/${u.id}.${b.uzanti||"webp"}`; this.src=src
    const raf=(x,y,w)=>`<i class="raf" style="--x:${x};--y:${y};--w:${w}"></i>`, dikey=d==='d'
    kap.className='sergi magaza '+b.tema; const mk=this.l.find(u=>u.pisir)?.[d], orta=(p,u)=>[p[0]+p[2]/2,u.asili?p[1]+p[2]/u.en/2:p[1]-p[2]/u.en/2]
    kap.innerHTML=`<div class="sahne">
${b.dekor(b,dikey,raf)}
${b.kitap?'':this.l.map((u,i)=>{ const [x,y,w]=u[d], h=w/u.en, m=mk&&orta(mk,this.l.find(u=>u.pisir)), o=orta(u[d],u); return `<button class="urun ${u.asili?'asili':''} ${u.cerceve?'cerceve':''} ${u.askisiz?'askisiz':''} ${u.kulah?'kulah':''} ${u.pisir?'makine':''}" data-i="${i}" aria-label="${u.pisir?'Waffle makinesi, basınca pişirir':u.ad+', yakından bak'}" style="--x:${x};--y:${u.asili?y:(y-h).toFixed(2)};--w:${w};--o:${u.en};--g:${m?500+i*130:i*60}ms${m?`;--dx:${(m[0]-o[0]).toFixed(1)};--dy:${(m[1]-o[1]).toFixed(1)}`:''}"><img src="${src(u)}" alt="" draggable="false">${u.asili?'':`<em>${u.pisir?'BAS, PİŞİR':u.kisa||b.baslik(u)}</em>`}</button>` }).join('')}
</div>
<div class="incele" role="dialog" aria-label="Ürün" hidden><div class="dev" aria-hidden="true"></div><div class="sahnecik"><img alt="" draggable="false"></div>
<div class="bilgi"><h3></h3><p></p><small>Oynat, döner. Bas, yakınlaşır.</small><div><button class="onceki" aria-label="Önceki ürün">‹</button><button class="sonraki" aria-label="Sonraki ürün">›</button><button class="birak">Yerine koy</button></div></div></div>`
    const q=s=>kap.querySelector(s); this.kap=kap; this.kat=q('.incele'); this.img=q('.sahnecik img'); this.alan=q('.sahnecik')
    kap.querySelectorAll('.urun').forEach(e=>e.onclick=()=>this.l[+e.dataset.i].pisir?this.pisir(e):this.l[+e.dataset.i].calis?this.calis(e):this.ac(+e.dataset.i))
    q('.onceki').onclick=()=>this.goster(this.i-1); q('.sonraki').onclick=()=>this.goster(this.i+1); q('.birak').onclick=()=>this.birak()
    let bas=null
    this.alan.onpointerdown=e=>{ bas=[e.clientX,e.clientY]; this.oku(e) }
    this.alan.onpointermove=e=>this.oku(e)
    this.alan.onpointerleave=()=>{ if(!this.yakin) this.hx=this.hy=0 }
    this.alan.onclick=e=>{ if(bas&&Math.hypot(e.clientX-bas[0],e.clientY-bas[1])>8) return; this.oku(e); this.yakin=!this.yakin; this.kat.classList.toggle('yakin',this.yakin) }
  },
  oku(e){ const r=this.alan.getBoundingClientRect(), k=v=>Math.max(-1,Math.min(1,v)); this.hx=k((e.clientX-r.left)/r.width*2-1); this.hy=k((e.clientY-r.top)/r.height*2-1) },
  goster(i){
    const n=this.l.length; this.i=(i+n)%n; const u=this.l[this.i], q=s=>this.kat.querySelector(s)
    this.yakin=false; this.kat.classList.remove('yakin'); this.hx=this.hy=0; this.x=this.y=0; this.z=1
    if(this.b.vitrin)this.b.manken(this.alan,u);else this.img.src=this.src(u); this.img.alt=u.ad; this.img.className=u.cerceve?'cerceve':''; this.img.style.setProperty('--o',u.en)
    q('.dev').textContent=q('h3').textContent=this.b.baslik(u); q('p').textContent=u.yazi; q('h3').style.setProperty('--n',u.ad.length+2)
    this.kap.querySelectorAll('.urun').forEach((e,j)=>e.classList.toggle('elde',j===this.i))
    if(!this.b.vitrin&&!sakin.matches&&!this.acilis) this.img.animate([{opacity:0,translate:'0 6%'},{opacity:1,translate:'0 0'}],{duration:260,easing:'ease-out'})
  },
  // ürün durduğu yerden ele gelir, bırakınca yerine döner
  yol(ters){
    const a=(this.cikis||this.kap.querySelector(`.urun[data-i="${this.i}"] img`)||Kitap.bul(this.l[this.i].id).querySelector('.yer,image')).getBoundingClientRect(); this.img.style.transform='none'; const h=this.img.getBoundingClientRect()
    const k=[{translate:`${a.left+a.width/2-h.left-h.width/2}px ${a.top+a.height/2-h.top-h.height/2}px`,scale:a.width/h.width},{translate:'0 0',scale:1}]
    return this.img.animate(ters?k.reverse():k,{duration:ters?300:460,easing:ters?'ease-in':'cubic-bezier(.2,1.05,.35,1)'})
  },
  // incili testere: çalışır, inciler etrafa saçılır, sonra ele gelir
  async calis(e){
    if(this.pisiyor) return; const i=+e.dataset.i; if(sakin.matches) return this.ac(i); this.pisiyor=true; e.classList.add('calisiyor')
    const r=e.getBoundingClientRect(), p=[...Array(22)].map((_,k)=>{ const d=document.createElement('i'); d.className='inci'; d.style.left=r.left+r.width*(.4+.6*Math.random())+'px'; d.style.top=r.top+r.height*(k%2?.4:.75)+'px'; this.kap.append(d)
      const x=(Math.random()-.4)*r.width*.9, y=-r.width*(.12+.3*Math.random()); d.animate([{transform:'none'},{transform:`translate(${x*.5}px,${y}px)`,easing:'ease-in'},{transform:`translate(${x}px,${innerHeight*.6}px)`}],{duration:1100,delay:k*28,fill:'both',easing:'ease-out'}); return d })
    await new Promise(r=>setTimeout(r,900)); this.pisiyor=false; e.classList.remove('calisiyor'); setTimeout(()=>p.forEach(d=>d.remove()),900)
    if(e.isConnected&&!e.closest('[hidden]')&&!this.acik()) this.ac(i)
  },
  // makine titrer, buhar çıkar, sıradaki ürün içinden fırlayıp öne gelir
  async pisir(e){
    if(this.pisiyor) return; this.pisiyor=true; this.kap.classList.add('pisiyor')
    await new Promise(r=>setTimeout(r,sakin.matches?0:950)); this.pisiyor=false; this.kap.classList.remove('pisiyor')
    if(!e.isConnected||e.closest('[hidden]')||this.acik()) return
    this.sira=((this.sira??-1)+1)%this.l.length; if(this.l[this.sira].pisir) this.sira=(this.sira+1)%this.l.length
    this.cikis=e.querySelector('img'); this.ac(this.sira); this.cikis=null
  },
  ac(i){
    this.kat.hidden=false; this.acilis=true; this.goster(i); this.acilis=false; this.kat.querySelector('.birak').focus({preventScroll:true})
    if(this.b.vitrin)return
    if(!sakin.matches){ this.yol(); this.kat.animate([{backgroundColor:'transparent'},{}],{duration:320}) }
    this.don()
  },
  async birak(){
    if(this.kat.hidden||this.gidiyor) return; this.gidiyor=true; const i=this.i; this.yakin=false; this.kat.classList.remove('yakin')
    if(this.b.kitap) Kitap.goster(this.l[i].id) // başka ürüne geçildiyse kitap o ürünün sayfasını açar
    if(this.b.vitrin)this.b.temizle()
    else if(!sakin.matches){ this.kat.classList.add('giden'); await Promise.race([this.yol(true).finished.catch(()=>{}),new Promise(r=>setTimeout(r,360))]) }
    this.kat.hidden=true; this.kat.classList.remove('giden'); this.gidiyor=false
    this.kap.querySelectorAll('.elde').forEach(e=>e.classList.remove('elde')); (this.kap.querySelector(`.urun[data-i="${i}"]`)||Kitap.bul(this.l[i].id))?.focus({preventScroll:true})
  },
  don(){
    if(!this.kat||this.kat.hidden) return
    requestAnimationFrame(()=>this.don()); if(this.gidiyor) return
    this.x+=(this.hx-this.x)*.14; this.y+=(this.hy-this.y)*.14; this.z+=((this.yakin?2.3:1)-this.z)*.16
    const y=(this.z-1)/1.3, d=(1-y*.7)*(sakin.matches?0:1)
    this.img.style.transform=`perspective(1100px) translate(${(-this.x*y*55).toFixed(2)}%,${(-this.y*y*58).toFixed(2)}%) rotateY(${(this.x*24*d).toFixed(2)}deg) rotateX(${(-this.y*16*d).toFixed(2)}deg) scale(${this.z.toFixed(3)})`
  },
  acik(){ return !!this.kat?.isConnected&&!this.kat.hidden },
}
