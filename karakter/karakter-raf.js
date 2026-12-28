import * as THREE from 'three'
import { RENK, modelYukle, akit, metalCevre, nefes, figur, yay, clamp, sakin } from './ortak.js'
import { KARAKTERLER } from './karakterler.js'
import { ESYALAR } from './esyalar.js'
import { dioramaModel, dioramaFigur } from './diorama.js'
const bul=s=>document.querySelector(s), tuval=bul('#tuval')
let cizer
try{ cizer=new THREE.WebGLRenderer({canvas:tuval,antialias:true}) }
catch{ bul('#durum').textContent='Bu tarayıcı 3D gösteremiyor. Donanım hızlandırmayı açıp sayfayı yenile.'; throw new Error('WebGL yok') }

// ---- Ölçüler (dünya birimi). Bir raf: 2 kat, her katta 3 kutu ve aralarında eşyalar.
const EN=1.5, BOY=2.25, IC_EN=8.5, KAT=2.62, TAHTA=.17, YAN=.17, DERIN=1.3
const YUVA=[[-2.08,1],[.62,1],[3.36,1],[-3.36,0],[-.82,0],[1.98,0]] // kutuların x yeri ve katı
const KAC=YUVA.length
const DUZEN=[ // rafların eşyaları: [ad, x, kat, z, dönüş]. Tek sıradaki raflar aynalanır.
  [['kitaplar',-3.62,1,0,0],['bitki',-.73,1,.05,0],['cerceve',1.98,1,-.05,-.12],['fircalar',-2.12,0,0,0],['spreyler',.58,0,.05,0],['yigin',3.45,0,0,-.08]],
  [['atari',-3.42,1,-.05,.12],['rulolar',-.73,1,0,0],['lav',1.98,1,0,0],['kaykay',3.6,0,0,.1]],
]
const RAF_EN=IC_EN+YAN*2, RAF_BOY=KAT*2+TAHTA*3, RAF_ARA=RAF_EN+.42, SAHNE_Z=3.3
const sahne=new THREE.Scene(); sahne.background=new THREE.Color('#4a0f56')
const kamera=new THREE.PerspectiveCamera(28,1,.1,80)
const gokIsik=new THREE.HemisphereLight('#fff6ff','#9a5fc0',2.7); sahne.add(gokIsik)
const ana=new THREE.DirectionalLight('#fff',2.4); ana.position.set(2,4,6); sahne.add(ana)
const duz=renk=>new THREE.MeshBasicMaterial({color:renk})
const mur=duz(RENK.murekkep), limon=duz(RENK.limon)
const kutu=(w,h,d,mat,x,y,z,ust)=>{ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat); m.position.set(x,y,z); ust.add(m); return m }
const raflar=new THREE.Group(); sahne.add(raflar)

// ---- Raf mobilyası: limon tahta, mürekkep kontur
let adet=KARAKTERLER.length
// Diorama ikinci rafın alt katını kaplar (kitapların yanı), öbür karakterler kalan yerlere sırayla dizilir.
const GENIS={raf:1,x:.52,en:7,boy:2.42}
const YERLER=Array.from({length:60},(_,i)=>i).filter(i=>!(KARAKTERLER.some(k=>k.diorama)&&Math.floor(i/KAC)===GENIS.raf&&!YUVA[i%KAC][1]))
const sade=i=>KARAKTERLER.slice(0,i).filter(k=>!k.diorama).length
const rafSayisi=Math.max(2,Math.floor(YERLER[Math.max(0,sade(adet)-1)]/KAC)+1)
function tahta(w,h,x,y,g){
  const on=DERIN/2
  kutu(w,h,DERIN,[duz('#c9b52e'),duz('#c9b52e'),duz('#dfe25a'),duz('#8f6f3c'),limon,limon],x,y,0,g)
  const k=.035
  const yatay=w>h, p=yatay?0:k*2
  for(const [a,b,c,d] of [[w+p,k,x,y+h/2+k/2],[w+p,k,x,y-h/2-k/2],...(yatay?[]:[[k,h,x-w/2-k/2,y],[k,h,x+w/2+k/2,y]])]) kutu(a,b,.02,mur,c,d,on,g)
}
const bosDoku=(()=>{
  const c=document.createElement('canvas'); c.width=300; c.height=450; const g=c.getContext('2d')
  g.strokeStyle='#9a5bb0'; g.lineWidth=5; g.lineCap='round'; g.setLineDash([20,17]); g.beginPath(); g.roundRect(14,14,272,422,10); g.stroke()
  g.fillStyle='#9a5bb0'; g.font='150px Marker'; g.textAlign='center'; g.textBaseline='middle'; g.translate(150,235); g.rotate(-.08); g.fillText('?',0,0)
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t
})
function rafKur(r){
  const g=new THREE.Group(); g.position.x=r*RAF_ARA; raflar.add(g)
  kutu(RAF_EN,RAF_BOY,.04,duz('#2c0436'),0,RAF_BOY/2,-DERIN/2,g)
  for(let k=0;k<3;k++) tahta(RAF_EN-YAN*2,TAHTA,0,TAHTA/2+k*(KAT+TAHTA),g)
  for(const s of [-1,1]){ tahta(YAN,RAF_BOY+.02,s*(RAF_EN-YAN)/2,RAF_BOY/2,g); kutu(.3,.22,.5,mur,s*(RAF_EN/2-.25),-.14,.3,g) }
  // Üst tahtanın rafa düşen gölgesi
  for(let k=0;k<2;k++) kutu(RAF_EN-YAN*2,.3,.01,mur,0,TAHTA+KAT-.15+k*(KAT+TAHTA),-DERIN/2+.03,g)
}
const ayna=r=>r%2?-1:1
const katY=k=>TAHTA+(k?KAT+TAHTA:0)
const yuva=i=>KARAKTERLER[i]?.diorama?{x:GENIS.raf*RAF_ARA+GENIS.x,y:katY(0),don:0}:yer(YERLER[sade(i)])
const yer=i=>{ const f=Math.floor(i/KAC), [x,k]=YUVA[i%KAC]; return {x:f*RAF_ARA+x*ayna(f),y:katY(k)+(k?.14:0),don:Math.sin(i*2.7+1)*.07} }
const OLCEK={kitaplar:.88,fircalar:.84}
const esyalar=[]
function esyaDiz(f){
  for(const [ad,x,k,z,don] of DUZEN[f%DUZEN.length]){
    const e=ESYALAR[ad](); e.position.set(f*RAF_ARA+x*ayna(f),katY(k)+(k?.1:0),z); e.rotation.y=don; e.scale.setScalar(OLCEK[ad]||1); raflar.add(e)
    esyalar.push({e,sal:{x:0,v:0}})
  }
}

// ---- Kutu
function kart(m){
  const c=document.createElement('canvas'); c.width=600; c.height=900; const g=c.getContext('2d')
  g.fillStyle=m.renk; g.fillRect(0,0,600,900)
  g.save(); g.translate(300,520); g.fillStyle='#fff2ff'; g.globalAlpha=.55
  for(let i=0;i<14;i++){ g.rotate(Math.PI/7); g.beginPath(); g.moveTo(0,0); g.lineTo(-85,-760); g.lineTo(85,-760); g.fill() }
  g.restore(); g.fillStyle='#300432'; g.fillRect(0,0,600,232)
  g.save(); g.translate(300,142); g.rotate(-.05); g.fillStyle='#f4ff36'; g.textAlign='center'; g.textBaseline='middle'
  const satir=m.ad.split(' ')
  satir.forEach((s,i)=>{ let p=satir.length>1?80:116; do g.font=(--p)+'px Marker,Kalam'; while(g.measureText(s).width>510); const y=(i-(satir.length-1)/2)*84-(satir.length>1?9:0), en=g.measureText(s).width; g.fillText(s,0,y)
    ;[...s].forEach((h,j)=>{ if(!'iİ'.includes(h)) return; g.beginPath(); g.arc(-en/2+g.measureText(s.slice(0,j)).width+g.measureText(h).width/2+p*.03,y-p*.47,p*.065,0,7); g.fill() }) }) // Marker'da İ noktası yok
  g.restore(); g.fillStyle='#4a0f56'; g.beginPath(); g.roundRect(245,20,110,28,14); g.fill()
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; return t
}
let cevre
const yansit=f=>{ if(f.userData.m.yuzey) f.children[0].material.envMap=cevre??=metalCevre(cizer) }
// Dev maketin vitrini: arkada boyalı gök, önde boydan cam
async function genisKur(m,g,y){
  const {en,boy}=GENIS, kd=1.16, f=await akit(dioramaFigur(m),sakinken), gok=f.userData.gok, kapak=new THREE.Group()
  kutu(en+.06,boy+.05,.03,mur,0,boy/2,-.6,g)
  const pano=new THREE.Mesh(new THREE.PlaneGeometry(en,boy),f.userData.pano); pano.position.set(0,boy/2,-.58); g.add(pano)
  const c=document.createElement('canvas'); c.width=640; c.height=300; const q=c.getContext('2d'); q.translate(30,180); q.rotate(-.05); q.font='150px Marker,Kalam'; q.fillStyle='#f4ff36'; q.fillText(m.ad,0,0)
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; const ad=new THREE.Mesh(new THREE.PlaneGeometry(1.36,.64),new THREE.MeshBasicMaterial({map:t,transparent:true})); ad.position.set(-en/2+.75,boy-.4,-.57); g.add(ad)
  kapak.position.set(0,boy/2,0); g.add(kapak)
  const cam=new THREE.Mesh(new THREE.BoxGeometry(en,boy,kd),new THREE.MeshBasicMaterial({color:'#e8f8ff',transparent:true,opacity:.05,depthWrite:false})); cam.renderOrder=2; kapak.add(cam)
  const kenar=new THREE.LineSegments(new THREE.EdgesGeometry(cam.geometry),new THREE.LineBasicMaterial({color:'#fff',transparent:true})); kenar.renderOrder=3; kenar.raycast=()=>{}; kapak.add(kenar)
  for(const [x,w] of [[-2.2,.34],[-1.7,.1],[2.3,.22]]){ const p=new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[-w-.3,-boy/2],[w-.3,-boy/2],[w+.3,boy/2],[-w+.3,boy/2]].map(a=>new THREE.Vector2(...a)))),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.09,depthWrite:false})); p.position.set(x,0,kd/2+.004); p.renderOrder=3; kapak.add(p) }
  sahne.add(f); f.userData.hedef.forEach(yansit)
  gok.renderOrder=6; gok.visible=false; zemin.add(gok); gok.rotation.x=-EGIM; gok.position.set(0,1.17,-1.24)
  return {g,kapak,f,m,genis:true,yuva:y,cik:{x:0,v:0},egX:{x:0,v:0},egY:{x:0,v:0},bur:{x:0,v:0},aci:0,hiz:0}
}
function urunKur(m,i){
  const g=new THREE.Group(), y=yuva(i); g.position.set(y.x,y.y,0); raflar.add(g)
  if(m.diorama) return genisKur(m,g,y)
  kutu(EN+.05,BOY+.03,.03,mur,0,BOY/2,-.42,g)
  const yuz=new THREE.Mesh(new THREE.PlaneGeometry(EN,BOY),new THREE.MeshBasicMaterial({map:kart(m)})); yuz.position.set(0,BOY/2,-.4); g.add(yuz)
  const kapak=new THREE.Group(), kw=EN*.94, kh=1.56, kd=.8; kapak.position.set(-kw/2,.02,-.38); g.add(kapak)
  const ic=new THREE.Group(); ic.position.set(kw/2,kh/2,kd/2); kapak.add(ic)
  const saydam=new THREE.Mesh(new THREE.BoxGeometry(kw,kh,kd),new THREE.MeshBasicMaterial({color:'#e8f8ff',transparent:true,opacity:.1,depthWrite:false})); saydam.renderOrder=2; ic.add(saydam)
  const kenar=new THREE.LineSegments(new THREE.EdgesGeometry(saydam.geometry),new THREE.LineBasicMaterial({color:'#fff'})); kenar.renderOrder=3; kenar.raycast=()=>{}; ic.add(kenar)
  const parlak=new THREE.Shape([[-.5,-.62],[-.34,-.62],[.02,.62],[-.14,.62]].map(p=>new THREE.Vector2(...p)))
  const pa=new THREE.Mesh(new THREE.ShapeGeometry(parlak),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.24,depthWrite:false})); pa.position.z=kd/2+.004; pa.renderOrder=3; ic.add(pa)
  const f=figur(m,{kalin:.022}); sahne.add(f); yansit(f)
  return {g,kapak,f,m,yuva:y,cik:{x:0,v:0},egX:{x:0,v:0},egY:{x:0,v:0},bur:{x:0,v:0},aci:0,hiz:0}
}

// ---- Döner sahne: perdeyle birlikte rafın önünde belirir
const perde=new THREE.Mesh(new THREE.PlaneGeometry(90,60),new THREE.MeshBasicMaterial({color:RENK.mor,transparent:true,opacity:0,depthWrite:false}))
perde.position.z=1.32; perde.renderOrder=5; perde.visible=false; sahne.add(perde)
perde.onAfterRender=r=>{ if(perde.material.opacity>.5) r.clearDepth() } // dönen geniş maket rafa saplanmasın
const zemin=new THREE.Group(), kaide=new THREE.Group(), EGIM=.17; zemin.visible=false; sahne.add(zemin); zemin.add(kaide)
const bicim=new THREE.Shape()
for(let i=0;i<=90;i++){ const a=i/90*Math.PI*2, r=1.5+.012*Math.sin(a*3+1)+.012*Math.sin(a*8); i?bicim.lineTo(Math.cos(a)*r,Math.sin(a)*r):bicim.moveTo(Math.cos(a)*r,Math.sin(a)*r) }
const onde=(m,o=6)=>{ m.renderOrder=o; m.material.transparent=true; return m } // perdeden sonra çizilsin
const gunes=onde(new THREE.Mesh(new THREE.ShapeGeometry(bicim),duz(RENK.limon))); gunes.position.set(0,1.17,-1.25); gunes.material.depthWrite=false; zemin.add(gunes) // arkasına dönen maketi yutmasın
const silindir=(r,h,y,renk)=>{ const m=onde(new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,72),duz(renk)),7); m.position.y=y; kaide.add(m) }
silindir(1.27,.25,-.14,RENK.murekkep); silindir(1.2,.02,-.008,RENK.kagit)
for(let i=0;i<24;i++){ const c=onde(kutu(i%6?.02:.045,.004,i%6?.09:.17,duz(RENK.murekkep),0,.004,0,kaide),8), a=i/24*Math.PI*2; c.position.set(Math.sin(a)*1.08,.004,Math.cos(a)*1.08); c.rotation.y=a }
const golge=onde(new THREE.Mesh(new THREE.CircleGeometry(.72,48),duz(RENK.leylak)),9); golge.rotation.x=-Math.PI/2; golge.position.y=.006; kaide.add(golge)
zemin.rotation.x=EGIM; gunes.rotation.x=-EGIM

// ---- Durum
let urunler=[], acik=-1, uzeri=-1, tut=null, dokundu=false, gorunum='boya', kilY=-.2, silY=0
let hedefX=0, enCok=0, adim=1, bosta=0, S={x:0,y:0,s:1}
const kay={x:0,v:0}, ac={x:0,v:0}, yakin={x:0,v:0}, yakinX={x:0,v:0}, yakinY={x:0,v:0}; let bak=null, sonBak=null; const bakis={x:0,v:0} // dioramada yaklaşılan figür
const  isin=new THREE.Raycaster(), fare=new THREE.Vector2()
// Duvar saati değil çizilen kareler sayılır: arka sekmede açılan sayfa öne gelince de rafı çizer
const uyan=()=>{ bosta=0 }
// Sayfa akışta kayarken raf yeniden çizilmez, son görüntüsü kayar
const kayiyor=()=>{ try{ return !!window.gomulu&&parent.akis.kayiyor() }catch{ return false } }
const sakinken=async()=>{ do await new Promise(r=>setTimeout(r,16)); while(kayiyor()) }
const durdu=(s,h=0)=>Math.abs(s.x-h)<.002&&Math.abs(s.v)<.01
const yerlesti=()=>durdu(kay,hedefX)&&durdu(yakin,bak?1:0)&&durdu(ac,acik>=0?1:0)&&Math.abs(kilY-(gorunum==='kil'?2.4:-.2))<.01&&Math.abs(silY-(gorunum==='siluet'?1:0))<.01&&esyalar.every(o=>durdu(o.sal))&&
  urunler.every((u,i)=>{ const h=i===uzeri&&!tut; return durdu(u.cik,i===acik?1:0)&&durdu(u.egY,h?-.16:0)&&durdu(u.egX,h?.16:0)&&durdu(u.bur)&&Math.abs(u.hiz)<.01&&(i===acik||Math.abs(u.aci)<.002) })
// Çizilen nokta sayısının sınırı. Bilgisayar zorlanırsa akış (akis.js) sınırı düşürür.
const kalite=()=>{ try{ return window.gomulu&&parent.akis.nokta||3.4e6 }catch{ return 3.4e6 } }
function boyutla(){
  const w=innerWidth,h=innerHeight,dar=w<h, tan=Math.tan(Math.PI*14/180)
  cizer.setPixelRatio(Math.max(1,Math.min(2,devicePixelRatio,Math.sqrt(kalite()/(w*h))))); cizer.setSize(w,h,false)
  const ust=Math.max(58,h*.12)+(dar?8:2), toplam=RAF_ARA*rafSayisi-.42, dikey=RAF_BOY+.4
  const pay=.15, gorunen=w/h<.75?4.1:RAF_EN+pay*2
  const altBos=ek=>18+ek
  let olcu=Math.max(dikey/(h-ust-altBos(0)),gorunen/w)
  enCok=Math.max(0,toplam+pay*2-w*olcu)
  if(enCok>.01){ olcu=Math.max(dikey/(h-ust-altBos(62)),gorunen/w); enCok=Math.max(0,toplam+pay*2-w*olcu) }
  const alt=altBos(enCok>.01?62:0)
  // Ölçü rafın ön yüzünde (z = DERIN/2) geçerli
  const uzak=olcu*h/(2*tan)+DERIN/2
  kamera.aspect=w/h; kamera.position.set(0,RAF_BOY/2-.1+((ust+h-alt)/2-h/2)*olcu,uzak); kamera.rotation.set(0,0,0); kamera.updateProjectionMatrix()
  raflar.userData.sol=enCok>.01?-w*olcu/2+pay+RAF_EN/2:-toplam/2+RAF_EN/2
  hedefX=clamp(hedefX,0,enCok); adim=w*olcu>=RAF_EN?RAF_ARA:w*olcu*.72
  // Döner sahnenin ekrandaki yeri
  const o=2*(uzak-SAHNE_Z)*tan/h, by=dar?[ust,ust+h*.42]:[ust,h-(h<530?60:158)], bw=dar?w*.94:w*.54, cx=dar?w/2:w*.285
  const s=Math.min((by[1]-by[0])*o/3.05,bw*o/3.05)
  const yay_=clamp(bw*o/s/3.05,1,1.42), yayB=dar?1.32:clamp(w*.94*o/s/3.05,1,2.05)
  S={s,yay:yay_,gen:3.05*yay_/(yay_<1.2?5.35:5.75),in:yay_<1.2?.17:0,dar,yayB,genB:3.05*yayB/5.75,x:(cx-w/2)*o,y:kamera.position.y-((by[0]+by[1])/2-h/2)*o-1.14*s}
  zemin.position.set(S.x,S.y,SAHNE_Z); zemin.rotation.z=EGIM*S.x/(uzak-SAHNE_Z); perde.position.z=Math.min(1.45,SAHNE_Z-1.5*s)
  bul('#kaydir').hidden=enCok<=.01||acik>=0; dugme(); uyan()
}
function dugme(){ const [a,b]=bul('#kaydir').children; a.disabled=hedefX<=.01; b.disabled=hedefX>=enCok-.01 }
function rafaGit(x){ hedefX=clamp(x,0,enCok); dugme(); uyan() }

// ---- Bilgi alanı
function paletCikar(m){
  const img=m.doku.image, c=document.createElement('canvas'); c.width=c.height=256
  const g=c.getContext('2d',{willReadFrequently:true}); g.drawImage(img,0,0,256,256)
  const d=g.getImageData(0,0,256,256).data, uv=m.geo.attributes.uv, kova=new Map()
  for(let i=0;i<uv.count;i+=Math.max(1,uv.count>>13)){
    const p=(Math.min(255,Math.floor(((uv.getY(i)%1)+1)%1*256))*256+Math.min(255,Math.floor(((uv.getX(i)%1)+1)%1*256)))*4
    const r=[d[p],d[p+1],d[p+2]], k=r.map(v=>v>>5).join(), e=kova.get(k)||[0,0,0,0]
    r.forEach((v,j)=>e[j]+=v); e[3]++; kova.set(k,e)
  }
  // Az geçen ama canlı renkler (lav, göz) de paya girsin
  const aday=[...kova.values()].map(e=>{ const r=e.slice(0,3).map(v=>v/e[3]); return {r,p:Math.sqrt(e[3])*(1+(Math.max(...r)-Math.min(...r))/70)} }).sort((a,b)=>b.p-a.p)
  const sec=[]
  for(const a of aday){ if(sec.every(b=>Math.hypot(...a.r.map((v,i)=>v-b.r[i]))>52)) sec.push(a); if(sec.length===5) break }
  return sec.map(a=>a.r).sort((a,b)=>a[0]+a[1]+a[2]-b[0]-b[1]-b[2]).map(r=>'#'+r.map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''))
}
const adYaz=ad=>bul('#ad').replaceChildren(...ad.split(/([iİ])/).map(h=>{ if(!/^[iİ]$/.test(h)) return h; const s=document.createElement('span'); s.className='noktali'; s.textContent=h; return s }))
function bilgiYaz(m){
  for(const k of ['ad','kim','hikaye','kisilik','fikir']){ const e=bul('#'+k); e.textContent=m[k]||''; if(e.previousElementSibling?.tagName==='H2') e.hidden=e.previousElementSibling.hidden=!m[k] }
  adYaz(m.ad)
  bul('#palet').replaceChildren(...(m.palet??=paletCikar(m)).map(r=>{ const li=document.createElement('li'); li.style.background=r; li.title=r; li.setAttribute('aria-label',r); return li }))
  bul('#teknik').textContent=[m.asil[0]].map(n=>n.toLocaleString('tr-TR')+' üçgen')[0]+', '+m.asil[1]+' piksel kaplama'+(m.araclar?'. '+m.araclar:'')+(m.yil?', '+m.yil:'')
  bul('#ornek').hidden=!m.ornek
}
function gorunumSec(g){ gorunum=g; for(const b of bul('#gorunum').children) b.setAttribute('aria-pressed',b.dataset.g===g); uyan() }
// Adres çubuğu açık karakteri tutar: geri tuşu rafa döndürür, bağlantı paylaşılabilir.
function yol(){
  bak=null; for(const e of [bul('#bilgi'),bul('#sahnealt')]) e.classList.remove('yakin'); const eski=acik, i=KARAKTERLER.findIndex(k=>'#'+k.kimlik===location.hash)
  acik=i; const var_=i>=0
  bul('#sahnealt').hidden=!var_; bul('#kaydir').hidden=var_||enCok<=.01; bul('#liste').hidden=var_
  document.title=(var_?KARAKTERLER[i].ad:'Karakterler')+' — Umut Seçkin'
  const p=bul('#bilgi'); p.hidden=true
  if(var_){
    tamGetir(i); bilgiYaz(urunler[i].m); void p.offsetWidth; p.hidden=false; p.scrollTop=0; bul('#ad').focus({preventScroll:true})
    urunler[i].hiz=sakin.matches||urunler[i].genis?0:Math.PI*3; urunler[i].aci=0; dokundu=false; uzeri=-1
    if(enCok>.01) rafaGit(raflar.userData.sol+yuva(i).x)
    if(eski<0){ gorunumSec('boya'); kilY=-.2; silY=0 }
  }else if(eski>=0) bul('#liste').children[eski]?.firstChild.focus({preventScroll:true})
  uyan()
}
// Kutusu açılan karakterin tam modeli iner, küçük kopyanın yerine geçer. En çok dört tam model tutulur, eskisi bırakılır.
const TUT=4, tamlar=[]
const giydir=(f,x)=>{ const [a,b]=f.children; a.geometry=x.geo; a.material.map=x.doku; if(x.yuzey) a.material.normalMap=x.yuzey; if(b) b.geometry=x.dis }
const giyenler=m=>[...urunler.filter(u=>u.m===m).map(u=>u.f),...urunler.filter(u=>u.genis).flatMap(u=>u.f.userData.hedef.filter(f=>f.userData.m===m))]
async function tamGetir(i){
  const gerek=urunler[i].genis?urunler[i].m.parca.map(p=>p.m):[urunler[i].m]
  for(const m of gerek.filter(m=>m.kucukMu)){
    const v=tamlar.findIndex(t=>t.m===m); if(v>=0){ tamlar.push(...tamlar.splice(v,1)); continue }
    const kayit={m}; tamlar.push(kayit)
    try{ const x=await dene(()=>modelYukle(KARAKTERLER.find(k=>k.kimlik===m.kimlik))); cizer.initTexture(x.doku); await nefes(); if(x.yuzey) cizer.initTexture(x.yuzey); await nefes(); kayit.x=x; giyenler(m).forEach(f=>giydir(f,x)); uyan() }
    catch(e){ console.warn(m.ad+' tam model inmedi, küçük kopya duruyor',e); tamlar.splice(tamlar.indexOf(kayit),1) }
  }
  const acikta=urunler[acik]?.genis?urunler[acik].m.parca.map(p=>p.m):[urunler[acik]?.m]
  while(tamlar.length>TUT){ const j=tamlar.findIndex(t=>t.x&&!acikta.includes(t.m)); if(j<0) break; const [{m,x}]=tamlar.splice(j,1); giyenler(m).forEach(f=>giydir(f,m)); x.geo.dispose(); x.dis.dispose(); for(const d of [x.doku,x.yuzey]) if(d){ d.dispose(); d.image.close?.() } uyan() }
}
const git=i=>{ location.hash=i<0?'':KARAKTERLER[(i+adet)%adet].kimlik }

// ---- Girdi
function altinda(e){
  fare.set(e.clientX/innerWidth,e.clientY/innerHeight)
  isin.setFromCamera(new THREE.Vector2(fare.x*2-1,1-fare.y*2),kamera)
  return urunler.findIndex(u=>isin.intersectObject(u.g,true).length)
}
tuval.onpointerdown=e=>{ if(tut||e.button!==0||!urunler.length)return; tut={id:e.pointerId,x:e.clientX,bx:e.clientX,by:e.clientY,t:e.timeStamp,v:0,oynadi:false}; tuval.setPointerCapture(e.pointerId); if(acik>=0) urunler[acik].hiz=0; uyan() }
tuval.onpointermove=e=>{
  if(!urunler.length||!tut&&kayiyor())return; uyan()
  if(!tut){ uzeri=acik<0&&e.pointerType==='mouse'?altinda(e):-1; tuval.style.cursor=acik>=0?'grab':uzeri>=0?'pointer':''; return }
  if(tut.id!==e.pointerId)return
  if(Math.hypot(e.clientX-tut.bx,e.clientY-tut.by)>6) tut.oynadi=true
  if(!tut.oynadi)return
  const dx=e.clientX-tut.x, dt=Math.max(.008,(e.timeStamp-tut.t)/1000); tut.x=e.clientX; tut.t=e.timeStamp
  if(acik>=0){ const u=urunler[acik], d=dx*.0095; dokundu=true; u.aci+=d; u.hiz=.6*u.hiz+.4*d/dt; tuval.style.cursor='grabbing' }
  else if(enCok>.01){ const b=2*(kamera.position.z-DERIN/2)*Math.tan(Math.PI*14/180)/innerHeight; hedefX=clamp(hedefX-dx*b,-.4,enCok+.4); kay.x=hedefX; tut.v=.5*tut.v-.5*dx*b/dt; uzeri=-1 }
}
const birak=e=>{
  if(tut?.id!==e.pointerId)return; const t=tut; tut=null; uyan(); tuval.style.cursor=acik>=0?'grab':''
  if(acik>=0){ const u=urunler[acik]; u.hiz=sakin.matches||!t.oynadi?0:clamp(u.hiz,-22,22)
    if(!t.oynadi&&e.type==='pointerup'&&u.f.userData.hedef){ altinda(e); const v=u.f.userData.hedef.map(h=>[h,isin.intersectObject(h,true)[0]?.distance]).filter(h=>h[1]).sort((a,b)=>a[1]-b[1])[0]; const yeni=v?v[0]:enYakin(u.f.userData.hedef); bak=yeni===bak?null:yeni; bakYaz() }
    return }
  if(!t.oynadi){ if(e.type==='pointerup'){ const i=altinda(e); if(i>=0) git(i); else { const v=esyalar.find(o=>isin.intersectObject(o.e,true).length); if(v) v.sal.v=2.6 } } return }
  rafaGit(hedefX+clamp(t.v*.28,-3,3))
}
tuval.onpointerup=tuval.onpointercancel=birak
tuval.onpointerleave=()=>{ uzeri=-1; uyan() }
tuval.addEventListener('wheel',e=>{ if(acik>=0||enCok<=.01||window.gomulu&&Math.abs(e.deltaY)>=Math.abs(e.deltaX))return; e.preventDefault(); rafaGit(hedefX+(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*.01) },{passive:false})
bul('#kaydir').children[0].onclick=()=>rafaGit(hedefX-adim); bul('#kaydir').children[1].onclick=()=>rafaGit(hedefX+adim)
bul('#kapat').onclick=()=>git(-1); bul('#onceki').onclick=()=>git(acik-1); bul('#sonraki').onclick=()=>git(acik+1)
bul('#gorunum').onclick=e=>{ const g=e.target.dataset.g; if(g) gorunumSec(g) }
bul('.raflar header nav a[aria-current]').onclick=e=>{ e.preventDefault(); if(acik>=0) git(-1) }
onkeydown=e=>{ if(acik<0)return; if(e.key==='Escape'){ if(bak){ bak=null; bakYaz() } else git(-1) } else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){ e.preventDefault(); git(acik+(e.key==='ArrowLeft'?-1:1)) } }

// Parmak figürün boşluğuna denk gelirse en yakın figür seçilir
function enYakin(h){
  const px=f=>{ const p=f.userData.p, o=f.localToWorld(new THREE.Vector3(0,p.m.boy/2,0)), k=f.localToWorld(new THREE.Vector3(0,p.m.boy,0)).project(kamera); o.project(kamera); const x=(o.x-(fare.x*2-1))*innerWidth, y=(o.y-(1-fare.y*2))*innerHeight; return Math.hypot(x,y)/Math.abs((k.y-o.y)*innerHeight) }
  const [f,d]=h.map(f=>[f,px(f)]).sort((a,b)=>a[1]-b[1])[0]; return d<1.05?f:null
}
// Yaklaşılan figürün kendi adı ve tek cümlesi görünür
function bakYaz(){ for(const e of [bul('#bilgi'),bul('#sahnealt')]) e.classList.toggle('yakin',!!bak); const m=bak?.userData.m||urunler[acik].m; adYaz(m.ad); bul('#kim').textContent=m.kim; bul('#bilgi').scrollTop=0; uyan() }
// ---- Çizim. Hareket yokken durur, pil harcamaz.
let once=0
function kare(ms){
  requestAnimationFrame(kare)
  const dt=clamp((ms-once)/1000,.001,.04); once=ms
  const sallan=acik>=0&&(!dokundu||!!urunler[acik]?.f.userData.oynat)&&!sakin.matches
  if(!tut&&acik<0&&kayiyor()) return
  if(!tut&&!sallan&&((bosta+=dt)>3.5||bosta>.1&&yerlesti())) return
  cizim(ms,dt,sallan)
}
function cizim(ms,dt,sallan){
  yay(kay,hedefX,dt,150,20); raflar.position.x=raflar.userData.sol-kay.x
  yay(ac,acik>=0?1:0,dt,acik>=0?120:190,acik>=0?14:26)
  const k=clamp(ac.x); perde.material.opacity=k*.985; perde.visible=zemin.visible=k>.004
  zemin.scale.setScalar(Math.max(.001,ac.x*S.s))
  const dev=urunler[acik]?.genis?urunler[acik]:null; let cakti=0
  // Yakın bakış: geniş ekranda yazı çekilir, maket bütün ekrana yayılır, hiçbir parçası kesilmez. Telefonda gök büyür, seçilen figür öne gelir.
  const yk=clamp(yay(yakin,bak?1:0,dt,70,17)), git_=(a,b)=>a+(b-a)*yk, genN=S.dar?S.gen:git_(S.gen,S.genB), yayN=git_(S.yay,S.yayB), solX=S.dar?S.x:git_(S.x,0)
  yay(bakis,bak&&!S.dar?-bak.userData.p.x*.13:0,dt,60,15); if(bak) sonBak=bak.userData.p
  zemin.position.x=solX; zemin.rotation.z=EGIM*solX/(kamera.position.z-SAHNE_Z)
  for(const u of urunler) if(u.genis){ const g=u.f.userData.gok; g.visible=dev===u; g.scale.x=yayN; u.f.userData.oran.value=yayN }
  gunes.scale.set(dev?yayN*1.005:1,1,1)
  kilY+=((gorunum==='kil'?2.4:-.2)-kilY)*(1-Math.exp(-dt*3.4)); silY+=((gorunum==='siluet'?1:0)-silY)*(1-Math.exp(-dt*9))
  for(const o of esyalar){ yay(o.sal,0,dt,190,5); o.e.rotation.z=o.sal.x*.9 }
  urunler.forEach((u,i)=>{
    const a=i===acik, h=i===uzeri&&!tut
    yay(u.cik,a?1:0,dt,a?85:130,a?13:21)
    yay(u.egY,h?-.16:0,dt,170,12); yay(u.egX,h?.16:0,dt,170,12)
    const c=u.cik.x, q=clamp(c), g=u.g
    g.rotation.y=u.yuva.don+u.egY.x; g.position.z=u.egX.x*1.6
    if(u.genis) u.kapak.visible=c<.05; else u.kapak.rotation.y=-clamp(c*2.4)*1.75
    if(!(tut&&a)){ u.aci+=u.hiz*dt; u.hiz*=Math.exp(-dt*1.5) }
    if(!a) u.aci*=Math.exp(-dt*7)
    yay(u.bur,clamp(-u.hiz*.075,-1,1),dt,130,6.5)
    if(tut&&a) u.hiz*=Math.exp(-dt*9)
    const salin=a&&sallan&&!dokundu?Math.sin(ms*.0009)*.3*q:0
    const ic=u.genis?Math.min(6.6/u.m.en,2.3/u.m.boy):Math.min(.62,1.38/u.m.boy,1.36/u.m.en), yan=u.genis?Math.abs(Math.sin(u.aci)):0, s=ic+(S.s*(u.genis?genN*(1-.27*yan):1)-ic)*c, ez=clamp(u.cik.v*.02,-.1,.1)
    const x=raflar.position.x+u.yuva.x, y=u.yuva.y+.05, z=.0+g.position.z
    u.f.position.set(x+((u.genis?solX:S.x)-x)*c, y+(S.y-y)*c+Math.sin(q*Math.PI)*.7, z+(SAHNE_Z-z)*c); if(u.genis) u.f.position.y+=(.12*yan-S.in)*S.s*q
    u.f.scale.set(s*(1-ez*.5),s*(1+ez),s*(1-(1-Math.min(1,(u.genis?1.08:.74)/(u.m.derin*ic)))*(1-q)))
    u.f.rotation.set(EGIM*q,u.egY.x+u.yuva.don*(1-q)+u.aci+salin+(u.genis?bakis.x*q:0),0)
    const v=u.f.userData.u; v.burul.value=u.genis?0:u.bur.x; v.kil.value=a?kilY:-.2; v.sil.value=a?silY:0
    if(a&&u.f.userData.oynat){ // diorama: tıklanan figüre yaklaş
      if(sallan) cakti=u.f.userData.oynat(ms,q*(S.dar?1:1-.75*yk))
      const p=sonBak, tn=u.f.userData.hedef.at(-1), pt=tn.userData.p; kaide.visible=false
      if(p&&S.dar&&yk>.001){ // telefon: seçilen figüre yaklaş, tanrı onun yanına süzülsün
        const w=yk, b=1+w*.62, aci=u.f.rotation.y; if(p!==pt) tn.position.x=pt.x+(p.x*.52-pt.x)*w
        yakinX.x=(p.x*Math.cos(aci)+p.z*Math.sin(aci))*s; yakinY.x=(p===pt?.95:.62)*s
        u.f.scale.multiplyScalar(b); u.f.position.x-=yakinX.x*w*b; u.f.position.y+=(.74*S.s-yakinY.x*b)*w
      }else tn.position.x=pt.x
    }else if(a) kaide.visible=true
    u.f.visible=a||ac.x<.985 // perde kapanınca arkadaki figürler çizilmez
    // Havadaki figür perdenin ve sahnenin üstünde kalsın
    u.f.traverse(o=>{ if(o.isMesh){ o.renderOrder=(q>.02?12:0)+(o.userData.sira||0); o.material.transparent=q>.02||!!o.userData.sira } })
    if(a) kaide.rotation.y=u.aci+salin
  })
  // Dev maket açıkken stüdyo kararır, şimşek çakınca aydınlanır
  const los=dev?k:0; gokIsik.intensity=2.7-1.05*los+cakti*2.2; ana.intensity=2.4+.7*los+cakti*1.6
  cizer.render(sahne,kamera)
}
// Kopan bağlantı rafı düşürmesin: her dosya üç kez denenir, yine gelmeyen karakter raftan çıkar, yazı tipi gelmezse yedeği kullanılır.
const dene=async(is,kez=3)=>{ for(let i=1;;i++) try{ return await is() }catch(e){ if(i>=kez) throw e; await new Promise(r=>setTimeout(r,400*i)) } }
const yazi=(ad,yol)=>document.fonts.load('100px '+ad).catch(()=>dene(()=>new FontFace(ad,`url(${new URL(yol,import.meta.url)})`).load(),2).then(y=>document.fonts.add(y))).catch(e=>console.warn(ad+' yüklenemedi',e))
const model=k=>dene(()=>modelYukle(k,true)).catch(e=>{ console.error(k.ad+' yüklenemedi',e); return null })
Promise.all([Promise.all(KARAKTERLER.map(k=>k.diorama?null:model(k))).then(g=>KARAKTERLER.map((k,i)=>{ if(!k.diorama) return g[i]; try{ return dioramaModel(k,g) }catch(e){ console.error(k.ad,e); return null } })),yazi('Marker','../assets/marker.woff'),yazi('Kalam','../assets/kalam.woff')]).then(async([gelen])=>{
  const m=gelen.filter(Boolean)
  if(!m.length) throw new Error('Hiçbir model yüklenemedi')
  KARAKTERLER.splice(0,adet,...KARAKTERLER.filter((k,i)=>gelen[i])); adet=m.length
  const doku=bosDoku()
  for(let r=0;r<rafSayisi;r++){ rafKur(r); await nefes(); esyaDiz(r); await nefes() }
  const kurulan=[]; for(const [i,x] of m.entries()){ await sakinken(); kurulan.push(await urunKur(x,i)) } urunler=kurulan
  for(const i of YERLER.filter(i=>i<rafSayisi*KAC).slice(sade(adet))){ const y=yer(i), b=new THREE.Mesh(new THREE.PlaneGeometry(EN*.92,BOY*.92),new THREE.MeshBasicMaterial({map:doku,transparent:true})); b.position.set(y.x,y.y+BOY*.5,-DERIN/2+.05); raflar.add(b) }
  bul('#liste').replaceChildren(...KARAKTERLER.map((k,i)=>{ const li=document.createElement('li'), b=document.createElement('button'); b.textContent=k.ad+' kutusunu aç'; b.onclick=()=>git(i); b.onfocus=()=>{ if(b.matches(':focus-visible')){ uzeri=i; if(enCok>.01) rafaGit(raflar.userData.sol+yuva(i).x); uyan() } }; b.onblur=()=>{ uzeri=-1; uyan() }; li.append(b); return li }))
  // Ekran kartına parça parça gönder: tek seferde gidince sayfa donuyordu
  boyutla(); try{ await cizer.compileAsync(sahne,kamera) }catch{}
  const dokular=new Set; sahne.traverse(o=>{ for(const x of [o.material].flat()) for(const t of [x?.map,x?.normalMap]) if(t) dokular.add(t) }); for(const d of dokular){ await sakinken(); cizer.initTexture(d) }
  const agir=urunler.map(u=>u.f); for(const f of agir) f.visible=false
  for(const f of agir){ await sakinken(); f.visible=true; cizer.render(sahne,kamera) }
  bul('#durum').textContent=''
  boyutla(); kay.x=hedefX; yol(); addEventListener('hashchange',yol); addEventListener('resize',boyutla); window.kaliteDegisti=()=>{ boyutla(); cizim(0,.01,false) }; let bek; addEventListener('esya-hazir',()=>{ clearTimeout(bek); bek=setTimeout(()=>cizim(0,.01,false),250) }); cizim(0,.04,false); bosta=9; // ekrana gelmeden hazır olsun
  document.addEventListener('visibilitychange',uyan); requestAnimationFrame(kare)
}).catch(e=>{ bul('#durum').textContent='Modeller açılamadı. Sayfayı yenile.'; console.error(e) })
