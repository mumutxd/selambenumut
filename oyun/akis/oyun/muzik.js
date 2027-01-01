// Umut'un Spotify listesindeki şarkılar, sanatçıların kendi YouTube klipleriyle. Spotify hesapsız 30 saniye çalıyordu; YouTube'un resmî oynatıcısı baştan sona çalar.
// Klip yalnız evdeki televizyonda döner, köşede küçük ekran yoktur (Umut'un isteği, 1 Oca 2027). Ses kapatılınca klip susar ama dönmeye devam eder.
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
    onReady:()=>{ hazir=true; oy.setVolume(duzey); if(susk) oy.mute(); if(iste) oy.playVideo() },
    onStateChange:e=>{ const s=e.data; muzik.calar=s===1; if(s===1){ hata=0; muzik.ad=oy.getVideoData?.().title||'' } if(s===0&&iste) sonraki(1); yaz() },
    onError:e=>{ (muzik.hatalar??=[]).push(LISTE[no]+':'+e.data); if(++hata<8) sonraki(1); else { iste=false; yaz() } } }}) }
  const s=document.createElement('script'); s.src='https://www.youtube.com/iframe_api'; s.async=true; s.onerror=()=>{ kutu.remove(); kutu=null; iste=false; yaz() }; document.head.append(s) }
function sonraki(y){ no=(no+y+LISTE.length)%LISTE.length; iste=true; kur(); if(hazir) oy.loadVideoById(LISTE[no]); yaz() }
export function muzikBasla(){ if(dokunuldu) return; dokunuldu=true; if(kapaliydi()) return; iste=true; kur(); yaz() } // ilk oyunda bir kez; sonra karar oyuncunun
export function muzikDegis(){ dokunuldu=true; iste=!iste; sakla(iste?'acik':'kapali'); kur(); if(hazir) iste?oy.playVideo():oy.pauseVideo(); yaz() }
// Hepsini sustur: klip sessizce döner
let susk=false, duzey=60; export function muzikSus(v){ susk=v; if(hazir) v?oy.mute():oy.unMute() }
export function muzikSes(v){ duzey=v; if(hazir) oy.setVolume(v) }
export const muzikBilgi=()=>({ad:muzik.ad||'',calar:iste&&muzik.calar,an:hazir&&oy.getCurrentTime?.()||0,uz:hazir&&oy.getDuration?.()||0})
$('mdurum').onclick=e=>{ muzikDegis(); e.currentTarget.blur() }
for(const [i,y] of [['mOnce',-1],['mSonra',1]]) $(i).onclick=e=>{ dokunuldu=true; sonraki(y); e.currentTarget.blur() }
// ---- Televizyon: oynatıcı tuvalin arkasında durur; ekranın olduğu dikdörtgen tuvalde saydamdır. Köşeler kameranın arkasına düşse de doğru oturan tam izdüşüm.
const W=854, H=480, K=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([a,b])=>new T.Vector3(TVY.x,TVY.y+b*TVY.boy/2,TVY.z+a*TVY.en/2)), VP=new T.Matrix4(), p=new T.Vector4(); let delik=null
export function klipKur(sahne){ delik=new T.Mesh(new T.PlaneGeometry(TVY.en,TVY.boy),new T.MeshBasicMaterial({color:0,opacity:0,blending:T.NoBlending,toneMapped:false,fog:false})); delik.position.set(TVY.x-.2,TVY.y,TVY.z); delik.rotation.y=-Math.PI/2; delik.visible=false; delik.renderOrder=3; sahne.add(delik)
 // tüy kenarları tuvale yarı saydam yazılır, arkadaki sayfa beyaz kum gibi sızardı: ekran deliği açılmadan hemen önce bütün tuval opak yapılır (renge dokunmaz)
 const opak=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({vertexShader:'void main(){ gl_Position=vec4(position.xy,0.,1.); }',fragmentShader:'void main(){ gl_FragColor=vec4(0.,0.,0.,1.); }',depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.ZeroFactor,blendDst:T.OneFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.ZeroFactor})); opak.frustumCulled=false; opak.renderOrder=2.5; sahne.add(opak) }
function gorunur(kam){ if(kam.position.x>TVY.x-1) return false; let l=0,r=0,u=0,a=0,ar=0; for(const k of K){ p.set(k.x,k.y,k.z,1).applyMatrix4(VP); if(p.w<.5) ar++; if(p.x<-p.w) l++; if(p.x>p.w) r++; if(p.y>p.w) u++; if(p.y<-p.w) a++ } return !(ar===4||l===4||r===4||u===4||a===4) }
function oturt(){ const e=VP.elements, w=innerWidth/2, h=innerHeight/2, x0=TVY.x-.2, y0=TVY.y+TVY.boy/2, z0=TVY.z-TVY.en/2, sut=(x,y,z,o)=>{ const a=e[0]*x+e[4]*y+e[8]*z+e[12]*o, b=e[1]*x+e[5]*y+e[9]*z+e[13]*o, c=e[3]*x+e[7]*y+e[11]*z+e[15]*o; return [(a+c)*w,(c-b)*h,0,c].map(v=>v.toFixed(7)).join() }
  kutu.style.transform=`matrix3d(${sut(0,0,TVY.en/W,0)},${sut(0,-TVY.boy/H,0,0)},0,0,1,0,${sut(x0,y0,z0,1)})` }
export function klipKare(kam,kapat){ if(!delik) return; let tv=false; if(kutu&&!kapat&&muzik.calar){ kam.updateMatrixWorld(); VP.multiplyMatrices(kam.projectionMatrix,kam.matrixWorldInverse); tv=gorunur(kam) }
  if(tv!==muzik.tv){ muzik.tv=tv; if(!tv&&kutu) kutu.style.transform='' } delik.visible=tv; if(tv) oturt() }
// Oynatıcıya dokununca klavye oyunda kalsın
setInterval(()=>{ const a=document.activeElement; if(a?.tagName==='IFRAME'&&kok.classList.contains('oyun')&&muzik.calar){ a.blur(); window.focus() } },300)
yaz()
