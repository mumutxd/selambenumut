// Windows'ta "Animasyon efektleri" çoğu bilgisayarda hız için kapatılır ve tarayıcı bunu "hareketi azalt" diye bildirir.
// Site baştan sona animasyon olduğu için Windows'ta bu ayar dikkate alınmaz. iPhone, Mac ve Android'de "Hareketi Azalt" açıksa site yine sakin kalır.
(()=>{
const asil=window.matchMedia.bind(window), AZ=/prefers-reduced-motion:\s*reduce/
if(!/Windows/.test(navigator.userAgent)||!asil('(prefers-reduced-motion: reduce)').matches) return
window.tekerYumusat=true // o ayarda Chrome tekerleği de basamak basamak atlatır, akis.js yumuşatır
window.matchMedia=s=>AZ.test(s)?{matches:false,media:s,onchange:null,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}}:asil(s)
const sil=()=>{ for(const y of document.styleSheets) try{ for(const k of y.cssRules) if(k.media&&AZ.test(k.media.mediaText)) k.media.mediaText='not all' }catch{} }
sil(); document.addEventListener('DOMContentLoaded',sil); addEventListener('load',sil)
})()
