// Oyun eklemek için bu listeye kayıt ekle, çantaya yeni CD girer.
//   {ad:'Oyun adı', not:'Tanıtım yazısı', bilgi:{Motor:'Unity'}, gorsel:'assets/oyunlar/oyun.webp', renk:'#ff6a4d'}
// gorsel kare olsun: hem CD kapağına hem arkasından çıkan diske basılır.
// Sona BOS kadar boş cep eklenir.
const OYUNLAR=[
  {ad:'Cannonfall',gorsel:'assets/cannonfall-ikon.webp',alt:'Cannonfall uygulama ikonu: bandanalı kuru kafa ve çapraz toplar',renk:'#ff6a4d',
   not:'Unity ile geliştirdiğimiz mobil korsan oyununda kod ve oyun tasarımını yönetiyorum. Gemi kontrolleri, yetenekler ve deniz savaşları üzerine çalışıyorum.',
   bilgi:{Motor:'Unity',Platform:'Mobil',Rolüm:'Kod ve oyun tasarımı'}},
]
const BOS=2, M='#1d0120', $=s=>document.querySelector(s), masa=$('#masa'), kitap=$('.kitap'), etiket=$('.etiketler'), oklar=$('.oklar')
const SAYFA=[...OYUNLAR,...Array.from({length:BOS},(_,i)=>({ad:'Yeni oyun',bos:i+1,renk:['#bd9dff','#23edff'][i%2]}))], N=SAYFA.length
const yeni=(sinif,ic='')=>{ const e=document.createElement('div'); e.className=sinif; e.innerHTML=ic; return e }
function sahne(o){
  const cep=yeni('cep'), d=yeni('disk'); cep.append(d); if(o.bos){ d.innerHTML='<b aria-hidden="true">?</b>'; return cep }
  const g=()=>{ const r=new Image; r.src=o.gorsel; r.alt=''; r.draggable=false; return r }, e=yeni('sahne'), k=yeni('kutu'), kg=g(); kg.alt=o.alt||o.ad
  e.append(g()); d.append(e); k.append(kg); cep.classList.add('kutulu'); cep.append(k); return cep
}
function tanitim(o){
  const e=yeni('tanitim','<h2></h2>'); e.style.setProperty('--r',o.renk); e.firstChild.textContent=o.ad
  if(o.bos){ e.style.alignItems='stretch'; e.firstChild.style.alignSelf='flex-start'; [100,92,97,60].forEach(w=>{ const i=document.createElement('i'); i.style.width=w+'%'; e.append(i) }); return e }
  const p=document.createElement('p'); p.textContent=o.not; e.append(p)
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
  document.body.dataset.ekran=SAYFA[i].bos?'':'oyun' // masadaki monitör bunu gösterir
  $('#geri').disabled=!i; $('#ileri').disabled=i===N-1
}
SAYFA.forEach((o,i)=>{ const e=document.createElement('button'); e.className='et'; e.textContent=o.bos&&dar()?'?':o.ad; if(o.bos) e.setAttribute('aria-label','Yeni oyun '+o.bos); e.style.setProperty('--r',o.renk); e.onclick=()=>git(i); etiket.insertBefore(e,oklar) })
$('#geri').onclick=()=>git(acik-1); $('#ileri').onclick=()=>git(acik+1)
// ---- Sayfaya dokun ya da yana sürükle: çevir
let bas=null
masa.onpointerdown=e=>{ if(e.button||e.target.closest('button')) return; bas={x:e.clientX,y:e.clientY,s:!!e.target.closest('.kitap')} }
addEventListener('pointerup',e=>{ if(!bas) return; const dx=e.clientX-bas.x, dy=e.clientY-bas.y, s=bas.s; bas=null
  if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)) git(acik-Math.sign(dx)); else if(s&&Math.hypot(dx,dy)<8){ const k=kitap.getBoundingClientRect(); git(acik+(e.clientX>k.left+k.width*(mod?.3:.5)?1:-1)) } })
addEventListener('pointercancel',()=>bas=null)
let tekerlek=0
masa.addEventListener('wheel',e=>{ if(e.ctrlKey||Math.abs(e.deltaY)>=Math.abs(e.deltaX)) return; e.preventDefault(); if(performance.now()<tekerlek||Math.abs(e.deltaX)<4) return; tekerlek=performance.now()+650; git(acik+Math.sign(e.deltaX)) },{passive:false})
addEventListener('keydown',e=>{ if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ e.preventDefault(); git(acik+(e.key==='ArrowRight'?1:-1)) } })
addEventListener('resize',()=>{ if(mod!==dar()){ kur(); etiket.querySelectorAll('.et').forEach((e,k)=>e.textContent=SAYFA[k].bos&&mod?'?':SAYFA[k].ad) } }); kur()
