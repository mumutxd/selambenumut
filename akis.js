// Bütün bölümler tek uzun sayfada alt alta. Her bölüm kendi dosyasında durur, burada sıralanır.
const BOLUMLER=[ // ad, dosya
  ['giris','giris.html?v=4'],
  ['posterler','islerim.html?v=4'],
  ['kimlik','kimlik.html?v=4'],
  ['video','video.html?v=4'],
  ['oyunlar','oyunlar.html?v=4'],
  ['karakterler','karakterler.html?v=4'],
  ['iletisim','iletisim.html?v=4'],
  ['final','final.html?v=4'], // yüz geri gelir, tıklayınca son.js oynar
]
const ara=(a,b,c)=>Math.min(c,Math.max(b,a)), kar=(a,b,p)=>a+(b-a)*p, yumusak=p=>p*p*(3-2*p)
const sakin=matchMedia('(prefers-reduced-motion: reduce)')
const A={G:innerWidth,Y:innerHeight,s:0,hiz:0,engel:false}   // s: hangi bölümdeyiz, 1.5 = iki bölümün ortası
const kap=document.querySelector('#akis'), ust=document.querySelector('#ust'), ipucu=document.querySelector('#ipucu')
const B=BOLUMLER.map(([ad,dosya])=>{
  const k=document.createElement('section'); k.className='bolum'; k.dataset.ad=ad
  const f=document.createElement('iframe'); f.title=ad; f.allow='fullscreen; clipboard-write'; k.append(f); kap.append(k); return {ad,dosya,k,f}
})
const pencere=o=>{ try{ return o.f.contentWindow?.gomulu?o.f.contentWindow:null }catch{ return null } }
const belge=o=>pencere(o)?.document
const boy=()=>B[1].k.offsetTop||innerHeight
// Kaydırma serbesttir, hiçbir yerde kilitlenmez. El çekilip hareket sönünce sayfa en yakın bölüme yumuşakça süzülür;
// yeni bir hareket gelirse yardım hemen bırakır.
const SAKINLIK=200, YUMUSAKLIK=4.6 // ms ve yay hızı: küçük değer daha ağır süzülür
let yolda=null, elAni=0, elde=false, yon=0
const yavas=p=>p<.5?4*p*p*p:1-(2-2*p)**3/2
function gitBolum(i,ani){ // menü ve klavye
  i=ara(i,0,B.length-1); const hedef=i*boy(), fark=Math.abs(hedef-scrollY)/boy()
  if(ani||sakin.matches||fark<.004){ yolda=null; scrollTo({top:hedef,behavior:'instant'}); return }
  yolda={i,bas:scrollY,t:0,sure:fark<.6?.45+fark*.5:Math.min(2.2,.95+fark*.2)}
}
function yolAdim(dt){
  if(yolda){
    const h=yolda.i*boy()
    if(yolda.yay){ for(let n=0;n<4;n++){ const q=dt/4; yolda.v+=((h-yolda.x)*YUMUSAKLIK**2-yolda.v*2*YUMUSAKLIK)*q; yolda.x+=yolda.v*q } const bitti=Math.abs(h-yolda.x)<.4&&Math.abs(yolda.v)<6; scrollTo({top:bitti?h:yolda.x,behavior:'instant'}); if(bitti) yolda=null; return }
    yolda.t+=dt/yolda.sure; const p=Math.min(1,yolda.t); scrollTo({top:kar(yolda.bas,h,yavas(p)),behavior:'instant'}); if(p===1) yolda=null; return
  }
  const n=performance.now(), s=scrollY/boy(), f=s-Math.floor(s); if(Math.abs(scrollY-sonY)>.6){ elAni=Math.max(elAni,n-60); yon=Math.sign(scrollY-sonY) }
  if(elde||A.engel||akis.mesgul?.()||sakin.matches||n-elAni<SAKINLIK||f<.002||f>.998) return
  yolda={yay:true,i:ara(Math.floor(s)+(f>(yon>0?.22:.78)?1:0),0,B.length-1),x:scrollY,v:ara(A.hiz,-900,900)} // gittiği yöne doğru yardım eder
}
function teker(e){ // tekerlek ve dokunmatik yüzey; sayfaların içinden de gelir (bolum.js)
  if(akis.mesgul?.()){ e.preventDefault(); return } if(e.ctrlKey||A.engel||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY) return
  yolda=null; elAni=performance.now(); yon=Math.sign(e.deltaY)
}
function tus(e){ if(e.defaultPrevented||A.engel||e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.('input,textarea,select,[contenteditable]')) return
  const y={ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1,' ':e.target.closest?.('button,a,[role=button],video')?0:e.shiftKey?-1:1,Home:-99,End:99}[e.key]; if(!y) return; e.preventDefault(); if(!akis.mesgul?.()) gitBolum((yolda?yolda.i:Math.round(A.s))+y) }
const parmak=v=>{ elde=v; elAni=performance.now(); if(v) yolda=null }
window.akis={teker,tus,parmak,git:y=>gitBolum(Math.round(A.s)+y),fare(){},kayiyor:()=>Math.abs(A.hiz)>40||Math.abs(A.s-Math.round(A.s))>.01}

// Bölümleri sırayla yükle, önce bakılan
const ilk=Math.max(0,B.findIndex(o=>'#'+o.ad===location.hash)); history.scrollRestoration='manual'
const yukle=o=>o.soz??=new Promise(r=>{ o.f.onload=r; setTimeout(r,4000); o.f.src=o.dosya })
;(async()=>{ if(ilk) gitBolum(ilk,true); await yukle(B[ilk]); const sakinken=()=>new Promise(r=>{ const b=()=>akis.kayiyor()?setTimeout(b,150):(window.requestIdleCallback||setTimeout)(r,{timeout:600}); b() }) // kalanlar kaydırma durunca arkadan hazırlanır
  for(const o of [...B].sort((a,b)=>Math.abs(B.indexOf(a)-ilk)-Math.abs(B.indexOf(b)-ilk))){ await sakinken(); await yukle(o) } })()

addEventListener('wheel',teker,{passive:false}); addEventListener('keydown',tus); addEventListener('touchstart',()=>parmak(true),{passive:true}); for(const a of ['touchend','touchcancel']) addEventListener(a,()=>parmak(false),{passive:true})
addEventListener('click',e=>{ const a=e.target.closest('a[href^="#"]'); if(!a) return; e.preventDefault(); gitBolum(B.findIndex(o=>'#'+o.ad===a.hash)) })
addEventListener('hashchange',()=>{ const i=B.findIndex(o=>'#'+o.ad===location.hash); if(i>=0) gitBolum(i) })
let olcu=[innerWidth,boy()]
addEventListener('resize',()=>{ const i=A.s; A.G=innerWidth; A.Y=innerHeight; const o=[innerWidth,boy()], ayni=o[0]===olcu[0]&&o[1]===olcu[1]; olcu=o; if(ayni) return // telefonda yalnız adres çubuğu kapandı: kaydırmaya karışma
  if(Math.abs(i-Math.round(i))<.02) gitBolum(Math.round(i),true) })

let sonY=scrollY, simdi=-1
// Bölüm girip çıkarken içindekiler de kayar
const KAYAN={posterler:['#track',p=>`${p*22}vw`],kimlik:['.yol',p=>`${p*45}vw`],oyunlar:['.kitap',p=>`${-p*14}vw`],karakterler:['#tuval',p=>`${Math.max(0,p)*14}vw`],iletisim:['.kart',p=>`${-p*14}vw`]}
// Kalite: karakterin ve 3D rafın çizdiği nokta sayısının sınırı. Kareler yavaş gelirse düşer, işe yaramadıysa (ekran zaten 30 kareyse) geri döner.
const DOKUNMA=matchMedia('(pointer:coarse)').matches, KALITE=DOKUNMA?[2.2e6,1.3e6]:[3.4e6,2e6,1.1e6]; let kat=0, ilkHiz=0, ornek=[], bosver=40; akis.nokta=KALITE[0]
function kaliteSec(k){ kat=k; akis.nokta=KALITE[k]; ornek=[]; bosver=12; document.documentElement.classList.toggle('hafif',k>0); for(const o of B) pencere(o)?.kaliteDegisti?.() }
function kaliteOlc(ara_){ if(document.hidden||ara_>900) return; if(bosver>0){ bosver--; return }
  ornek.push(ara_); if(ornek.length<24) return; const m=ornek.sort((a,b)=>a-b)[12]; ornek=[]
  if(kat&&ilkHiz&&m>ilkHiz*.88&&kat===KALITE.length-1){ kaliteSec(0); bosver=Infinity; return }
  if(m>23&&kat<KALITE.length-1){ ilkHiz||=m; kaliteSec(kat+1) } }
akis.mesgul=()=>typeof son!=='undefined'&&!!son
function akisKare(ms,dt){
  yolAdim(dt)
  const y=scrollY; A.s=y/boy(); A.hiz=kar(A.hiz,(y-sonY)/dt,.35); sonY=y
  const i=ara(Math.round(A.s),0,B.length-1); let acik=''
  B.forEach((o,j)=>{
    const w=pencere(o), p=j-A.s, v=Math.abs(p)<.995; if(Math.abs(p)<1.3) yukle(o); if(w) w.akisGorunur?.(v); if(!v) return
    const k=KAYAN[o.ad], e=w&&k&&!sakin.matches&&w.document.querySelector(k[0]); if(e) e.style.translate=Math.abs(p)<.002?'':k[1](p)
  })
  const d=belge(B[i])
  if(d?.body) acik=d.querySelector('dialog[open],body.open,#vitrin:not([hidden]),#bilgi:not([hidden])')?'tam':d.body.classList.contains('acik')?'raf':''
  if(!!acik!==A.engel){ A.engel=!!acik; document.documentElement.classList.toggle('kilit',A.engel); if(A.engel&&Math.abs(A.s-i)>.003) gitBolum(i) }
  ust.classList.toggle('var',A.s>.6&&i<B.length-1&&Math.abs(A.s-i)<.24&&acik!=='tam'); ipucu.style.opacity=A.s>.04||A.engel?0:.75
  if(i!==simdi){ simdi=i; for(const a of ust.querySelectorAll('nav a')) a.hash==='#'+B[i].ad?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'); history.replaceState(null,'',i?'#'+B[i].ad:location.pathname) }
}
