// Umut'un Spotify listesindeki şarkılar, sanatçıların kendi YouTube klipleriyle. Spotify hesapsız 30 saniye çalıyordu; YouTube'un resmî oynatıcısı baştan sona çalar.
// Oynatıcı hep görünür: televizyon ekrandayken klip onun içinde döner (oyun tuvalinde o dikdörtgen saydamdır, oynatıcı arkadadır), değilken köşedeki küçük ekrandadır.
import * as T from 'three'
import {TVY} from '../harita.js'
const $=i=>document.getElementById(i), kok=document.documentElement, LISTE=`dmRGLksG9fM SD4yRDY9mek 08C987fQEKU MYQS9JXSDWA OG_IjNjMR3Y C9HeO4F8S4s BD4fvzDcORo YOWEsoigyPg s1-0lt7b-78 zlNCU09gzwc 8fK1kA9Q-3Y -Ox17Va_Iao T1yDdUs0uLg 61ymOWwOwuk hSitXYlIqKI KnZ8h3MRuYg 3OjXg1zSlj4 dsnuu20RSFU eQrJS8IjKxo 8HBcV0MtAQg sRs2o36a1Us -iNWEwLfkv8 CB9a0OPEEFU R8USZk5Q71Q Lm_0E9nzxKY sxkmlZkp6ag 7CmBwAf7KmE 8osYjcTdoOs n0pXYsAh-BU 4sNCyiyIc_8 _b1JWhbHwKY kv82rf3DrRk gG_dA32oH44 zhdTUckJsLQ uuodbSVO3z0 SKd3RvM-szQ LYa_ReqRlcs pwNv6g-otB0 TEmp41IbU-E tfSS1e3kYeo CGgWhlpBOds VSXg2swBmrY ZQRsDx11pCg nqtobIpZt68 1_9UBsGbXgQ 1TFZl8oz6Es FTk6mlL8XIE Dst9gZkq1a8 EfikUUvjh34 sV2t3tW_JTQ UceaB4D0jpo VFSg01HDqAk ApXoWvfEYVU 393C3pr2ioY m1a_GqJf02M FAucVNRx_mU 8_oOES_uKPI 2LegcNVM_nM EZkNUmVXg6U Y-UJzYhwf2E QVqS3tB8OtE u8FMlna5Rh8 lHEORabepeo _VRyoaNF9sk Z8vDU6vUTj4 U-l4ya3ejko 6ONRf7h3Mdk oorVWW9ywG0 fazMSCZg-mw Q9pjm4cNsfc VbrEsOLu75c Dcy25od869k ThRbi74tkLw mjaayCARwro tzL2sJKnAaM u0LaoQks5mY kx7P_ENnDPE _WCD3Z9UmJ4`.split(' ')
for(let i=LISTE.length-1;i>0;i--){ const j=Math.random()*(i+1)|0; [LISTE[i],LISTE[j]]=[LISTE[j],LISTE[i]] }
export const muzik={calar:false,tv:false}
let oy=null, hazir=false, iste=false, dokunuldu=false, no=0, hata=0, kutu=null
const sakla=a=>{ try{ localStorage.setItem('akis-klip',a) }catch{} }, kapaliydi=()=>{ try{ return localStorage.getItem('akis-klip')==='kapali' }catch{ return false } }
const yaz=()=>{ const b=$('mdurum'); b.textContent='Müzik'; b.setAttribute('aria-pressed',String(iste)); kok.classList.toggle('calar',muzik.calar); kok.classList.toggle('klipli',!!kutu&&iste) }
function kur(){ if(kutu) return; kutu=document.createElement('div'); kutu.id='klip'; kutu.innerHTML='<div id="klipOy"></div>'; document.body.append(kutu)
  window.onYouTubeIframeAPIReady=()=>{ oy=new YT.Player('klipOy',{host:'https://www.youtube-nocookie.com',width:'100%',height:'100%',videoId:LISTE[no],playerVars:{autoplay:1,playsinline:1,rel:0,disablekb:1,fs:0,origin:location.origin},events:{
    onReady:()=>{ hazir=true; oy.setVolume(60); if(iste&&!susk) oy.playVideo() },
    onStateChange:e=>{ const s=e.data; muzik.calar=s===1; if(s===1) hata=0; if(s===0&&iste) sonraki(1); yaz() },
    onError:e=>{ (muzik.hatalar??=[]).push(LISTE[no]+':'+e.data); if(++hata<8) sonraki(1); else { iste=false; yaz() } } }}) }
  const s=document.createElement('script'); s.src='https://www.youtube.com/iframe_api'; s.async=true; s.onerror=()=>{ kutu.remove(); kutu=null; iste=false; yaz() }; document.head.append(s) }
function sonraki(y){ no=(no+y+LISTE.length)%LISTE.length; iste=true; kur(); if(hazir) oy.loadVideoById(LISTE[no]); yaz() }
export function muzikBasla(){ if(dokunuldu) return; if(susk) return; dokunuldu=true; if(kapaliydi()) return; iste=true; kur(); yaz() } // ilk oyunda bir kez; sonra karar oyuncunun
export function muzikDegis(){ dokunuldu=true; iste=!iste; sakla(iste?'acik':'kapali'); kur(); if(hazir) iste?oy.playVideo():oy.pauseVideo(); yaz() }
// Hoparlör tuşu: müziği de susturur, açınca kaldığı yerden sürer
let susk=false; export function muzikSus(v){ susk=v; if(v&&iste){ muzik.susun=true; if(hazir) oy.pauseVideo() } else if(!v&&muzik.susun){ muzik.susun=false; if(hazir&&iste) oy.playVideo() } }
$('mdurum').onclick=e=>{ muzikDegis(); e.currentTarget.blur() }
for(const [i,y] of [['mOnce',-1],['mSonra',1]]) $(i).onclick=e=>{ dokunuldu=true; sonraki(y); e.currentTarget.blur() }
// ---- Televizyon: ekranın dört köşesi görüntüye düşürülür, oynatıcı o dörtgene oturtulur
const W=854, H=480, K=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([a,b])=>new T.Vector3(TVY.x,TVY.y+b*TVY.boy/2,TVY.z+a*TVY.en/2)), p=new T.Vector3(), q=K.map(()=>[0,0]); let delik=null, gorT=0, ac=0, son=''
export function klipKur(sahne){ delik=new T.Mesh(new T.PlaneGeometry(TVY.en,TVY.boy),new T.MeshBasicMaterial({color:0,opacity:0,blending:T.NoBlending,toneMapped:false,fog:false})); delik.position.set(TVY.x-.2,TVY.y,TVY.z); delik.rotation.y=-Math.PI/2; delik.visible=false; delik.renderOrder=3; sahne.add(delik) }
function gorunur(kam,dolu){ const c=kam.position; if(c.x>TVY.x-12) return false; let alan=0,ic=0; const w=innerWidth,h=innerHeight
  for(let i=0;i<4;i++){ p.copy(K[i]).applyMatrix4(kam.matrixWorldInverse); if(p.z>-1) return false; p.applyMatrix4(kam.projectionMatrix); q[i][0]=(p.x+1)/2*w; q[i][1]=(1-p.y)/2*h }
  for(let i=0;i<4;i++){ const a=q[i],b=q[(i+1)%4]; alan+=a[0]*b[1]-b[0]*a[1] } alan=Math.abs(alan)/2; if(alan<(muzik.tv?17000:22000)) return false
  let n=0; for(let i=0;i<5;i++) for(let j=0;j<3;j++){ p.set(TVY.x,TVY.y+(j/2-.5)*.9*TVY.boy,TVY.z+(i/4-.5)*.94*TVY.en); const X=p.x,Y=p.y,Z=p.z; p.project(kam); if(Math.abs(p.x)<1&&Math.abs(p.y)<1){ ic++; if(i%2===0&&j===1||i===2){ let engel=0; for(let k=.04;k<.9&&!engel;k+=.04) engel=dolu(c.x+(X-c.x)*k,c.y+(Y-c.y)*k,c.z+(Z-c.z)*k); n+=engel?0:1 } } }
  return ic>=(muzik.tv?5:7)&&n>=2 }
function oturt(){ // köşelerden matrix3d
  const [a,b,c,d]=q, dx1=b[0]-c[0],dx2=d[0]-c[0],sx=a[0]-b[0]+c[0]-d[0],dy1=b[1]-c[1],dy2=d[1]-c[1],sy=a[1]-b[1]+c[1]-d[1],e=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/e,h=(dx1*sy-sx*dy1)/e
  kutu.style.transform=`matrix3d(${(b[0]-a[0]+g*b[0])/W},${(b[1]-a[1]+g*b[1])/W},0,${g/W},${(d[0]-a[0]+h*d[0])/H},${(d[1]-a[1]+h*d[1])/H},0,${h/H},0,0,1,0,${a[0]},${a[1]},0,1)` }
export function klipKare(kam,dolu,kapat){ if(!kutu||!delik) return; kam.updateMatrixWorld(); const n=performance.now(); let tv=false
  if(iste&&!kapat&&muzik.calar){ const g=gorunur(kam,dolu); if(g===muzik.tv) gorT=n; tv=n-gorT>(muzik.tv?120:450)?g:muzik.tv; if(tv&&K.some(k=>p.copy(k).applyMatrix4(kam.matrixWorldInverse).z>-1)) tv=false }
  if(tv!==muzik.tv){ muzik.tv=tv; gorT=n; kok.classList.toggle('klipTv',tv); if(!tv) kutu.style.transform='' } delik.visible=tv; if(tv) oturt() }
// Oynatıcıya dokununca klavye oyunda kalsın
setInterval(()=>{ const a=document.activeElement; if(a?.tagName==='IFRAME'&&kok.classList.contains('oyun')&&muzik.calar){ a.blur(); window.focus() } },300)
yaz()
