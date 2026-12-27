// Bu sayfa index.html'deki uzun akışın içindeyse çalışır. Tek başına açılınca hiçbir şey yapmaz.
(()=>{
let ust; try{ ust=parent!==window&&parent.akis&&parent }catch{} if(!ust) return
window.gomulu=true; window.akis=y=>ust.akis.git(y)
document.documentElement.classList.add('gomulu')
const s=document.createElement('style')
s.textContent=`.gomulu body.works>header{visibility:hidden}.gomulu #grain,.gomulu .maskot,.gomulu .dukkan>img{display:none!important}
.gomulu main,.gomulu #sokak,.gomulu #tuval{touch-action:pan-y}.gomulu .dukkan,.gomulu .guide button{touch-action:pan-y}`
document.head.append(s)
// Bölüm ekranda değilken çizimi durdur
const raf=window.requestAnimationFrame.bind(window), caf=window.cancelAnimationFrame.bind(window), bekleyen=new Map; let acik=true, no=0
window.requestAnimationFrame=f=>{ if(acik) return raf(f); bekleyen.set(--no,f); return no }
window.cancelAnimationFrame=i=>{ i<0?bekleyen.delete(i):caf(i) }
window.akisGorunur=v=>{ if(v===acik) return; acik=v; if(v){ const l=[...bekleyen.values()]; bekleyen.clear(); l.forEach(raf) } else document.querySelectorAll('video').forEach(x=>x.pause()) }
addEventListener('wheel',e=>ust.akis.teker(e),{passive:false}); addEventListener('keydown',e=>ust.akis.tus(e)); addEventListener('touchstart',()=>ust.akis.parmak(true),{passive:true,capture:true}); for(const a of ['touchend','touchcancel']) addEventListener(a,()=>ust.akis.parmak(false),{passive:true,capture:true})
addEventListener('pointermove',e=>{ const r=frameElement.getBoundingClientRect(); ust.akis.fare(e.clientX+r.left,e.clientY+r.top,e.buttons,e.timeStamp) },{capture:true,passive:true})
})()
