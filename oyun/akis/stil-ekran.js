// Karakter ve kaykay ekranı: seçilen her şey anında sahnedeki karakterde görünür
import {ALAN,SEKME,ilk,altCiz} from './stil.js'
const yap=(t,s,y)=>{ const e=document.createElement(t); if(s) e.className=s; if(y) e.textContent=y; return e }
export function stilEkrani({KAR,degisti,D,tuval}){
  const kok=document.documentElement, P=document.getElementById('stil'), ust=yap('div','sekme'), govde=yap('div','alan'), alt=yap('div','alt'), T={}; let sek=0; ust.setAttribute('role','tablist')
  const A=k=>ALAN.find(a=>a.k===k), uygula=()=>{ degisti(); ciz() }
  SEKME.forEach(([ad],i)=>{ const b=yap('button','',ad); b.setAttribute('role','tab'); b.onclick=()=>{ sek=i; govde.scrollTop=0; ciz() }; ust.append(b) })
  const resim=no=>T[no]??=(()=>{ const c=document.createElement('canvas'); c.width=120; c.height=256; const x=c.getContext('2d'); x.scale(.25,.25); altCiz(x,no); return c.toDataURL('image/webp',.85) })()
  function ciz(){ const odak=document.activeElement?.dataset?.id; [...ust.children].forEach((b,i)=>b.setAttribute('aria-selected',i===sek)); govde.replaceChildren(); D.stilSek=sek
    for(const k of SEKME[sek][1]){ const a=A(k); if(a.var&&!a.var(KAR)) continue; const g=yap('div','grup'), s=yap('div',a.renk?'renkler':a.resim?'resimler':'secler'), h=yap('div','ad',a.ad); h.id='ad-'+k; g.setAttribute('role','group'); g.setAttribute('aria-labelledby',h.id)
      a.sec.forEach((o,i)=>{ const ad=a.renk?o[0]:o, b=yap('button',a.renk&&!o[1]?'bos':'',a.renk?'':a.resim?'':ad); if(a.renk){ if(o[1]) b.style.background=o[1]; b.title=ad; b.setAttribute('aria-label',ad) } if(a.resim){ b.style.backgroundImage=`url(${resim(i)})`; b.append(yap('span','',ad)) } b.dataset.id=k+i; b.setAttribute('aria-pressed',KAR[k]===i); b.onclick=()=>{ KAR[k]=i; uygula() }; s.append(b) }); g.append(h,s); govde.append(g) }
    if(odak) govde.querySelector(`[data-id="${odak}"]`)?.focus({preventScroll:true}) }
  const dug=(y,f,s='')=>{ const b=yap('button',s,y); b.onclick=f; alt.append(b); return b }
  dug('Tamam',()=>ac(false),'ana'); dug('Karıştır',()=>{ for(const a of ALAN) KAR[a.k]=Math.floor(Math.random()*(a.k==='ten'?6:a.sec.length)); uygula() }); dug('Sıfırla',()=>{ Object.assign(KAR,ilk()); uygula() })
  P.append(ust,govde,alt)
  function ac(v,s=0){ kok.classList.toggle('stil',v); D.stil=v; D.stA=0; if(v){ sek=s; ciz(); ust.children[s].focus({preventScroll:true}) } else document.getElementById('stilAc').focus({preventScroll:true}) }
  document.getElementById('stilAc').onclick=()=>ac(true,1); document.getElementById('tahtaAc').onclick=()=>ac(true,0)
  let px=null; tuval.addEventListener('pointerdown',e=>{ if(D.stil){ px=e.clientX; tuval.setPointerCapture(e.pointerId) } }); tuval.addEventListener('pointermove',e=>{ if(px!==null){ D.stA-=(e.clientX-px)*.01; px=e.clientX } }); for(const o of ['pointerup','pointercancel']) tuval.addEventListener(o,()=>px=null)
  return ac
}
