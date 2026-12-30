// Oyunu sitenin içinde açar. CD kabından fırlar, ortada döner, oyun hazır olunca ortasındaki delikten içeri dalınır. Dönüşte aynı yol geri.
let oyunK=null
const HALKA=['#f4ff36','#ff6a4d','#23edff','#300432'], DELIK=.11
function oyunAc(adres,gorsel,disk){
  if(oyunK) return; const kat=document.createElement('div'); kat.id='oyunkat'
  kat.innerHTML=HALKA.map(r=>`<i class="hal" style="background:${r}"></i>`).join('')+'<iframe title="Oyun" allow="autoplay; encrypted-media; fullscreen; clipboard-write"></iframe><canvas></canvas><div class="cd"><img alt=""></div><p role="status">Oda hazırlanıyor</p><button class="don" hidden>Siteye dön</button>'
  const o=oyunK={kat,disk,f:kat.querySelector('iframe'),c:kat.querySelector('canvas'),cd:kat.querySelector('.cd'),hal:[...kat.querySelectorAll('.hal')],img:kat.querySelector('img'),durum:'acil',cap:Math.min(innerWidth,innerHeight)*.74}
  o.img.src=gorsel; o.cd.style.width=o.cd.style.height=o.cap+'px'; document.body.append(kat); tekerY=yolda=null
  kat.querySelector('.don').onclick=()=>oyunKapat()
  history.pushState({oyun:1},'')
  const sure=sakin.matches?1:760, y=yer(o); if(disk) disk.style.visibility='hidden'
  o.cd.animate([{transform:y},{transform:'translate(0,-6vh) scale(1.06) rotate(300deg)',offset:.75},{transform:'none'}],{duration:sure,easing:'cubic-bezier(.3,.1,.25,1)'})
  halkalar(o,0,1,sure)
  o.don=o.cd.animate({rotate:['0deg','360deg']},{duration:900,iterations:Infinity}) // ekran kartında döner, oyun kurulurken takılmaz
  setTimeout(()=>{ if(oyunK!==o) return; document.documentElement.classList.add('oyunda'); window.oyunda=true; for(const b of B) pencere(b)?.akisGorunur?.(false); if(!ucBoyut()) return acilmadi(o,'Tarayıcın 3D görüntüyü kapatmış, oyun burada açılmıyor. Chrome, Safari ya da Firefox ile dene.'); o.f.src=adres; const t0=performance.now()
    const bak=()=>{ if(oyunK!==o||o.durum!=='acil') return; const w=oyunP(o); if(performance.now()-t0>1200) kat.querySelector('p').style.opacity=1; if(w?.OYUN?.hazir) dal(o); else { if(w?.oyunHata&&!o.gec){ o.gec=true; acilmadi(o,'Oyun bu tarayıcıda açılmadı. Başka bir tarayıcıyla dene.') } if(performance.now()-t0>20000&&!o.gec){ o.gec=true; acilmadi(o,'Oda hâlâ yükleniyor, internet yavaş olabilir.',true) } setTimeout(bak,60) } }; bak() },sure+30)
}
// Oyun açılamazsa ziyaretçi dönen CD'de kalmasın: sebebi yazar, çıkışı gösterir
const ucBoyut=()=>{ try{ const g=document.createElement('canvas').getContext('webgl2'); g?.getExtension('WEBGL_lose_context')?.loseContext(); return !!g }catch{ return false } }
function acilmadi(o,yazi,suruyor){ const p=o.kat.querySelector('p'), b=o.kat.querySelector('.don'); p.textContent=yazi; p.style.opacity=1; b.hidden=false; o.kat.classList.add('bekler'); if(!suruyor){ o.don?.pause(); b.focus() } }
const oyunP=o=>{ try{ return o.f.contentWindow }catch{ return null } }
function yer(o){ // CD'nin sayfadaki yeri, ekranın ortasına göre
  const w=o.disk?.ownerDocument.defaultView?.frameElement?.getBoundingClientRect(), r=o.disk?.getBoundingClientRect(); if(!w||!r?.width) return 'scale(.2)'
  return `translate(${w.left+r.left+r.width/2-innerWidth/2}px,${w.top+r.top+r.height/2-innerHeight/2}px) scale(${o.disk.offsetWidth/o.cap})` }
function halkalar(o,a,b,sure){ const s=Math.hypot(innerWidth,innerHeight)/100*1.05, n=o.hal.length
  o.hal.forEach((h,i)=>h.animate({scale:[a*s,b*s]},{duration:sure*.62,delay:sure*.38*(b?i:n-1-i)/(n-1),easing:b?'cubic-bezier(.5,0,.3,1)':'cubic-bezier(.6,0,.5,1)',fill:'both'})) }
// Delikten geçiş: v 0 CD ortada, 1 delik ekranı kaplar
function delik(o,v,aci){
  const c=o.c.getContext('2d'), d=Math.min(devicePixelRatio||1,1.5), G=innerWidth, Y=innerHeight; if(o.c.width!==Math.round(G*d)||o.c.height!==Math.round(Y*d)){ o.c.width=Math.round(G*d); o.c.height=Math.round(Y*d) }
  const son=Math.hypot(G,Y)/2/(o.cap*DELIK)*1.12, k=son**v, r=o.cap/2*k, h=o.cap*DELIK*k
  c.setTransform(d,0,0,d,0,0); c.clearRect(0,0,G,Y); c.translate(G/2,Y/2)
  if(h<Math.hypot(G,Y)/2){ c.save(); c.beginPath(); c.arc(0,0,r,0,7); c.arc(0,0,h,0,7,true); c.clip(); c.fillStyle='#fff2ff'; c.fillRect(-r,-r,r*2,r*2); c.rotate(aci); const q=r*.95; c.beginPath(); c.arc(0,0,q,0,7); c.clip(); if(o.img.complete&&o.img.naturalWidth) c.drawImage(o.img,-q,-q,q*2,q*2); c.fillStyle='#ffffff2e'; for(const a of [.4,3.5]){ c.beginPath(); c.moveTo(0,0); c.arc(0,0,r,a,a+.3); c.fill() } c.restore()
    const cember=(q,g,renk)=>{ c.beginPath(); c.arc(0,0,q,0,7); c.lineWidth=g; c.strokeStyle=renk; c.stroke() }, g=5*Math.min(4,k**.6); cember(r,g,'#1d0120'); cember(h+g*1.4,g*2.4,'#fff2ff'); cember(h,g,'#1d0120'); cember(h+g*2.7,g*.8,'#1d0120') }
  o.f.style.clipPath=v>=1?'':`circle(${h}px at 50% 50%)` }
function oynat(o,a,b,sure,bitince){ const t0=performance.now(), ac=o.aci||0; const f=()=>{ if(oyunK!==o) return; const p=Math.min(1,(performance.now()-t0)/sure), e=p<.5?4*p*p*p:1-(2-2*p)**3/2; o.aci=ac+p*(b?2.6:-2.6); delik(o,a+(b-a)*e,o.aci); p<1?requestAnimationFrame(f):bitince() }; f() }
function dal(o){
  o.durum='daliyor'; o.kat.querySelector('.don').hidden=true; o.kat.classList.remove('bekler'); o.kat.querySelector('p').style.opacity=0; o.aci=parseFloat(getComputedStyle(o.cd).rotate)*Math.PI/180||0; o.f.style.visibility='visible'
  delik(o,0,o.aci); o.cd.style.visibility='hidden'
  oynat(o,0,1,sakin.matches?1:1150,()=>{ o.durum='acik'; o.c.style.display='none'; o.hal.forEach(h=>h.style.visibility='hidden'); o.f.contentWindow.focus() })
}
function oyunKapat(gecmis=true){
  const o=oyunK; if(!o||o.durum==='kapaniyor'||o.durum==='daliyor') return; const acikti=o.durum==='acik'; o.durum='kapaniyor'; if(gecmis&&history.state?.oyun){ o.geri=true; history.back() }
  o.hal.forEach(h=>h.style.visibility=''); o.c.style.display=''; const sure=sakin.matches?1:620
  const don=()=>{ o.f.remove(); o.c.style.display='none'; o.cd.style.visibility=''; o.kat.querySelector('p').remove(); o.kat.querySelector('.don').remove(); o.kat.classList.remove('bekler'); document.documentElement.classList.remove('oyunda'); window.oyunda=false
    o.don?.cancel(); halkalar(o,1,0,sure); o.cd.animate([{transform:`rotate(${o.aci||0}rad)`},{transform:yer(o)+' rotate(-360deg)'}],{duration:sure,easing:'cubic-bezier(.5,0,.3,1)',fill:'forwards'}).onfinish=()=>{ if(o.disk) o.disk.style.visibility=''; o.kat.remove(); oyunK=null; pencere(o.disk?B[4]:B.at(-1))?.focus() } }
  acikti?oynat(o,1,0,sakin.matches?1:850,don):don()
}
// Odak dışarıda kalsa da tuşlar oyuna gitsin
for(const ad of ['keydown','keyup']) addEventListener(ad,e=>{ if(oyunK?.durum!=='acik') return; e.preventDefault(); const w=oyunP(oyunK); w.focus(); w.dispatchEvent(new w.KeyboardEvent(ad,{code:e.code,key:e.key,repeat:e.repeat,bubbles:true,cancelable:true})) },true)
addEventListener('popstate',()=>{ if(oyunK&&!oyunK.geri) oyunKapat(false) }) // telefonun geri tuşu da oyundan çıkarır
Object.assign(window,{oyunAc,oyunKapat})
