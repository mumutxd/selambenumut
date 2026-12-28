// Her kayıt rafta bir kaset. yatay:true olanlar televizyonda, diğerleri telefonda açılır.
// dosya'sı olmayanlar örnek: tıklayınca yalnız ön izleme görünür. Gerçek video için assets/video içine aynı adlı .mp4 ve .jpg koy,
// kayda dosya:'assets/video/adi' ekle; oynat düğmesi ve süre çubuğu o kasette kendiliğinden gelir.
const VIDEOLAR=[
  {ad:'Cannonfall',kurgu:'Reklam filmi',renk:'#ff6a4d',yatay:true,dosya:'assets/video/cannonfall-reklam'},
  {ad:'Dikey video',kurgu:'Örnek 1',renk:'#ff987e'},
  {ad:'Yatay video',kurgu:'Örnek 1',renk:'#83deff',yatay:true},
  {ad:'Dikey video',kurgu:'Örnek 2',renk:'#f4ff36'},
  {ad:'Yatay video',kurgu:'Örnek 2',renk:'#ff9fd6',yatay:true},
  {ad:'Dikey video',kurgu:'Örnek 3',renk:'#bd9dff'},
]
const $=s=>document.querySelector(s), N=VIDEOLAR.length, bekle=ms=>new Promise(r=>setTimeout(r,ms))
const sakin=matchMedia('(prefers-reduced-motion: reduce)'), govde=document.body
const video=$('video'), ekran=$('#ekran'), ilerle=$('#ilerle'), karinca=$('#karinca'), kc=karinca.getContext('2d')
let secili=0, istek=0, yaziHazir=false
const damga=t=>[t/60,t%60].map(n=>String(Math.floor(n)).padStart(2,'0')).join(':')
// Basit yerel sunucu ileri sarmayı desteklemiyor, orada dosya önce belleğe alınır. Yayında video akarak gelir.
const yerel=['127.0.0.1','localhost'].includes(location.hostname)
const adres=async v=>!v.dosya?'':!yerel?v.dosya+'.mp4':v.url??=fetch(v.dosya+'.mp4').then(r=>r.ok?r.blob():Promise.reject(new Error(r.status))).then(b=>URL.createObjectURL(b)).catch(e=>{ v.url=null; throw e })
// Örnek kasetin ön izlemesi: kadraj çizgileri ve oranıyla boş bir kare
function onIzle(v,no){
  if(v.dosya) return v.dosya+'.jpg'; if(v.kare||!yaziHazir) return v.kare||''
  const G=v.yatay?1280:720, Y=v.yatay?720:1280, k=document.createElement('canvas'), c=k.getContext('2d'), m='#1d0120'; k.width=G*.6; k.height=Y*.6; c.scale(.6,.6)
  c.fillStyle=v.renk; c.fillRect(0,0,G,Y); c.save(); c.translate(G/2,Y*.62); c.fillStyle='#ffffff66'; for(let i=0;i<14;i++){ c.rotate(Math.PI/7); c.beginPath(); c.moveTo(0,0); c.lineTo(-150,-1300); c.lineTo(150,-1300); c.fill() } c.restore()
  c.lineWidth=12; c.strokeStyle=m; c.lineJoin=c.lineCap='round'
  c.fillStyle='#fff2ff'; c.beginPath(); c.arc(G*(.3+no%3*.2),Y*(v.yatay?.72:.6),v.yatay?112:150,0,7); c.fill(); c.stroke()
  for(const [r,h,a] of [['#4a0f56',.66,2],['#300432',.79,5]]){ c.fillStyle=r; c.beginPath(); c.moveTo(-20,Y+20); for(let x=-20;x<=G+20;x+=20) c.lineTo(x,Y*h+Math.sin(x*.006+a+no)*Y*.045); c.lineTo(G+20,Y+20); c.closePath(); c.fill(); c.stroke() }
  const p=56, u=90; c.lineWidth=14; for(const [x,y,a,b] of [[p,p,1,1],[G-p,p,-1,1],[p,Y-p,1,-1],[G-p,Y-p,-1,-1]]){ c.strokeStyle=y>Y/2?'#fff2ff':m; c.beginPath(); c.moveTo(x+a*u,y); c.lineTo(x,y); c.lineTo(x,y+b*u); c.stroke() }
  c.textAlign='center'; c.fillStyle=m; c.font='190px Marker'; c.save(); c.translate(G/2,Y*(v.yatay?.27:.3)); c.rotate(-.05); c.fillText(v.yatay?'16:9':'9:16',0,40); c.font='62px Kalam'; c.fillText(v.yatay?'Yatay video':'Dikey video',0,128); c.restore()
  c.fillStyle='#fff2ff'; c.font='46px Kalam'; c.fillText('Ön izleme',G/2,Y*.93); return v.kare=k.toDataURL('image/jpeg',.88)
}
function hazirla(i){
  secili=i; const v=VIDEOLAR[i]; video.pause(); video.removeAttribute('src'); video.load(); video.poster=onIzle(v,i); govde.classList.toggle('ornek',!v.dosya)
  govde.classList.toggle('yatay',!!v.yatay); govde.style.setProperty('--r',v.renk); yedekle()
  $('#ad').replaceChildren(v.ad,Object.assign(document.createElement('small'),{textContent:v.kurgu})); $('#durum').textContent=''
  kutular.forEach((k,j)=>k.setAttribute('aria-pressed',j===i)); yenile(); sure()
}
async function oynat(){
  if(!VIDEOLAR[secili].dosya) return
  const no=istek
  try{ if(!video.getAttribute('src')){ const u=await adres(VIDEOLAR[secili]); if(no!==istek) return; video.src=u } await video.play() }
  catch(e){ if(e.name!=='AbortError'&&no===istek) $('#durum').textContent='Video açılamadı. Başka bir video seç.' }
}
const siradaki=()=>{ let i=secili; do i=(i+1)%N; while(!!VIDEOLAR[i].yatay!==!!VIDEOLAR[secili].yatay); return i }
const degis=()=>!VIDEOLAR[secili].dosya?tak(siradaki()):video.paused?oynat():video.pause() // örnekte ekrana basınca aynı cihazın sıradaki kaseti
function yenile(){
  const o=!video.paused, v=VIDEOLAR[secili]; govde.classList.toggle('oynuyor',o)
  $('#oynat').setAttribute('aria-label',o?'Duraklat':'Oynat'); ekran.setAttribute('aria-label',(!v.dosya?'Sıradaki kaset. Ekranda: ':o?'Duraklat: ':'Oynat: ')+v.ad+' '+v.kurgu)
}
function sure(){ const d=Number.isFinite(video.duration)?video.duration:0; ilerle.disabled=!d; ilerle.max=d||1; ilerle.value=video.currentTime; ilerle.style.setProperty('--p',(d?video.currentTime/d*100:0)+'%'); $('#sure').textContent=damga(video.currentTime) }
video.onplay=video.onpause=yenile; video.ontimeupdate=video.onloadedmetadata=sure
ilerle.oninput=()=>{ video.currentTime=+ilerle.value; sure() }
ekran.onclick=$('#oynat').onclick=degis
ekran.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); degis() } }

let parazit=0
function karincala(){
  parazit++; karinca.classList.add('acik')
  if(parazit===1) (function ciz(){ if(!parazit) return; const g=kc.createImageData(90,90); for(let p=0;p<g.data.length;p+=4){ const a=Math.random(); g.data[p]=40+a*205; g.data[p+1]=a*225; g.data[p+2]=50+a*200; g.data[p+3]=255 } kc.putImageData(g,0,0); setTimeout(ciz,45) })()
  let bitti=false
  return ()=>{ if(bitti) return; bitti=true; if(!--parazit) karinca.classList.remove('acik') }
}
// Yanda bekleyen öbür cihaz: basınca o türün ilk videosunu açar
const cihaz=$('#tv'), yedek=$('#yedek'), digeri=()=>VIDEOLAR.findIndex(v=>!!v.yatay!==!!VIDEOLAR[secili].yatay)
function yedekle(){
  const i=digeri(); yedek.hidden=i<0; if(i<0) return
  yedek.setAttribute('aria-label',VIDEOLAR[i].yatay?'Televizyona geç':'Telefona geç'); $('#yedek span').style.backgroundImage=`url(${onIzle(VIDEOLAR[i],i)})`
}
yedek.onclick=()=>tak(digeri())
// Tür değişirse cihaz rafın arkasına iner, öbürü çıkar. Kutu raftan kalkıp ekrana girer.
async function tak(i,kutu){
  const no=++istek, sade=sakin.matches; video.pause()
  if(govde.classList.contains('acik')){ rafAc(false); await bekle(sade?0:500); if(no!==istek) return }
  const degisim=!!VIDEOLAR[i].yatay!==!!VIDEOLAR[secili].yatay, a=kutu?.getBoundingClientRect(), uc=kutu?.cloneNode(true)
  let dur
  if(degisim){
    if(!sade){ await cihaz.animate([{transform:'none'},{transform:'translateY(112%)'}],{duration:260,easing:'cubic-bezier(.5,0,.9,.5)',fill:'forwards'}).finished; if(no!==istek) return }
    dur=karincala(); hazirla(i); cihaz.getAnimations().forEach(x=>x instanceof CSSTransition||x.cancel())
  }
  const b=ekran.getBoundingClientRect()
  if(degisim&&!sade) cihaz.animate([{transform:'translateY(112%)'},{transform:'none'}],{duration:460,easing:'cubic-bezier(.25,1.35,.45,1)'})
  if(uc&&!sade){
    Object.assign(uc.style,{position:'fixed',left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',zIndex:8,pointerEvents:'none',margin:0}); uc.setAttribute('aria-pressed',false); govde.append(uc)
    const dx=b.left+b.width/2-a.left-a.width/2, dy=b.top+b.height/2-a.top-a.height/2
    await uc.animate([{transform:'none'},{transform:`translate(${dx*.5}px,${dy*.75}px) rotate(-12deg) scale(1.5)`,offset:.6},{transform:`translate(${dx}px,${dy}px) scale(.5)`,opacity:.7}],{duration:480,easing:'cubic-bezier(.4,0,.5,1)'}).finished
    uc.remove(); if(no!==istek){ dur?.(); return }
  }
  dur??=karincala(); if(!degisim) hazirla(i)
  try{ await Promise.all([adres(VIDEOLAR[i]),bekle(sade?0:360)]) }catch{}
  dur(); if(no===istek) oynat()
}
$('#onceki').onclick=()=>tak((secili+N-1)%N); $('#sonraki').onclick=()=>tak((secili+1)%N)
video.onended=()=>{ yenile(); video.currentTime=0 }
$('#tam').onclick=()=>ekran.requestFullscreen?document.fullscreenElement?document.exitFullscreen():ekran.requestFullscreen():video.webkitEnterFullscreen?.()

// ---- Raf
const kap=$('#kutular'), kutular=VIDEOLAR.map((v,i)=>{
  const y=document.createElement('div'), b=document.createElement('button'), s=document.createElement('span')
  y.className='yuva'; b.className='kutu'+(v.yatay?' yatik':''); b.style.setProperty('--r',v.renk)
  s.append(Object.assign(document.createElement('b'),{textContent:v.ad}),Object.assign(document.createElement('small'),{textContent:v.kurgu})); b.setAttribute('aria-label',v.ad+' '+v.kurgu+' kasetini '+(v.yatay?'televizyonda':'telefonda')+' aç'); b.append(s); b.onclick=()=>tak(i,b); y.append(b); $(v.yatay?'#yataylar':'#dikeyler').append(y); return b
})
// Bölmelerin kalanı etiketsiz kasetlerle dolar, sonuncular yaslanır
for(const g of ['#dikeyler','#yataylar']) $(g).insertAdjacentHTML('beforeend','<div class="yuva sus" aria-hidden="true"><i></i></div>'.repeat(5))
function rafAc(ac){
  const hepsi=[...kap.querySelectorAll('.kutu')], ust=$('#raf').getBoundingClientRect().top, once=hepsi.map(k=>k.getBoundingClientRect())
  kap.scrollTop=0; govde.classList.toggle('acik',ac); $('#tumu').setAttribute('aria-expanded',ac); $('#tumu').textContent=ac?'Rafı kapat':'Tüm kasetler'
  if(sakin.matches) return
  // Raf yükselirken kutular eski yerlerinden büyüyerek yeni yerlerine gider
  const ust2=$('#raf').getBoundingClientRect().top
  hepsi.forEach((k,i)=>{ const a=once[i], b=k.getBoundingClientRect(); k.animate([{transformOrigin:'0 0',transform:`translate(${a.left-b.left}px,${(a.top-ust)-(b.top-ust2)}px) scale(${a.width/b.width},${a.height/b.height})`},{transformOrigin:'0 0',transform:'none'}],{duration:460,delay:i*18,fill:'backwards',easing:'cubic-bezier(.3,1.25,.5,1)'}) })
}
$('#tumu').onclick=()=>rafAc(!govde.classList.contains('acik'))
$('#tv').addEventListener('click',e=>{ if(govde.classList.contains('acik')){ e.stopPropagation(); e.preventDefault(); rafAc(false) } },true)
addEventListener('keydown',e=>{
  if(e.target.closest?.('button,input,[role=button]')||e.ctrlKey||e.metaKey||e.altKey||govde.classList.contains('acik')) return
  if(e.key===' '){ e.preventDefault(); degis() }
  if(e.key==='ArrowLeft') tak((secili+N-1)%N)
  if(e.key==='ArrowRight') tak((secili+1)%N)
})
addEventListener('keydown',e=>{ if(e.key==='Escape'&&govde.classList.contains('acik')){ rafAc(false); $('#tumu').focus() } })
hazirla(0)
Promise.allSettled(['190px Marker','62px Kalam'].map(f=>document.fonts.load(f))).then(()=>{ yaziHazir=true; video.poster=onIzle(VIDEOLAR[secili],secili); yedekle() })
