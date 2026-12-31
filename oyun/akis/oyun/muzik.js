// Umut'un Spotify listesi: resmî gömülü oynatıcı. Oyun başlayınca çalar, K durdurur ve sürdürür
const $=i=>document.getElementById(i), URI='spotify:playlist:4CebR2v2LHrM0uZVrSzy0r'
let k=null, hazir=false, iste=false, dokunuldu=false
export const muzik={calar:false}
const yaz=()=>{ $('mdurum').textContent=muzik.calar?'Durdur':'Çal'; document.documentElement.classList.toggle('calar',muzik.calar) }
window.onSpotifyIframeApiReady=api=>api.createController($('spotify'),{uri:URI,width:'100%',height:152},c=>{ k=c; window.OYUN&&(OYUN.spotify=c)
  c.addListener('ready',()=>{ hazir=true; $('muzik').classList.add('hazir'); if(iste) c.play() })
  c.addListener('playback_update',e=>{ const s=!e.data.isPaused; if(s!==muzik.calar){ muzik.calar=s; yaz() } }) })
{ const s=document.createElement('script'); s.src='https://open.spotify.com/embed/iframe-api/v1'; s.async=true; s.onerror=()=>$('muzik').classList.add('yok'); document.head.append(s) }
export function muzikBasla(){ if(dokunuldu) return; iste=dokunuldu=true; if(hazir) k.play() } // ilk oyunda bir kez; sonra karar oyuncunun
export function muzikDegis(){ dokunuldu=true; if(!hazir) return; muzik.calar?k.pause():k.resume() }
$('mdurum').onclick=e=>{ muzikDegis(); e.currentTarget.blur() }
// Liste kutusu gizlenir; müzik çalmaya devam eder. Seçim hatırlanır
const kutuYaz=()=>{ const k=$('muzik').classList.contains('kapali'); $('mac').textContent=k?'Listeyi göster':'Listeyi gizle'; $('mac').setAttribute('aria-expanded',!k) }
try{ if(localStorage.getItem('akis-muzik')==='acik') $('muzik').classList.remove('kapali') }catch{} kutuYaz()
$('mac').onclick=e=>{ const k=$('muzik').classList.toggle('kapali'); try{ localStorage.setItem('akis-muzik',k?'kapali':'acik') }catch{} kutuYaz(); e.currentTarget.blur() }
// Oynatıcıya tıklanınca klavye oyunda kalsın
setInterval(()=>{ const a=document.activeElement; if(a?.tagName==='IFRAME'&&document.documentElement.classList.contains('oyun')){ a.blur(); window.focus() } },300)
yaz()
