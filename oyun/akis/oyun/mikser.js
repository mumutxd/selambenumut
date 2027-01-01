// Mikser: solda dönen plak (dokun: durdur, sürdür), ortada çalan klip, sağda dört sürgü. Işıklar gerçek ses düzeyini okur (YouTube'un düzeyi okunamaz, onun ışığı sürgüyü gösterir).
import {muzik,muzikSes,muzikDegis,muzikBilgi} from './muzik.js?v=5'
const KANAL=['muzik','kayma','efekt','ortam'], BAS={muzik:60,kayma:80,efekt:80,ortam:70}, ISIK=8
export function mikserKur({$,kok,ses,sustur,susuk}){
  const V={...BAS}; try{ const k=JSON.parse(localStorage.getItem('akis-mikser'))||{}; for(const a of KANAL) if(k[a]>=0&&k[a]<=100) V[a]=+k[a] }catch{}
  const kutu=$('mikser'), kol={}, isik={}; let acik=false, son=-1, top=0
  for(const a of KANAL){ const r=kol[a]=$('mk_'+a), m=isik[a]=r.parentNode.querySelector('.led'); for(let i=0;i<ISIK;i++) m.append(document.createElement('i')); r.value=V[a]
    r.oninput=()=>{ V[a]=+r.value; uygula(a); try{ localStorage.setItem('akis-mikser',JSON.stringify(V)) }catch{} }; r.onpointerup=()=>r.blur() }
  const uygula=a=>{ kol[a].style.setProperty('--v',V[a]/100); a==='muzik'?muzikSes(V[a]):ses()?.seviye(a,(V[a]/BAS[a])**1.6) }
  const hepsi=()=>KANAL.forEach(uygula); hepsi()
  const ac=(v=!acik)=>{ acik=v; kok.classList.toggle('mikserli',v); $('sesTus').setAttribute('aria-expanded',String(v)); son=-1 }
  $('sesTus').onclick=e=>{ e.currentTarget.blur(); ac() }; $('mkKapat').onclick=()=>ac(false); $('mkSus').onclick=e=>{ sustur(); e.currentTarget.blur() }; $('plak').onclick=e=>{ muzikDegis(); e.currentTarget.blur() }
  const sn=x=>(x/60|0)+':'+String(x%60|0).padStart(2,'0')
  return {ac,hepsi,acik:()=>acik,V,kare(t){ if(!acik||t-top<.05) return; top=t; const S=ses(), sus=susuk()
    for(const a of KANAL){ const d=sus?0:a==='muzik'?(muzik.calar?V.muzik/100:0):S?min1(S.duzey(a)*2.2):0, n=Math.round(d*ISIK), L=isik[a].children; if(L.n!==n){ L.n=n; for(let i=0;i<ISIK;i++) L[i].classList.toggle('yan',i<n) } }
    if(t-son<.4&&son>=0) return; son=t; const b=muzikBilgi(), y=$('mkAd'), ad=b.ad||(b.calar?'…':'Müzik durdu'); if(y.textContent!==ad){ y.textContent=ad; y.classList.remove('kay'); void y.offsetWidth; const f=y.scrollWidth-y.parentNode.clientWidth; y.style.setProperty('--f',-Math.max(0,f)+'px'); if(f>4) y.classList.add('kay') }
    $('mkSure').textContent=b.uz?sn(b.an)+' / '+sn(b.uz):''; kutu.style.setProperty('--ig',b.calar?18+22*(b.uz?b.an/b.uz:0)+'deg':'0deg'); $('plak').setAttribute('aria-label',b.calar?'Müziği durdur':'Müziği çal') }}
}
const min1=x=>Math.min(1,x)
