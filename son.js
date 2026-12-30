// Final: yüze tıklayınca bütün bölümler ağzına akar, yüz şişer, boya gibi patlar, içinden Akış'ın CD'si çıkar ve oyun açılır.
// Süreler saniye. Bölümler gerçek sayfalardır, resim değil: içerik değişince final de değişir.
const YUTMA=2.6, SISME=3.3, ORTU=1.0, BITIS=2.3, OYUN_ADRES='oyun/akis/index.html?v=12', OYUN_CD='assets/oyunlar/akis.webp', RENKLER=['#23edff','#0566ff','#ff6a4d','#bd9dff','#fff2ff','#ff9fd6','#300432','#f4ff36']
let son=null
const agizYeri=(x,y,H)=>{ const k=H*1.15/512; return [x+77*k,y+108*k] }
akis.patla=()=>{
  if(son||A.engel) return
  if(sakin.matches){ oyunAc(OYUN_ADRES,OYUN_CD); return }
  gitBolum(B.length-1,true)
  son={b:performance.now(),yut:0,patladi:false,dondu:false,damla:Array.from({length:120},(_,i)=>({a:zar(i)*Math.PI*2,h:.5+zar(i+80)*1.25,r:.012+zar(i+160)**2*.045,renk:RENKLER[i%RENKLER.length],d:zar(i+240)*7,tur:i%13}))}
  document.documentElement.classList.add('final'); belge(B.at(-1))?.body.classList.add('akti'); dokun.style.display='none'
}
function bolumleriEm(t,ax,ay){ // her bölüm sarmal çizip ağza girer
  const n=B.length-1
  for(let j=0;j<n;j++){
    const s=B[j].k.style, q=ara((t-.25-j*.18)/1.15,0,1)
    if(q>=1){ if(s.visibility!=='hidden'){ s.visibility='hidden'; son.yut=t; u.vez=4 } continue }
    if(q<=0){ s.visibility='hidden'; continue }
    const e=q*q*(1.6-.6*q), a=j*2.4+.6+e*4.6, R=Math.hypot(A.G,A.Y)*.74*(1-e), x=ax+Math.cos(a)*R, y=ay+Math.sin(a)*R, b=.42*(1-e**3)+.004, uz=1+e*e*1.1, yon=Math.atan2(ay-y,ax-x)
    s.visibility='visible'; s.transform=`translate(${x-A.G/2}px,${y-A.Y/2+scrollY-j*boy()}px) rotate(${yon}rad) scale(${b*uz},${b/uz}) rotate(${Math.sin(j*3)*.25-yon+e*2}rad)`
  }
}
function emisCiz(t,ax,ay){ // ağza akan boya şeritleri ve bölümlerden kopan eşyalar
  const g=yumusak(ara(t/.5,0,1))*yumusak(ara((YUTMA+.15-t)/.45,0,1)); if(g<=0) return
  const D=Math.hypot(A.G,A.Y)*.62
  for(let i=0;i<13;i++) for(const kat of [0,1]){
    c.beginPath(); for(let k=0;k<=26;k++){ const q=k/26, a=i/13*Math.PI*2+t*2.3+q*2.5, r=D*(1-q)**1.35; c.lineTo(ax+Math.cos(a)*r,ay+Math.sin(a)*r) }
    c.lineCap='round'; c.setLineDash([D*.34,D*.17]); c.lineDashOffset=-t*D*1.9-i*47; c.lineWidth=(kat?0:9)+Math.min(A.G,A.Y)*(.018+zar(i)*.018)*g; c.strokeStyle=kat?RENKLER[[0,2,7,3,1,5,4,2,7,0,5,1,3][i]]:MUR; c.stroke()
  }
  c.setLineDash([])
  for(let i=0;i<46;i++){ const q=(t*.62+zar(i+9))%1, a=zar(i)*7+q*4.4, r=D*(1-q)**1.2, s=Math.min(A.G,A.Y)*.058*(.7+zar(i+50)*.6)*(1-q*q*.85)*g; c.save(); c.translate(ax+Math.cos(a)*r,ay+Math.sin(a)*r); c.rotate(a*2); parcaCiz(i,s,t); c.restore() }
}
function parcaCiz(i,s,t){ // bölümlerden kopan eşyalar
  i%=13; const R=RENKLER[(i*3+1)%6]; if(!i) return cdCiz(c,s,RENKLER[i%5],t); c.scale(s,s); if(i===1) return ucakCiz(c,'#fff2ff')
  KALEM(c,.12); c.fillStyle=R; const dik=(x,y,w,h,r=.1,f)=>{ if(f) c.fillStyle=f; c.beginPath(); c.roundRect(x,y,w,h,r); c.fill(); c.stroke() }, cz=(...n)=>{ c.beginPath(); n.forEach(q=>c.lineTo(...q)); c.stroke() }
  if(i===2){ dik(-1,-.65,2,1.3,.05,'#fff2ff'); cz([-1,-.65],[0,.15],[1,-.65]) }                                                          // zarf
  else if(i===3){ dik(-1.1,-.65,2.2,1.3,.12,'#f4ff36'); for(const x of [-.45,.45]){ c.beginPath(); c.arc(x,0,.24,0,7); c.stroke() } }      // kaset
  else if(i===4){ dik(-.8,-1.1,1.6,2.2,.04,'#ff987e'); c.fillStyle='#fff2ff'; c.beginPath(); c.arc(0,-.25,.42,0,7); c.fill(); c.stroke(); cz([-.45,.65],[.45,.65]) } // poster
  else if(i===5){ dik(-.55,-1.05,1.1,2.1,.22,'#fff2ff'); dik(-.36,-.78,.72,1.45,.06,'#0566ff') }                                       // telefon
  else if(i===6){ dik(-1.2,-.8,2.4,1.45,.14,'#bd9dff'); dik(-.98,-.6,1.96,1.02,.06,'#23edff'); cz([-.5,.98],[.5,.98]); cz([0,.65],[0,.98]) } // televizyon
  else if(i===7){ dik(-.75,-.4,1.5,1.35,.08,'#ff6a4d'); c.beginPath(); c.arc(0,-.4,.38,Math.PI,0); c.stroke() }                       // çanta
  else if(i===8){ dik(-.55,.25,1.1,.8,.08,'#ff6a4d'); dik(-.32,-1.05,.64,1.3,.32,'#34b98f'); cz([.32,-.2],[.7,-.2],[.7,-.65]) }        // kaktüs
  else if(i===9){ dik(-.14,-.2,.28,1.35,.1,'#f4ff36'); c.fillStyle='#ff9fd6'; c.beginPath(); c.moveTo(-.26,-.2); c.quadraticCurveTo(-.4,-.8,0,-1.25); c.quadraticCurveTo(.4,-.8,.26,-.2); c.closePath(); c.fill(); c.stroke() } // fırça
  else if(i===10) yildiz(0,0,1.2,'#f4ff36',.12)
  else{ c.font='2.3px Marker'; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=.42; const h=i===11?'U':'T'; c.strokeText(h,0,0); c.fillText(h,0,0) } // adından harfler
}
function yildiz(x,y,r,renk,kalem=4){ // dört uçlu parıltı
  if(r<=0) return; c.beginPath(); for(let i=0;i<4;i++){ const a=i*Math.PI/2-Math.PI/2, b=a+Math.PI/4; if(!i) c.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r); const e=a+Math.PI/2; c.quadraticCurveTo(x+Math.cos(b)*r*.16,y+Math.sin(b)*r*.16,x+Math.cos(e)*r,y+Math.sin(e)*r) } c.closePath(); c.fillStyle=renk; KALEM(c,kalem); c.stroke(); c.fill()
}
// ---- Tıklanmayı bekleyen yüz: arkasında nefes alan renkli ışık, çevresinde parıltılar, camlarda gezen ışık
const uzerinde=(x,y,H)=>Math.hypot(fx-x,fy-y)<H*.62
let ilgi=0
function davetArka(ms,k,x,y,H){
  const t=sakin.matches?1:ms/1000, nab=Math.max(0,Math.sin(t*2.6))**3; ilgi+=((uzerinde(x,y,H)?1:0)-ilgi)*.12
  for(const [i,renk] of ['#0566ff','#ff6a4d','#23edff','#f4ff36'].entries()){ const r=H*(1.2-i*.135+nab*(.09-i*.012)+ilgi*.13)*k, n=16; c.beginPath()
    for(let m=0;m<=n*2;m++){ const a=m/n*Math.PI+t*(i%2?-.16:.2)+i, q=r*(m%2?.87:1); c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q) } c.closePath(); c.fillStyle=renk; c.fill(); KALEM(c,5); c.stroke() }
}
function davetOn(ms,k,x,y,H){
  const t=sakin.matches?1:ms/1000
  for(let i=0;i<11;i++){ const z=t*.62+zar(i+3), v=z%1, no=Math.floor(z), a=zar(i*5+no)*Math.PI*2, r=H*(.68+zar(i+no*3)*.75); yildiz(x+Math.cos(a)*r,y+Math.sin(a)*r,Math.sin(v*Math.PI)*H*(.07+zar(i)*.085)*k,['#fff2ff','#f4ff36','#23edff','#ff9fd6'][i%4]) }
  const g=(t*.42)%1; if(g<.4){ const [gx,gy]=[[.02,-.09],[.19,-.17]][Math.floor(t*.42)%2]; yildiz(x+gx*H,y+gy*H,Math.sin(g/.4*Math.PI)*H*.1*k,'#fffaff',1.5) }
}
// ---- Eldiven: açılıştaki el yüze iki kez basar gibi yapar, yüz yaylanır. Fare yüze gelince çekilir.
const elResim=new Image; elResim.src='assets/hand.png'
const BASLAR=[.5,.95], TUR=2.7 // saniye: iki dokunuş ve bir turun süresi
const basim=ms=>sakin.matches?0:Math.max(...BASLAR.map(b=>{ const q=((ms/1000)%TUR-b)/.34; return q>0&&q<1?Math.sin(q*Math.PI):0 }))
let elKacti=0
function elCiz(ms,k,x,y,H){
  if(!elResim.complete) return
  const t=sakin.matches?0:(ms/1000)%TUR, p=basim(ms), fare=(sx||sy)&&matchMedia('(hover:hover)').matches&&uzerinde(x,y,H); elKacti+=((fare?1:0)-elKacti)*.12
  const ux=x+H*.27, uy=y+H*.33, geri=H*((1-p)*(.2+Math.sin(ms/420)*.02)+(1-k)*2.4+elKacti*2.4), a=.82, o=H*.88/600
  for(const b of BASLAR){ const q=(t-b-.12)/.42; if(q<=0||q>=1||elKacti>.3) continue // basınca sıçrayan çizgiler
    for(let i=0;i<7;i++){ const g=a+Math.PI+(i-3)*.62, r1=H*(.1+q*.2), r2=r1+H*.13*(1-q); for(const [w,f] of [[H*.055,MUR],[H*.028,i%2?'#23edff':'#ff6a4d']]){ c.beginPath(); c.moveTo(ux+Math.cos(g)*r1,uy+Math.sin(g)*r1); c.lineTo(ux+Math.cos(g)*r2,uy+Math.sin(g)*r2); KALEM(c,w*(1-q*.6),f); c.stroke() } } }
  c.save(); c.translate(ux+Math.cos(a)*geri,uy+Math.sin(a)*geri); c.rotate(a); c.scale(o,o); c.translate(-22,-208); c.lineCap='butt'
  for(const [w,f] of [[106,ACIK],[79,KOYU]]){ c.beginPath(); c.moveTo(514,289); c.lineTo(2600,289); c.lineWidth=w; c.strokeStyle=f; c.stroke() }
  c.drawImage(elResim,0,0); c.restore()
}
function finalYuz(ms,t,x,y,H){
  const ac=t<YUTMA?yumusak(ara(t/.35,0,1)):yumusak(ara((YUTMA+.18-t)/.18,0,1)), sis=yumusak(ara((t-YUTMA)/(SISME-YUTMA),0,1)), tit=sis*sis*H*.035
  const b=1+ara(t/YUTMA,0,1)*.16+sis*.4+Math.sin(t*26)*.02*sis+Math.max(0,.12-(t-son.yut))*.9*(t<YUTMA+.2), k=H*1.15/512*b
  c.save(); c.translate(x+Math.sin(ms*.11)*tit,y+Math.cos(ms*.13)*tit); c.rotate(Math.sin(t*9)*.035*(1-sis)+Math.sin(ms*.05)*.05*sis); c.scale(k*(1+sis*.13),k*(1-ac*.03)); c.translate(-256,-256)
  if(cikartma) c.drawImage(cikartma,-24,-24)
  c.drawImage(YUZ[ac>.02?'11':'10'],0,0)
  for(const [gx,gy] of [[255,219],[347,184]]){ // gözler ağza, sonra birbirine bakar
    c.save(); c.translate(gx,gy); c.scale(1.18+sis*.3,1.18+sis*.3); c.rotate(-.42); c.fillStyle='#faebf6'; c.beginPath(); c.ellipse(0,0,21,24,0,0,7); c.fill()
    c.translate(sis>.1?(gx<300?9:-9):6,sis>.1?0:11); c.rotate(.42); c.beginPath(); c.ellipse(0,0,20,22,-.42,0,7); c.clip(); c.drawImage(normal,gx-22,gy-23,44,46,-22,-23,44,46); c.restore() }
  if(ac>.02){ c.save(); c.translate(333,364); c.rotate(-.3); c.fillStyle=KOYU; c.beginPath(); c.ellipse(0,0,26+34*ac,31+27*ac,0,0,7); c.fill(); c.strokeStyle=RENKLER[0]; c.lineWidth=5; for(let i=0;i<3;i++){ const q=(t*2.2+i/3)%1; c.globalAlpha=ac*(1-q)*.0+ac*q*.9; c.beginPath(); c.ellipse(0,0,(56*(1-q)+3)*ac,(54*(1-q)+3)*ac,0,0,7); c.stroke() } c.restore() }
  if(sis>.05) for(const [gx,gy,r] of [[232,352,34],[418,296,28]]){ c.globalAlpha=sis; c.fillStyle='#ff9fd6'; c.beginPath(); c.ellipse(gx,gy,r*(.7+sis*.5),r*(.5+sis*.4),-.35,0,7); c.fill(); c.globalAlpha=1 }
  c.restore()
}
function patlamaCiz(t,x,y,H){ // t: patladıktan sonra geçen süre
  const D=Math.hypot(A.G,A.Y)*.62
  if(!son.dondu) RENKLER.forEach((renk,i)=>{ // üst üste açılan boya lekeleri; sonuncusu açılış sayfasının sarısı
    const q=ara((t-i*.085)/.55,0,1); if(!q) return; const R=D*1.32*(1-(1-q)**2.4), n=22, w=[]
    for(let m=0;m<n;m++) w.push(R*(1+(m%2?.17:-.05)*(.55+zar(m+i*31)*.9)))
    c.beginPath(); for(let m=0;m<=n;m++){ const a=(m/n)*Math.PI*2+i*.5, a2=a+Math.PI/n, r=w[m%n], r2=(r+w[(m+1)%n])/2, p=[x+Math.cos(a)*r,y+Math.sin(a)*r], o=[x+Math.cos(a2)*r2,y+Math.sin(a2)*r2]; m?c.quadraticCurveTo(...p,...o):c.moveTo(...o) }
    c.fillStyle=renk; c.fill(); KALEM(c,8); c.stroke()
  })
  for(const d of son.damla){ const q=t/BITIS; if(q>=1) break; const y0=D*1.5*d.h*(1-Math.exp(-t*2.6)), dx=x+Math.cos(d.a)*y0, dy=y+Math.sin(d.a)*y0+A.Y*.62*t*t, r=Math.min(A.G,A.Y)*d.r*1.35
    if(dy>A.Y+r*3||dx<-r*3||dx>A.G+r*3) continue; c.save(); c.translate(dx,dy); c.rotate(d.d+t*(d.d-3.5)); d.tur<7?parcaCiz(d.tur+(d.a*4|0),r*1.5+8,t):(KALEM(c,5),c.fillStyle=d.renk,c.beginPath(),c.ellipse(0,0,r*(1+Math.exp(-t*3)),r,0,0,7),c.fill(),c.stroke()); c.restore() }
  c.save(); c.translate(x+A.G*.1*t,y-A.Y*1.05*t+A.Y*1.15*t*t); c.rotate(t*7); c.scale(H*1.3/512,H*1.3/512); gozlukCiz(); c.restore()
}
function sonBitir(){ for(const o of B){ o.k.style.transform=o.k.style.visibility='' } belge(B.at(-1))?.body.classList.remove('akti'); document.documentElement.classList.remove('final') }
function sonCiz(ms){ // adam.js her karede çağırır; false dönerse normal çizim sürer
  if(!son) return false
  const t=(performance.now()-son.b)/1000, P=DURAK.at(-1).yer(), [ax,ay]=agizYeri(P.x,P.y,P.H)
  if(t<SISME){ bolumleriEm(t,ax,ay); emisCiz(t,ax,ay); finalYuz(ms,t,P.x,P.y,P.H); return true }
  const s=t-SISME
  if(!son.dondu&&s>=ORTU){ son.dondu=true; sonBitir(); Object.assign(u,{mod:'yol',tepki:null,gozluk:1,gz:null}); ilkKare=true; oyunAc(OYUN_ADRES,OYUN_CD) } // oyundan dönünce yüz yine burada bekler
  patlamaCiz(s,P.x,P.y,P.H); if(s>=BITIS){ son=null } return true
}
