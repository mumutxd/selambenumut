// Kartpostaldaki satırlar. adres verilirse bağlantı olur.
const POSTA='umut.sckin@gmail.com', KONU='Portfolyo sitenizden mesaj'
const SATIRLAR=[
  {ad:'Kime',yazi:'Umut Seçkin'},
  {ad:'E-posta',yazi:POSTA,adres:'mailto:'+POSTA},
]
const $=s=>document.querySelector(s), mesaj=$('#mesaj'), durum=$('#durum'), sakin=matchMedia('(prefers-reduced-motion: reduce)')
for(const h of SATIRLAR){
  const l=document.createElement('li'), s=document.createElement('span'), d=document.createElement(h.adres?'a':'b'); s.textContent=h.ad; d.textContent=h.yazi; if(h.adres) d.href=h.adres
  l.append(s,d); $('#hesaplar').append(l)
}
function kopyala(){ // önce eski yol: anında biter, izin sormaz
  mesaj.select(); let ok=false; try{ ok=document.execCommand('copy') }catch{} mesaj.setSelectionRange(0,0); mesaj.blur()
  return ok?Promise.resolve(true):navigator.clipboard?navigator.clipboard.writeText(mesaj.value).then(()=>true,()=>false):Promise.resolve(false)
}
function postala(){ // zarf düğmeden kutuya uçar
  if(sakin.matches) return Promise.resolve()
  const z=document.createElement('div'), a=$('.kart button').getBoundingClientRect(), k=$('#kutu').getBoundingClientRect(); z.className='zarf'; $('#posta').append(z)
  const x=a.left+a.width/2, y=a.top, hx=k.left+k.width/2, hy=k.top+k.height*.27, n=[]
  for(let i=0;i<=20;i++){ const p=i/20; n.push({transform:`translate(${x+(hx-x)*p}px,${y+(hy-y)*p-Math.sin(Math.PI*p)*innerHeight*.24}px) translate(-50%,-50%) rotate(${p*360}deg) scale(${1-p*.62})`}) }
  return z.animate(n,{duration:850,easing:'ease-in-out'}).finished.then(()=>{ z.remove(); $('#kutu').classList.add('dolu') })
}
let mesgul=false
$('.kart').onsubmit=async e=>{
  e.preventDefault(); if(mesgul) return
  if(!mesaj.value.trim()){ durum.textContent='Önce mesajınızı yazın.'; mesaj.focus({preventScroll:true}); return }
  mesgul=true; const ok=await kopyala(); await postala(); mesgul=false
  try{ parent.akis?.sevin?.() }catch{}
  const a=document.createElement('a'); a.href=`mailto:${POSTA}?subject=${encodeURIComponent(KONU)}&body=${encodeURIComponent(mesaj.value.trim().replace(/\r?\n/g,'\r\n'))}`; document.body.append(a); a.click(); a.remove()
  durum.textContent=ok?'E-posta uygulamanız açılıyor. Açılmazsa mesajınız kopyalandı, adrese yapıştırın.':'E-posta uygulamanız açılıyor. Açılmazsa yukarıdaki adrese yazın.'
}
mesaj.oninput=()=>$('#kutu').classList.remove('dolu')

// Grafiti sayfaya gelince sıkılır, sayfa ekranda değilken parıltılar durur
$('#grafiti').onclick=()=>window.gomulu?akis(1):location.assign('index.html#final')
new IntersectionObserver(([e])=>{ document.documentElement.classList.toggle('goz',e.isIntersecting); if(e.isIntersecting) $('#grafiti').classList.add('geldi') },{threshold:.45}).observe($('#posta'))
