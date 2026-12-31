// Oyun eklemek için bu listeye kayıt ekle, çantaya yeni CD girer.
//   {ad:'Oyun adı', not:'Tanıtım yazısı', bilgi:{Motor:'Unity'}, gorsel:'assets/oyunlar/oyun.webp', renk:'#ff6a4d'}
// gorsel kare olsun: hem CD kapağına hem arkasından çıkan diske basılır.
// indir:{appstore:'adres',play:'adres'} yazılırsa mağaza düğmeleri çıkar.
// oyna:'adres' yazılırsa Oyna düğmesi çıkar, CD kabından fırlayıp oyunu açar (oyna.js). ekran: masadaki monitörde görünen.
// Sona BOS kadar boş cep eklenir.
const OYUNLAR=[
  {ad:'Cannonfall',gorsel:'assets/cannonfall-ikon.webp',alt:'Cannonfall uygulama ikonu: bandanalı kuru kafa ve çapraz toplar',renk:'#ff6a4d',
   not:'Unity ile geliştirdiğimiz mobil korsan oyununda kod ve oyun tasarımını yönetiyorum. Gemi kontrolleri, yetenekler ve deniz savaşları üzerine çalışıyorum.',
   indir:{appstore:'https://apps.apple.com/app/id6821364984',play:'https://play.google.com/store/apps/details?id=io.cannonfall.game'},
   bilgi:{Motor:'Unity',Platform:'Mobil',Rolüm:'Kod ve oyun tasarımı'}},
  {ad:'Akış',gorsel:'assets/oyunlar/akis.webp',alt:'Akış oyununun kapağı: gözlüklü kaykaycı koca bir evin salonunda havada, arkada masanın altında bir kedi',renk:'#23edff',ekran:'akis',
   not:'Kocaman bir evde minicik kaldığın bir kaykay oyunu. Koltuğun altından geç, tezgâhta kay, kitaplıktan atla, piyanonun tuşlarında melodi çal. Evde bir kedi dolaşıyor, bacaklarının arasından geçebilirsin. Karakterini ve kaykayını kendin yaparsın.',
   oyna:'oyun/akis/index.html?v=16',bilgi:{Motor:'three.js',Platform:'Tarayıcı, indirmeden'}},
]
const BOS=1, M='#1d0120', $=s=>document.querySelector(s), masa=$('#masa'), kitap=$('.kitap'), etiket=$('.etiketler'), oklar=$('.oklar')
const SAYFA=[...OYUNLAR,...Array.from({length:BOS},(_,i)=>({ad:'Yeni oyun',bos:i+1,renk:['#bd9dff','#23edff'][i%2]}))], N=SAYFA.length
const MAGAZA={
  appstore:['App Store','<rect x="2" y="2" width="44" height="44" rx="11" fill="#1a8cff" stroke="#1d0120" stroke-width="3"/><path d="M26.5 11 16.4 28.500M21.500 11l10.600 18.400M10.500 28.500h17M32.500 28.500h5M14.600 32.500l-1.800 3.200M33.600 32.500l1.800 3.200" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'],
  play:['Google Play','<path d="M9 5.500 28 24 9 42.500Z" fill="#23c8ff"/><path d="M9 5.500 33.500 18.700 28 24Z" fill="#2fdc7c"/><path d="M9 42.500 33.500 29.300 28 24Z" fill="#ff4f5e"/><path d="M33.500 18.700 43 24l-9.500 5.300L28 24Z" fill="#ffcf33"/><path d="M9 5.500 43 24 9 42.500Z" fill="none" stroke="#1d0120" stroke-width="3" stroke-linejoin="round"/>'],
}
const yeni=(sinif,ic='')=>{ const e=document.createElement('div'); e.className=sinif; e.innerHTML=ic; return e }
const oynaBag=o=>{ const a=document.createElement('a'); a.href=o.oyna; a.draggable=false; a.onclick=e=>{ let u; try{ u=parent!==window&&parent.oyunAc }catch{} if(!u||e.metaKey||e.ctrlKey) return; e.preventDefault(); u(o.oyna,o.gorsel,kitap.querySelector('.yuz.acik .disk')) }; return a }
function sahne(o){
  const cep=yeni('cep'), d=yeni('disk'); cep.append(d); if(o.bos){ d.innerHTML='<b aria-hidden="true">?</b>'; return cep }
  const g=()=>{ const r=new Image; r.src=o.gorsel; r.alt=''; r.draggable=false; return r }, e=yeni('sahne'), k=yeni('kutu'), kg=g(); kg.alt=o.alt||o.ad
  e.append(g()); d.append(e); k.append(kg); if(o.oyna){ const a=oynaBag(o); a.className='kapla'; a.tabIndex=-1; a.setAttribute('aria-hidden','true'); k.append(a) } cep.classList.add('kutulu'); cep.append(k); return cep
}
function tanitim(o){
  const e=yeni('tanitim','<h2></h2>'); e.style.setProperty('--r',o.renk); e.firstChild.textContent=o.ad
  if(o.bos){ e.style.alignItems='stretch'; e.firstChild.style.alignSelf='flex-start'; [100,92,97,60].forEach(w=>{ const i=document.createElement('i'); i.style.width=w+'%'; e.append(i) }); return e }
  const p=document.createElement('p'); p.textContent=o.not; e.append(p)
  if(o.indir){ const d=yeni('indir'); for(const [k,url] of Object.entries(o.indir)){ const a=document.createElement('a'); a.href=url; a.target='_blank'; a.rel='noopener'; a.draggable=false; a.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true">'+MAGAZA[k][1]+'</svg>'+MAGAZA[k][0]; a.setAttribute('aria-label',o.ad+', '+MAGAZA[k][0]+' sayfası (yeni sekme)'); d.append(a) } e.append(d) }
  if(o.oyna){ const a=oynaBag(o); a.className='oyna'; a.textContent='Oyna'; a.setAttribute('aria-label',o.ad+' oyununu aç'); e.append(a) }
  if(o.bilgi){ const d=document.createElement('dl'); for(const [a,b] of Object.entries(o.bilgi)){ const s=yeni(''), t=document.createElement('dt'), v=document.createElement('dd'); t.textContent=a; v.textContent=b; s.append(t,v); d.append(s) } e.append(d) }
  return e
}
// ---- Kitabı kur. Masaüstünde yaprağın önü i'nin tanıtımı, arkası i+1'in sahnesi. Telefonda yaprak tek başına bir sayfa.
const dar=()=>innerWidth<innerHeight, sakin=matchMedia('(prefers-reduced-motion: reduce)')
let acik=0, mod=null, yaprak=[]
function yuz(o,i,sinif,...ic){ const e=yeni('yuz '+sinif+(o.bos?' bos':'')); e.sayfa=i; e.append(...ic); return e }
function tek(i){ const o=SAYFA[i], u=yeni('ust'), a=yeni('alt'); u.append(sahne(o)); a.append(tanitim(o)); return yuz(o,i,'sag',u,a) }
function kur(){
  mod=dar(); kitap.replaceChildren(yeni('kapak')); yaprak=[]
  const son=SAYFA[N-1]
  if(mod) kitap.append(tek(N-1)); else kitap.append(yuz(SAYFA[0],0,'sol',sahne(SAYFA[0])),yuz(son,N-1,'sag',tanitim(son)))
  for(let i=0;i<N-1;i++){ const y=yeni('yaprak'), o=SAYFA[i+1]; y.append(mod?tek(i):yuz(SAYFA[i],i,'sag',tanitim(SAYFA[i])),mod?yeni('yuz sol'):yuz(o,i+1,'sol',sahne(o))); y.lastChild.classList.add('arkasi'); yaprak.push(y); kitap.append(y) }
  git(acik,true)
}
let donus
function git(i,hemen){
  if(!hemen){ if(!kitap.classList.contains('donuyor')){ kitap.classList.add('donuyor','hazirlan'); kitap.offsetWidth; kitap.classList.remove('hazirlan') } clearTimeout(donus); donus=setTimeout(()=>kitap.classList.remove('donuyor'),1200) }
  i=Math.max(0,Math.min(N-1,i)); const ileri=i>acik, a=Math.min(i,acik), b=Math.max(i,acik); acik=i
  yaprak.forEach((y,k)=>{ const s=k>=a&&k<b?(ileri?k-a:b-1-k)*.1:0; y.style.setProperty('--g',s+'s'); y.style.transition=hemen?'none':''; y.style.zIndex=k<i?k+1:N-k; y.classList.toggle('cevrik',k<i) })
  kitap.querySelectorAll('.yuz').forEach(e=>{ const v=e.sayfa===i; e.inert=!v; e.classList.toggle('acik',v) })
  etiket.querySelectorAll('.et').forEach((e,k)=>k===i?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current'))
  document.body.dataset.ekran=SAYFA[i].bos?'':SAYFA[i].ekran||'oyun' // masadaki monitör bunu gösterir
  $('#geri').disabled=!i; $('#ileri').disabled=i===N-1
}
SAYFA.forEach((o,i)=>{ const e=document.createElement('button'); e.className='et'; e.textContent=o.bos&&dar()?'?':o.ad; if(o.bos) e.setAttribute('aria-label','Yeni oyun '+o.bos); e.style.setProperty('--r',o.renk); e.onclick=()=>git(i); etiket.insertBefore(e,oklar) })
$('#geri').onclick=()=>git(acik-1); $('#ileri').onclick=()=>git(acik+1)
// ---- Sayfaya dokun ya da yana sürükle: çevir
let bas=null
masa.onpointerdown=e=>{ if(e.button||e.target.closest('button,a')) return; bas={x:e.clientX,y:e.clientY,s:!!e.target.closest('.kitap')} }
addEventListener('pointerup',e=>{ if(!bas) return; const dx=e.clientX-bas.x, dy=e.clientY-bas.y, s=bas.s; bas=null
  if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)) git(acik-Math.sign(dx)); else if(s&&Math.hypot(dx,dy)<8){ const k=kitap.getBoundingClientRect(); git(acik+(e.clientX>k.left+k.width*(mod?.3:.5)?1:-1)) } })
addEventListener('pointercancel',()=>bas=null)
let tekerlek=0
masa.addEventListener('wheel',e=>{ if(e.ctrlKey||Math.abs(e.deltaY)>=Math.abs(e.deltaX)) return; e.preventDefault(); if(performance.now()<tekerlek||Math.abs(e.deltaX)<4) return; tekerlek=performance.now()+650; git(acik+Math.sign(e.deltaX)) },{passive:false})
addEventListener('keydown',e=>{ if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ e.preventDefault(); git(acik+(e.key==='ArrowRight'?1:-1)) } })
addEventListener('resize',()=>{ if(mod!==dar()){ kur(); etiket.querySelectorAll('.et').forEach((e,k)=>e.textContent=SAYFA[k].bos&&mod?'?':SAYFA[k].ad) } }); kur()
