// Marka eklemek için bu listeye kayıt ekle, sokağa yeni dükkân gelir.
//   {ad:'Marka adı', r:'#ana renk', k:'#koyu renk', a:'#açık renk', not:'Kısa açıklama',
//    logo:'assets/kimlik/marka/logo.svg', isler:['assets/kimlik/marka/1.jpg', ...]}
// Logo saydam zeminli SVG ya da PNG olmalı, koyu tabelanın üstünde görünecek renkte.
// Aşağıdakiler örnek (sekil: çizilmiş uydurma logo), gerçek işler gelince silinecek.
const MARKALAR=[
  {ad:'Marka 1',r:'#ff6a4d',k:'#4a1208',a:'#ffe9df',sekil:'<path d="M54 0a46 50 0 0 1 0 100z"/><path d="M44 16a36 34 0 0 0 0 68z"/>'},
  {ad:'Marka 2',r:'#0566ff',k:'#06204d',a:'#e2f3ff',sekil:'<path d="M48 48H0A48 48 0 0 1 48 0zM52 48V0a48 48 0 0 1 48 48zM48 52v48A48 48 0 0 1 0 52zM52 52h48a48 48 0 0 1-48 48z"/>'},
  {ad:'Marka 3',r:'#17935a',k:'#06331f',a:'#eafbd8',sekil:'<path d="M0 100 24 0h20L20 100zM30 100 54 0h20L50 100zM60 100 84 0h16v28L80 100z"/>'},
]
const $=(s,k=document)=>k.querySelector(s), M='#1d0120'
const sakin=matchMedia('(prefers-reduced-motion: reduce)')
const L=(b,f,x,y,s)=>b.logo?`<image href="${b.logo}" x="${x}" y="${y}" width="${s}" height="${s}"/>`:`<g transform="translate(${x} ${y}) scale(${s/100})" fill="${f}">${b.sekil}</g>`
const logo=b=>`<svg viewBox="0 0 100 100" aria-hidden="true">${b.logo?`<image href="${b.logo}" width="100" height="100"/>`:b.sekil}</svg>`
const kutu=(w,h,ic)=>`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><g stroke-linejoin="round">${ic}</g></svg>`
const cizgi=(x,y,w,c)=>`<rect x="${x}" y="${y}" width="${w}" height="7" rx="3" fill="${c}"/>`
const PARCA={
  antet:b=>kutu(330,450,`<rect width="330" height="450" rx="4" fill="#fffaff" stroke="${M}" stroke-width="6"/>${L(b,b.r,32,34,52)}${cizgi(214,40,84,b.k)}${cizgi(234,56,64,b.k)}${[0,1,2,3,4,5,6,7].map(i=>cizgi(32,146+i*24,[266,250,260,170,0,264,240,130][i],'#cdbfd0')).join('')}<path d="M3 404h324v43H3z" fill="${b.r}"/>`),
  zarf:b=>kutu(370,200,`<rect width="370" height="200" rx="5" fill="${b.a}" stroke="${M}" stroke-width="6"/><path d="M3 3 185 112 367 3z" fill="${b.r}" stroke="${M}" stroke-width="6"/>${L(b,b.a,164,18,42)}${cizgi(230,150,104,b.k)}${cizgi(230,166,72,b.k)}`),
  kartOn:b=>kutu(270,160,`<rect width="270" height="160" rx="9" fill="${b.r}" stroke="${M}" stroke-width="6"/>${L(b,b.a,95,40,80)}`),
  kartArka:b=>kutu(270,160,`<rect width="270" height="160" rx="9" fill="${b.a}" stroke="${M}" stroke-width="6"/>${L(b,b.r,24,24,44)}<text x="24" y="112" font-size="25" fill="${b.k}">${b.ad}</text>${cizgi(24,126,90,b.k)}`),
  canta:b=>kutu(230,310,`<path d="M72 82V52a43 43 0 0 1 86 0v30" fill="none" stroke="${M}" stroke-width="12"/><path d="M4 74h222l-10 232H14z" fill="${b.r}" stroke="${M}" stroke-width="6"/><path d="M196 77h27l-10 226h-27z" fill="${b.k}" opacity=".28"/>${L(b,b.a,62,132,100)}`),
  bardak:b=>kutu(170,240,`<path d="M14 40h142l-18 196H32z" fill="#fffaff" stroke="${M}" stroke-width="6"/><path d="M20 98h130l-8 86H28z" fill="${b.r}" stroke="${M}" stroke-width="6"/><path d="M6 40 18 6h134l12 34z" fill="${b.k}" stroke="${M}" stroke-width="6"/>${L(b,b.a,58,114,54)}`),
}
// tür, x%, y%, genişlik, açı
const YER={
  vitrin:[['antet',22,46,330,-7],['canta',54,30,230,5],['bardak',85,28,170,-4],['zarf',56,78,370,6],['kartArka',84,64,270,-9],['kartOn',88,86,270,7]],
  dar:[['antet',28,36,330,-7],['canta',76,24,230,6],['bardak',84,60,170,-6],['zarf',34,79,370,5],['kartArka',62,50,270,-10],['kartOn',76,88,270,8]],
}
const dar=()=>innerWidth<innerHeight
function diz(kap,b){
  kap.classList.toggle('gercek',!!b.isler?.length); kap.scrollTop=0
  if(b.isler?.length){
    kap.replaceChildren(...b.isler.map((s,i)=>{ const x=document.createElement('button'), g=new Image; g.src=s; g.alt=`${b.ad}, görsel ${i+1}`; x.append(g); x.onclick=()=>buyut(g,x); return x })); return
  }
  kap.innerHTML=(dar()?YER.dar:YER.vitrin).map(([t,x,y,w,d])=>`<div class="p" style="--x:${x}%;--y:${y}%;--w:${w};--d:${d}deg">${PARCA[t](b)}</div>`).join('')
  if(!sakin.matches) [...kap.children].forEach((p,i)=>p.animate([{transform:'translateY(90dvh) rotate(30deg)'},{transform:'none'}],{duration:620,delay:i*55,fill:'backwards',easing:'cubic-bezier(.25,1.25,.45,1)'}))
}
const boya=(e,b)=>{ e.style.setProperty('--r',b.r); e.style.setProperty('--k',b.k); e.style.setProperty('--a',b.a) }
const renkler=b=>`<div class="renkler">${[b.r,b.k,b.a].map(c=>`<i style="background:${c}"></i>`).join('')}</div>`

// ---- 1. Sokak
const ic=(t,b,x,y,w)=>PARCA[t](b).replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" `).replace(/viewBox="0 0 (\d+) (\d+)"/,(m,a,c)=>`${m} height="${w*c/a}"`)
function dukkan(b,i){
  const s=`stroke="${M}" stroke-width="6"`, ust=['','<path d="M130 42 210 2l80 40z" fill="'+b.k+'" '+s+'/>',''][i%3]
  return kutu(420,640,`${ust}<rect x="12" y="66" width="396" height="571" fill="${b.a}" ${s}/><rect x="2" y="40" width="416" height="34" rx="5" fill="${b.r}" ${s}/>
<rect x="38" y="98" width="344" height="100" rx="10" fill="${b.k}" ${s}/>${L(b,b.a,62,116,64)}<text x="146" y="166" font-size="50" ${b.ad.length>8?'textLength="222" lengthAdjust="spacingAndGlyphs"':''} fill="${b.a}">${b.ad}</text>
<rect x="38" y="300" width="222" height="262" fill="#ffe98a" ${s}/>${ic('canta',b,58,366,118)}${ic('bardak',b,180,432,64)}<path d="M41 525h216v34H41z" fill="${b.r}" ${s}/><path d="M66 306 44 420M110 306 60 520" stroke="#fff" stroke-width="9" opacity=".6"/>
<rect x="284" y="300" width="98" height="334" fill="${b.r}" ${s}/><rect x="300" y="336" width="66" height="150" rx="6" fill="#ffe98a" ${s}/><circle cx="302" cy="522" r="8" fill="${M}"/>
<g transform="rotate(-5 333 400)"><rect x="306" y="384" width="54" height="30" rx="5" fill="#fff" stroke="${M}" stroke-width="4"/><text x="333" y="406" font-size="18" text-anchor="middle" fill="${M}">Açık</text></g>
<path d="M12 596h252v41H12z" fill="${b.k}" ${s}/>
${[...Array(8)].map((_,j)=>`<path d="M${j*52+2} 216h52v64a26 24 0 0 1-52 0z" fill="${j%2?'#fffaff':b.r}" ${s}/>`).join('')}`)
}
const kiralik=kutu(420,640,`<g fill="none" stroke="#a873bb" stroke-width="6"><rect x="12" y="66" width="396" height="571" stroke-dasharray="20 14"/><rect x="2" y="40" width="416" height="34" rx="5"/><rect x="38" y="300" width="222" height="262"/><rect x="284" y="300" width="98" height="334"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M38 ${334+i*34}h222"/>`).join('')}</g><g transform="rotate(-6 210 170)"><rect x="70" y="116" width="280" height="100" rx="8" fill="#f4ff36" stroke="${M}" stroke-width="6"/><text x="210" y="184" font-size="58" text-anchor="middle" fill="#300432">Kiralık</text></g>`)
const yol=$('.yol'), sokak=$('#sokak'), vitrin=$('#vitrin'); let acan
MARKALAR.forEach((b,i)=>{ const d=document.createElement('button'); d.className='dukkan'; d.setAttribute('aria-label',b.ad+' dükkânına gir'); d.innerHTML=(i===(dar()?0:2)?'<img src="assets/projeksiyon.webp" alt="">':'')+dukkan(b,i); d.onclick=()=>{ if(!surdu) gir(b,d) }; d.onfocus=()=>{ if(d.matches(':focus-visible')) hedef=innerWidth/2-d.offsetLeft-d.offsetWidth/2 }; yol.append(d) })
yol.insertAdjacentHTML('beforeend',`<div class="dukkan">${kiralik}</div>`)
const pencere=d=>{ const r=d.getBoundingClientRect(); return `inset(${r.top+r.height*.47}px ${innerWidth-r.left-r.width*.62}px ${innerHeight-r.top-r.height*.88}px ${r.left+r.width*.09}px round 6px)` }
function gir(b,d){
  acan=d; boya(vitrin,b); vitrin.setAttribute('aria-label',b.ad); $('.tanit').innerHTML=`${logo(b)}<h2>${b.ad}</h2><p>${b.not||(b.sekil?'Örnek marka':'')}</p>${renkler(b)}`
  vitrin.hidden=false; diz($('.sergi'),b); $('.kapat').focus({preventScroll:true})
  if(!sakin.matches) vitrin.animate([{clipPath:pencere(d)},{clipPath:'inset(0px 0px 0px 0px round 0px)'}],{duration:480,easing:'cubic-bezier(.6,0,.2,1)'})
}
async function cik(){
  if(vitrin.hidden||vitrin.dataset.cikiyor) return; vitrin.dataset.cikiyor=1
  if(!sakin.matches) await Promise.race([new Promise(r=>setTimeout(r,450)),vitrin.animate([{clipPath:'inset(0px 0px 0px 0px round 0px)'},{clipPath:pencere(acan)}],{duration:380,easing:'cubic-bezier(.6,0,.2,1)'}).finished])
  vitrin.hidden=true; delete vitrin.dataset.cikiyor; acan.focus({preventScroll:true})
}
const buyuk=$('.buyuk'); let basilan
function buyut(g,x){ basilan=x; $('img',buyuk).src=g.src; $('img',buyuk).alt=g.alt; buyuk.hidden=false; buyuk.focus() }
buyuk.onclick=()=>{ buyuk.hidden=true; basilan?.focus() }
$('.kapat').onclick=cik
addEventListener('keydown',e=>{
  if(e.key==='Escape') buyuk.hidden?cik():buyuk.onclick()
  if(vitrin.hidden&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){ hedef=null; hiz+=e.key==='ArrowLeft'?26:-26 }
  if(e.key==='Tab'&&!vitrin.hidden){ const l=buyuk.hidden?[$('.kapat'),...vitrin.querySelectorAll('.sergi button')]:[buyuk]; e.preventDefault(); l.at((l.indexOf(document.activeElement)+(e.shiftKey?-1:1))%l.length).focus() }
})
let kay=0, hiz=0, hedef=null, tut=null, surdu=false
sokak.onpointerdown=e=>{ tut={bas:e.clientX,son:e.clientX}; surdu=false; hedef=null }
sokak.addEventListener('wheel',e=>{ if(window.gomulu&&Math.abs(e.deltaY)>=Math.abs(e.deltaX)) return; e.preventDefault(); hedef=null; hiz-=(e.deltaX+e.deltaY)*.06 },{passive:false})

addEventListener('pointermove',e=>{ if(!tut||!e.buttons) return; const d=e.clientX-tut.son; if(Math.abs(e.clientX-tut.bas)>6) surdu=true; if(surdu){ kay+=d; hiz=d } tut.son=e.clientX })
addEventListener('pointerup',()=>{ tut=null }); addEventListener('pointercancel',()=>{ tut=null })
function kare(){
  requestAnimationFrame(kare); if(!vitrin.hidden) return
  const sinir=Math.min(0,innerWidth-yol.scrollWidth)
  if(!tut){ if(hedef!=null) kay+=(hedef-kay)*.12; else { kay+=hiz; hiz*=.93 } const s=Math.max(sinir,Math.min(0,kay)); kay+=(s-kay)*.16 }
  yol.style.transform=`translateX(${kay}px)`
}
requestAnimationFrame(kare)
