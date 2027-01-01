// Karakter ve kaykay ekranı: her seçenek senin karakterinin üstünde küçük bir 3B resim olarak durur, seçilen anında sahnede görünür
import * as T from 'three'
import {adamYap,kisiBek} from './oyuncak.js?v=13'
import {ALAN,SEKME,HAZIR,PAL,ilk,duzelt,altCiz,resimBek,kodla,coz} from './stil.js'
const yap=(t,s,y)=>{ const e=document.createElement(t); if(s) e.className=s; if(y) e.textContent=y; return e }, {sin,cos,PI,floor,random}=Math
const S=168, V=(x,y,z)=>new T.Vector3(x,y,z), A=k=>ALAN.find(a=>a.k===k)
// küçük resim kamerası: [kemik, yükseklik, uzaklık, yön, eğim]; ek: o seçenek daha iyi görünsün diye geçici ayarlar
const KAF=['kafa',.3,3.2,.4,.06], YAK=['kafa',.28,2.05,.3,.03], KAM={kisi:['gogus',.1,8.6,.45,.06],takim:['gogus',.1,8.6,.45,.06],sac:['kafa',.36,3.7,.75,.12],kupe:['kafa',.14,1.9,1.15,0],kulak:['kafa',.25,2.7,.6,0],bas:['kafa',.46,3.7,.5,.1],kafa:['gogus',.2,7.2,.4,.05],goz:YAK,bak:YAK,kirpik:['kafa',.3,1.7,.3,0],agiz:['kafa',.14,1.8,.25,-.02],burun:['kafa',.22,1.9,.75,0],kas:['kafa',.36,1.9,.3,.02],biyik:['kafa',.16,1.9,.3,0],sakal:['kafa',.1,2.4,.45,0],leke:YAK,ust:['gogus',0,4.6,.35,.05],baski:['gogus',-.05,3.4,.12,0],kolye:['gogus',.16,3.2,.2,.1],alt:['kok',-.34,5.4,.45,.04],altD:['kok',-.34,4.2,.35,0],bilek:['elL',0,2.3,.9,.1],canta:['gogus',0,5.6,PI-.6,.08],tahta:['tahta',0,5.2,0,0]}
const EK={bak:{goz:0},kirpik:{goz:0},kas:{goz:0,sac:7,bas:0},burun:{goz:0,biyik:0},agiz:{biyik:0,sakal:0},kulak:{sac:7,bas:0,goz:0,kupe:0},leke:{goz:0},sac:{bas:0},baski:{canta:0,kolye:0,sakal:0},kolye:{sakal:0},bilek:{},kupe:{sac:8,bas:0}}
// seçince büyük karakter nereden görünsün
const BAK={kafa:'tum',ust:'govde',ustR:'govde',baski:'govde',kolye:'govde',alt:'bacak',altR:'bacak',altD:'bacak',ayakR:'ayak',taban:'ayak',corap:'ayak',canta:'sirt',cantaR:'sirt',bilek:'govde',eldiven:'govde'}, SBAK=['tum','tum','tahta']
// uyumlu karışım için renk takımları: üst, alt, vurgu, küçük vurgu
const TAKIM=[[11,13,3,2],[7,1,2,3],[0,12,8,4],[9,13,10,1],[4,6,2,1],[3,0,13,2],[5,6,9,1],[2,7,3,1],[8,0,4,1],[10,11,13,9],[1,0,3,2],[6,5,8,2],[13,11,9,3],[12,7,10,1]]
export function stilEkrani({KAR,degisti,D,tuval,ciz:R,kam:AK}){
  const kok=document.documentElement, P=document.getElementById('stil'), ust=yap('div','sekme'), govde=yap('div','alan'), alt=yap('div','alt'), T0={}; let sek=1, son=-1, gecmis=[], bekle=[], B=null, sah=null, k3=null, tikli=false
  const SEK=[['',null],...SEKME] /* 0 boş durur, sayfalar 1'den başlar */, acik=new Set(), hepsi=i=>[...SEK[i][1],...SEK[i][2]], sade=()=>SEK[sek][1]?acik.has(sek)?hepsi(sek):SEK[sek][1]:[]; ust.setAttribute('role','tablist')
  const oku=()=>{ try{ return JSON.parse(localStorage.getItem('akis-dolap'))||[] }catch{ return [] } }, DOL=oku().filter(Array.isArray).slice(0,12), sakla=()=>{ try{ localStorage.setItem('akis-dolap',JSON.stringify(DOL)) }catch{} }
  const once=()=>{ gecmis.push({...KAR}); if(gecmis.length>60) gecmis.shift() }, uygula=(k,yeni)=>{ degisti(); if(k) D.stilBak=BAK[k]||SBAK[sek]; yeni?ciz():tazele() }, sec=(o,k)=>{ if(Object.keys(o).every(a=>KAR[a]===o[a])) return; once(); const v=JSON.stringify(gorunur()); Object.assign(KAR,o); uygula(k,v!==JSON.stringify(gorunur())) }
  const gorunur=()=>sade().filter(k=>{ const a=A(k); return !a.var||a.var(KAR) })
  SEK.forEach(([ad],i)=>{ const b=yap('button','',ad); b.setAttribute('role','tab'); b.hidden=!i; b.onclick=()=>{ sek=i; govde.scrollTop=0; D.stA=0; D.stilBak=SBAK[i]; ciz() }; ust.append(b) })
  ust.onkeydown=e=>{ const y=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0; if(!y) return; e.preventDefault(); e.stopPropagation(); ust.children[1+(sek-1+y+SEK.length-1)%(SEK.length-1)].click(); ust.children[sek].focus({preventScroll:true}) }
  // ---- Küçük resimler: oyunun kendi çizicisiyle, ana kareden hemen önce köşeye çizilip kopyalanır
  function kur(){ B=adamYap(); sah=new T.Scene(); sah.background=new T.Color('#e3cdf3'); sah.add(B.kok); B.golge.removeFromParent(); sah.add(new T.HemisphereLight('#fff6ec','#a98fc4',1.35)); const g=new T.DirectionalLight('#ffffff',3); g.position.set(3,5,6); sah.add(g); k3=new T.PerspectiveCamera(22,1,.1,60)
    B.poz({kalca:V(0,1.24,0),ayaklar:[V(.24,0,.04),V(-.24,0,-.02)],eller:[V(.78,1.02,.12),V(-.78,1.02,.12)],don:0,bas:0,ayakD:[.28,-.28]}); B.kok.updateMatrixWorld(true) }
  function resimle(q){ const [K,bk]=q.bul(); B.gor(K); const t=bk[0]==='tahta'; B.ic.visible=!t; B.tahta.visible=t; const C=V(0,bk[1],0), F=V(sin(bk[3])*cos(bk[4]),sin(bk[4]),cos(bk[3])*cos(bk[4]))
    if(t){ B.tahta.rotation.set(-PI/2,0,PI,'YXZ'); B.tahta.rotation.set(0,0,0); B.tahta.position.set(0,0,0); C.set(0,.3,0); F.set(-.82,-.62,.25).normalize(); k3.up.set(.2,.3,1) } else { const k=B.KE[bk[0]], m=new T.Vector3(); k.getWorldPosition(m); C.add(m); k3.up.set(0,1,0) }
    k3.position.copy(C).addScaledVector(F,bk[2]); k3.lookAt(C); k3.updateMatrixWorld(); B.kok.updateMatrixWorld(true); R.setViewport(0,0,S/R.getPixelRatio(),S/R.getPixelRatio()); R.setScissor(0,0,S/R.getPixelRatio(),S/R.getPixelRatio()); R.render(sah,k3); const x=q.c.getContext('2d'); x.drawImage(R.domElement,0,R.domElement.height-S,S,S,0,0,S,S); q.c.classList.add('dolu') }
  function adim(){ if(!D.stil||!bekle.length) return; if(!B) kur(); const g=govde.getBoundingClientRect(), gor=[]; for(const q of bekle){ const r=q.c.getBoundingClientRect(); if(r.bottom>g.top-60&&r.top<g.bottom+60) gor.push(q); if(gor.length>=4) break } if(!gor.length) return
    const w=innerWidth,h=innerHeight, t0=performance.now(); R.setScissorTest(true); for(const q of gor){ resimle(q); bekle.splice(bekle.indexOf(q),1); if(performance.now()-t0>14) break } R.setScissorTest(false); R.setViewport(0,0,w,h) }
  const kare=(b,bul)=>{ const c=yap('canvas'); c.width=c.height=S; c.setAttribute('aria-hidden','true'); b.prepend(c); b.classList.add('uc'); const q={c,bul}; Q.push(q); bekle.push(q) }
  let Q=[]
  const deste=no=>T0[no]??=(()=>{ const c=document.createElement('canvas'); c.width=120; c.height=256; const x=c.getContext('2d'); x.scale(.25,.25); altCiz(x,no); return c.toDataURL('image/webp',.85) })()
  resimBek(no=>{ delete T0[no]; if(D.stil){ for(const b of govde.querySelectorAll('.resimler button')) if(b.dataset.id==='desen'+no) b.style.backgroundImage=`url(${deste(no)})`; if(KAR.desen===no) bekle=Q.slice() } })
  kisiBek(()=>{ if(D.stil) bekle=Q.slice() })
  // yalnız işaretler ve küçük resimler yenilenir; düğmeler yerinde kalır
  function tazele(){ for(const b of govde.querySelectorAll('[data-k]')) b.setAttribute('aria-pressed',KAR[b.dataset.k]===+b.dataset.i); for(const b of govde.querySelectorAll('[data-ozet]')) b.textContent=ozet(b.dataset.ozet); if(sek) bekle=Q.slice(); geri.disabled=!gecmis.length }
  const ozet=k=>{ const o=A(k).sec[KAR[k]]; return Array.isArray(o)?o[0]:o }
  function hazirCiz(){ const g=(ad,ac)=>{ const e=yap('div','grup'), h=yap('div','ad'); h.append(yap('b','',ad)); if(ac) h.append(yap('span','',ac)); const s=yap('div','secler genis'); e.append(h,s); govde.append(e); return s }
    const d=g('Dolabım',''), y=yap('button','ekle','Bu tipi sakla'); y.dataset.id='sakla'; y.onclick=()=>{ DOL.unshift(kodla(KAR)); DOL.length=Math.min(DOL.length,12); sakla(); ciz() }; d.append(y)
    DOL.forEach((k,i)=>{ const w=yap('div','kayit'), b=yap('button','','Tip '+(DOL.length-i)), s=yap('button','sil','×'), K=coz(...k); b.dataset.id='dolap'+i; b.onclick=()=>sec(K); s.setAttribute('aria-label',`Tip ${DOL.length-i} kaydını sil`); s.onclick=()=>{ DOL.splice(i,1); sakla(); ciz() }; kare(b,()=>[K,['govde',.22,7.6,.45,.05]]); w.append(b,s); d.append(w) })
    const s=g('Hazır tipler'); HAZIR.forEach(([ad,o],i)=>{ const b=yap('button','',ad), K=duzelt({...ilk(),...o}); b.dataset.id='hazir'+i; b.onclick=()=>sec(K); kare(b,()=>[K,['govde',.22,7.6,.45,.05]]); s.append(b) }) }
  function ciz(){ const odak=document.activeElement?.dataset?.id, y=govde.scrollTop; [...ust.children].forEach((b,i)=>{ b.setAttribute('aria-selected',i===sek); b.tabIndex=i===sek?0:-1 }); govde.replaceChildren(); Q=[]; bekle=[]; D.stilSek=sek
    if(!sek) hazirCiz(); else for(const k of gorunur()){ const a=A(k), g=yap('div','grup'), kup=KAM[k]&&!a.renk&&!a.resim, s=yap('div',a.renk?'renkler':a.resim?'resimler':kup?'secler':'secler yazili'), h=yap('div','ad'), o=yap('span','',ozet(k)); h.append(yap('b','',a.ad),o); o.dataset.ozet=k; h.id='ad-'+k; g.setAttribute('role','group'); g.setAttribute('aria-labelledby',h.id)
      a.sec.forEach((o,i)=>{ const ad=a.renk||a.takim?o[0]:o, b=yap('button',a.renk&&!o[1]?'bos':'',a.renk||a.resim||kup?'':ad); if(kup){ b.title=ad; b.setAttribute('aria-label',ad) } if(a.renk){ if(o[1]) b.style.setProperty('--r',o[1]); b.title=ad; b.setAttribute('aria-label',ad) } if(a.resim){ b.style.backgroundImage=`url(${deste(i)})`; b.title=ad; b.setAttribute('aria-label',ad) } if(kup) kare(b,()=>[{...KAR,...EK[k],[k]:i},k==='baski'&&i===2?['gogus',-.05,3.4,PI-.15,0]:KAM[k]]); b.dataset.id=k+i; b.dataset.k=k; b.dataset.i=i; b.setAttribute('aria-pressed',KAR[k]===i); b.onclick=()=>sec({[k]:i},k); s.append(b) }); g.append(h,s); govde.append(g)
    }
    if(sek&&SEK[sek][2].length){ const v=acik.has(sek), b=yap('button','daha',v?'Daha az':'Daha fazla'); b.dataset.id='daha'; b.setAttribute('aria-expanded',v); b.onclick=()=>{ v?acik.delete(sek):acik.add(sek); ciz() }; govde.append(b) }
    geri.disabled=!gecmis.length; if(son===sek) govde.scrollTop=y; son=sek; if(odak) P.querySelector(`[data-id="${odak}"]`)?.focus({preventScroll:true}) }
  const rs=n=>floor(random()*n), al=(...l)=>l[rs(l.length)]
  // rastgele: sayfadaysa yalnız o sayfa, Hazır sayfasında baştan sona yeni tip. Renkler uyumlu takımlardan gelir
  function karistir(){ const o={}, h=sek?hepsi(sek):ALAN.map(a=>a.k), t=TAKIM[rs(TAKIM.length)], bos=.55; for(const k of h){ const a=A(k), n=a.sec.length; o[k]=k==='ten'?rs(random()<.12?8:6):a.sec[0]==='Yok'&&!a.renk&&random()<bos?0:a.sec[0]?.[1]===null?(random()<.6?0:1+t[2+rs(2)]):rs(n) }
    const R0={ustR:t[0],altR:t[1],basR:al(t[0],t[2]),basR2:t[3],ayakR:al(1,t[2],t[0]),taban:al(1,1,t[3]),cantaR:t[2],teker:t[2],zimpara:al(0,0,0,t[1]),gozR:al(0,0,t[2]),sacR:al(0,0,0,11,11,13,12,t[2])}; for(const k in R0) if(k in o) o[k]=R0[k]; if('leke' in o&&random()<.4) o.leke=0; if('kafa' in o&&random()<.6) o.kafa=0; sec(o) }
  const dug=(y,f,s='')=>{ const b=yap('button',s,y); b.onclick=f; alt.append(b); return b }
  dug('Tamam',()=>ac(false),'ana'); dug('Karıştır',karistir); const geri=dug('Geri al',()=>{ const o=gecmis.pop(); if(o){ Object.assign(KAR,o); uygula(null,true) } }); dug('Sıfırla',()=>{ once(); const o=ilk(); for(const k of sek?hepsi(sek):ALAN.map(a=>a.k)) KAR[k]=o[k]; uygula(null,true) })
  P.append(ust,govde,alt)
  function ac(v,s=0){ kok.classList.toggle('stil',v); D.stil=v; D.stA=0; if(v){ sek=s; son=-1; D.stilBak=SBAK[s]; ciz(); ust.children[s].focus({preventScroll:true}) } else document.getElementById('stilAc').focus({preventScroll:true}) }
  P.addEventListener('keydown',e=>{ if(e.key==='Escape') ac(false); if((e.ctrlKey||e.metaKey)&&e.key==='z'){ e.preventDefault(); geri.click() } })
  document.getElementById('stilAc').onclick=()=>ac(true,1); document.getElementById('tahtaAc').onclick=()=>ac(true,SEK.length-1)
  let px=null; tuval.addEventListener('pointerdown',e=>{ if(D.stil){ px=e.clientX; tuval.setPointerCapture(e.pointerId) } }); tuval.addEventListener('pointermove',e=>{ if(px!==null){ D.stA-=(e.clientX-px)*.01; px=e.clientX } }); for(const o of ['pointerup','pointercancel']) tuval.addEventListener(o,()=>px=null)
  return {ac,adim,bitti:()=>!bekle.length,kar:karistir}
}
