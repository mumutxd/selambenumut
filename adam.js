// Akışın içindeki adam: kafa, beden ve yaylı kollar bacaklar. Kaydırdıkça bölümden bölüme düşer.
// Birim H = kafa boyu. Noktalar gövde ortasına göre [x,y]; y aşağı. b: 0 sadece kafa, 1 tam beden.
const tv=document.querySelector('#adam'), c=tv.getContext('2d'), dokun=document.querySelector('#dokun'), KOYU='#310633', ACIK='#fff2ff', KUMAS='#17101c', DIKIS='#8f7aa8'
const resim=a=>{ const r=new Image; r.src='assets/'+a+'.webp'; return r }, normal=resim('normal'); let cikartma=null
normal.onload=()=>{ const a=document.createElement('canvas'), b=document.createElement('canvas'); a.width=a.height=b.width=b.height=560; const x=a.getContext('2d'), y=b.getContext('2d')
  x.drawImage(normal,24,24); x.globalCompositeOperation='source-in'; x.fillStyle=ACIK; x.fillRect(0,0,560,560); for(let i=0;i<32;i++) y.drawImage(a,Math.cos(i*Math.PI/16)*11,Math.sin(i*Math.PI/16)*11); cikartma=b }
// Akıştaki yüzler: gözlüklü/gözlüksüz, yarım gülüşlü/şaşkın. Çizim aynı, üstü kapatılıp yeniden çizilir
const TEN='#fcedf7', YUZ={}, POZR={dur:resim('poz/dur'),dusus:resim('poz/dusus')}
const GOZLUK=[[183,287],[204,269],[240,249],[298,230],[312,228],[333,218],[352,203],[397,185],[409,210],[418,240],[402,255],[376,260],[350,253],[338,240],[322,242],[314,251],[309,276],[291,301],[262,313],[234,312],[214,299],[206,294],[188,303]]
normal.addEventListener('load',()=>{ for(const g of [0,1]) for(const s of [0,1,2]){
  const k=document.createElement('canvas'); k.width=k.height=512; YUZ[g+''+s]=k; const x=k.getContext('2d'), dolu=n=>{ x.fillStyle=TEN; x.beginPath(); n.forEach(p=>x.lineTo(...p)); x.closePath(); x.fill() }
  x.drawImage(normal,0,0); dolu([[240,334],[246,321],[300,321],[340,312],[370,297],[389,279],[400,276],[410,288],[415,330],[406,376],[376,406],[330,414],[290,407],[252,370]])
  if(!g) dolu(GOZLUK); x.strokeStyle=x.fillStyle=KOYU; x.lineCap=x.lineJoin='round'
  if(!g){ x.lineWidth=9; x.beginPath(); x.moveTo(322,226); x.quadraticCurveTo(352,238,334,256); x.quadraticCurveTo(322,264,312,256); x.stroke() }
  if(s===2){ x.save(); x.translate(333,362); x.rotate(-.36); x.beginPath(); x.roundRect(-48,-21,96,42,15); x.fillStyle='#fffaff'; x.fill(); x.lineWidth=10; x.stroke(); x.lineWidth=6; x.beginPath(); for(const d of [-26,0,26]){ x.moveTo(d,-18); x.lineTo(d,18) } x.moveTo(-44,1); x.lineTo(44,1); x.stroke(); x.restore() }
  else if(s){ x.save(); x.translate(338,360); x.rotate(-.3); x.beginPath(); x.ellipse(0,0,24,31,0,0,7); x.fill(); x.fillStyle='#caabf2'; x.beginPath(); x.ellipse(0,15,13,9,0,0,7); x.fill(); x.restore() }
  else{ x.lineWidth=13; x.beginPath(); x.moveTo(284,366); x.bezierCurveTo(318,374,360,356,383,322); x.stroke(); x.lineWidth=9; x.beginPath(); x.moveTo(371,314); x.quadraticCurveTo(388,314,394,328); x.stroke(); x.lineWidth=7; x.beginPath(); x.moveTo(322,393); x.quadraticCurveTo(342,392,354,383); x.stroke() }
} })
function gozlukCiz(){ // düşen gözlük, yüz ölçüsünde, ortası 0,0
  const yol=()=>{ c.beginPath(); c.moveTo(-112,30); c.lineTo(-92,12); c.lineTo(4,-26); c.lineTo(36,-36); c.lineTo(100,-68); c.lineTo(122,-14); c.bezierCurveTo(104,14,56,12,42,-14); c.quadraticCurveTo(26,-18,16,-4); c.bezierCurveTo(12,64,-66,78,-90,42); c.lineTo(-108,50); c.closePath() }
  c.lineJoin='round'; yol(); c.strokeStyle=ACIK; c.lineWidth=20; c.stroke(); c.fillStyle=KOYU; c.fill(); c.strokeStyle=ACIK; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(-52,14); c.lineTo(-24,2); c.moveTo(78,-40); c.lineTo(100,-50); c.stroke()
}
const sec=(i,q)=>belge(B[i])?.querySelector(q)?.getBoundingClientRect()
const T=()=>performance.now()/1000, dar=()=>A.G<A.Y
const arada=(t,her,sure)=>{ const q=t%her; return q<sure?Math.sin(Math.PI*q/sure)**.5:0 }   // her X saniyede bir, kısa süre
const CEP=[[-.27,.26],[.27,.26]]
// Her bölümde durduğu yer. yer(): bölümün içindeki konum; poz(t): o anki hali; cep: hangi el cepte
const DURAK=[
  // Açılış: harflerin üstünde ayakta. Yeri ve boyu main.js'ten gelir, ilk düşüşte aynı çizim kullanılır (dususCiz)
  {r:0, yer:()=>{ const q=pencere(B[0])?.adamYeri?.()||{x:A.G/2,y:A.Y*.8,boy:A.Y*.7}, H=q.boy/2.95; return {x:q.x,y:q.y+q.boy*.014-H*1.47,H} }, poz:()=>({b:1,kr:0,k:CEP,cep:[1,1],a:[[-.2,1.4],[.2,1.4]]})},
  // Posterler: dirseğine yaslanmış uzanıyor, bir dizi havada
  {r:-1.45, yer:()=>{ const H=dar()?A.G*.125:A.Y*.115; return {x:dar()?A.G*.3:Math.max(A.G*.125,H*1.75),y:A.Y-H*.52,H} },
    poz:t=>({b:1,kr:1.32+Math.sin(t*.8)*.03,kx:.24,k:[[-.12,-1.02],[.5,.62]],cep:[0,0],a:[[-.2,1.42],[-.12,.98+Math.sin(t*1.6)*.02]]})},
  // Kurumsal Kimlik: çatıda, eller cepte, arada gözlüğünü düzeltir
  {r:0, yer:()=>{ const l=belge(B[2])?.querySelectorAll('.ayak')[dar()?0:1]?.getBoundingClientRect(), H=dar()?A.G*.15:A.Y*.082; return l?{x:l.left,y:l.top-H*1.47,H}:{x:A.G*.7,y:A.Y*.25,H} },
    poz:t=>{ const g=arada(t,7,1.7); return {b:1,kr:Math.sin(t*.9)*.04-g*.08,k:[CEP[0],nokta(CEP[1],[.4,-.86],g)],cep:[1,g<.12?1:0],a:[[-.24,1.4],[.2,1.4]]} }},
  // Video: sadece kafa, video çalarken ritim tutuyor
  {r:.16, yer:()=>{ const l=sec(3,'.kapak'), H=dar()?A.G*.2:A.Y*.15; return {x:dar()?A.G*.13:A.G*.1,y:(l?l.top:A.Y*.79)-H*.45,H} },
    poz:t=>({b:0,kr:belge(B[3])?.body?.classList.contains('oynuyor')?Math.sin(t*6)*.13:Math.sin(t*.9)*.04,k:CEP,cep:[1,1],a:[[-.2,1.4],[.2,1.4]]})},
  // Oyunlar: bilgisayar başında oynuyor. Masa ve koltuk aynı ölçüyle çizilir (masaCiz)
  {r:.05, yer:()=>{ const l=sec(4,'#pc'); if(!l) return {x:A.G*.75,y:A.Y*.7,H:A.Y*.1}; const H=l.width/2.75; return {x:l.left+H*.6,y:l.top-H*1.08,H} },
    poz:t=>{ const o=arada(t,6,1.6); return {b:1,kr:.05+Math.sin(t*2.3)*.03+o*.08,kx:.06+o*.1,sal:o*.05,yan:1,k:[[.66+Math.sin(t*9)*.03,.03+Math.max(0,Math.sin(t*17))*-.04],[.96+Math.sin(t*3.1)*.06,.05]],cep:[0,0],a:[[.5,1.04],[.76,1.04+Math.max(0,Math.sin(t*7))*-.05]]} }},
  // Karakterler: komik olan bu, kutuya kafa üstü dalmış
  {r:Math.PI, yer:()=>{ const H=dar()?A.G*.13:A.Y*.115; return {x:A.G*(dar()?.84:.82),y:A.Y+H*.22,H} },
    poz:t=>({b:1,kr:0,k:[[-.1,-1.5],[.1,-1.5]],cep:[0,0],a:[[-.26+Math.sin(t*1.6)*.05,1.36],[.3,1.2+Math.sin(t*2.4)*.13]]})},
  // İletişim: posta kutusuna yaslanmış, bacak bacak üstünde, arada el sallar
  {r:.07, yer:()=>{ const l=sec(6,'#kutu'); if(!l) return {x:A.G*.75,y:A.Y*.75,H:A.Y*.13}; const H=l.height/1.72; return {x:l.left-H*.5,y:l.bottom-H*1.46,H} },
    poz:t=>{ const g=arada(t,5,2); return {b:1,kr:-.06+Math.sin(t*1.1)*.03+g*.05,k:[nokta(CEP[0],[-.72+Math.sin(t*11)*.12*g,-.85],g),[.78,-.3]],cep:[g<.12?1:0,0],a:[[.2,1.43],[-.12,1.43]]} }},
  // Final: açılıştaki gibi yalnız yüz, ortada
  {r:0, yer:()=>({x:A.G/2,y:A.Y/2,H:Math.min(A.Y*.46,A.G*.61)/1.15}), poz:t=>({b:0,kr:Math.sin(t*2)*.03+Math.sin(t*22)*.05*arada(t,2.4,.55),k:CEP,cep:[1,1],a:[[-.2,1.4],[.2,1.4]]})},
]
// Geçişlerdeki hali, her biri ayrı: i. bölümden sonrakine
const YOL=[
  t=>({k:CEP,cep:[1,1],a:[[-.16,1.42],[.3,1.12]],r:Math.sin(t*1.4)*.08}),                             // kâğıtların arasından elleri cepte süzülür
  t=>({k:[CEP[0],[.3,-1.2]],cep:[1,0],a:[[-.2,1.4],[.2,1.4]],r:Math.sin(t*1.7)*.07,esya:'tabela'}),     // zincirli tabelanın üstünde iner
  t=>({k:[CEP[0],[.4,-.86]],cep:[1,0],a:[[-.2,1.4],[.24,1.2]],r:-.12,iz:1}),                            // ağır çekim, ardında kareler
  t=>({k:[[-.85,-.42],[.82,-.2]],cep:[0,0],a:[[-.5,1.12],[.46,1.12]],r:Math.sin(t*1.8)*.12,esya:'cd'}),    // CD'nin üstünde kayar
  t=>({k:[[-.16,-1.42],[.16,-1.42]],cep:[0,0],a:[[-.2+Math.sin(t*9)*.13,1.34],[.16+Math.sin(t*9+2.4)*.13,1.38]],r:2.82+Math.sin(t*5)*.09}), // masaya yapışmış, masa onu aşağı çekiyor
  t=>({k:[CEP[0],[.5,.2]],cep:[1,0],a:[[.62,.98+Math.sin(t*3)*.05],[.86,.86+Math.sin(t*3+1.5)*.05]],r:-.1+Math.sin(t*1.6)*.09,yan:1,esya:'ucak'}), // kâğıt uçağın üstünde oturur
  t=>({k:CEP,cep:[1,1],a:[[-.2,1.42],[.26,1.2]],r:Math.sin(t*1.3)*.07}), // elleri cepte büyüyerek yaklaşır
]
const u={mod:'yol',x:0,y:0,vx:0,vy:0,r:0,dr:0,vr:0,H:100,b:0,kr:0,kx:0,agiz:0,gul:0,bekle:0,t:0,ez:0,vez:0,uc:[]}
let fx=A.G/2, fy=A.Y/2, bakX=0, bakY=0, ilkKare=true
const don=(x,y,r)=>[x*Math.cos(r)-y*Math.sin(r),x*Math.sin(r)+y*Math.cos(r)]
const nokta=(p,q,w)=>[kar(p[0],q[0],w),kar(p[1],q[1],w)]
function hedefBul(){
  const n=DURAK.length-1, s=ara(A.s,0,n), i=Math.min(n-1,Math.floor(s)), f=s-i, p=DURAK[i], q=DURAK[i+1], t=sakin.matches?2:T()
  const bas=i?.12:.02, e=sakin.matches?+(f>.5):yumusak(ara((f-bas)/((i===4?.985:.88)-bas),0,1)), P=p.yer(), Q=q.yer(), w=sakin.matches?0:yumusak(Math.min(1,Math.sin(Math.PI*e)*1.7))
  const pp=p.poz(t), qp=q.poz(t), z=e<.5?pp:qp, y=YOL[i](t), H=i===3||i===6?kar(P.H,Q.H,e*e*e):kar(P.H,Q.H,Math.min(1,e*1.6))
  let Yy=kar(P.y-f*A.Y,Q.y+(1-f)*A.Y,e); if(i===3) Yy=kar(Yy,(1-f)*A.Y-A.Y*.15-H*1.2+Math.sin(t*2)*8,w)
  if(i===3) Yy=kar(Yy,Math.max(Yy,H*1.65),w) // kafası ekrandan çıkmasın
  if(i===4) Yy=kar(Yy,A.Y*.33,w)
  if(i===5) Yy=kar(Yy,A.Y*.42+Math.sin(t*2)*9,w)
  const takla=i||sakin.matches?0:-Math.PI*2*yumusak(ara((e-.24)/.5,0,1)) // açılıştan düşerken bir tur döner
  return {i,e,yan:kar(pp.yan||0,qp.yan||0,e)*(1-w)+(y.yan||0)*w,x:kar(P.x,Q.x,e)+Math.sin(e*Math.PI)*A.G*[.08,0,.05,-.06,.03,-.16,-.04][i],y:Yy,H,r:kar(kar(p.r,q.r,e)+kar(pp.sal||0,qp.sal||0,e),y.r??kar(p.r,q.r,e),w)+takla,b:ara(kar(pp.b,qp.b,e)+w*.8,0,1),kr:kar(pp.kr,qp.kr,e),kx:kar(pp.kx||0,qp.kx||0,e),
    k:z.k.map((h,j)=>nokta(h,y.k[j],w)),a:z.a.map((h,j)=>nokta(h,y.a[j],w)),cep:w>.5?y.cep:z.cep,halat:z.halat?1-w:0,esya:y.esya,iz:y.iz?w:0,w}
}
const carp=v=>{ u.vez=-Math.min(9,v*.006); u.gul=performance.now()+260 }
// ---- Tepkiler. Tıklayınca gözlük düşer, şaşırır. Hızlı çarpınca köşeye çekilir.
Object.assign(u,{tepki:null,gozluk:1,sas:0,gz:null,yur:0})
const finalde=()=>A.s>B.length-1.2
const oturuyor=()=>Math.abs(A.s-4)<.12
function tepkiVer(ad){ if(u.tepki||sakin.matches) return; u.tepki={ad,t:0}; if(ad==='kiz'){ u.vez=5; return } u.vez=4; const [x,y]=don(u.kx*u.b,-.9*u.b,u.r), alt=Math.abs(A.s-5)<.4; u.gozluk=0; u.gz={x:u.x+x*u.H,y:u.y+y*u.H,vx:(Math.random()<.5?-1:1)*u.H*1.3,vy:alt?-A.Y*1.75:-u.H*6,r:0,vr:5} }
akis.sevin=()=>{ if(u.mod!=='yol'||u.tepki||sakin.matches) return; u.tepki={ad:'sevin',t:0}; u.vez=-6; u.gul=performance.now()+700 }
function koseyeGit(){ const m=u.H*.75, sol=fx>u.x; let x=sol?m:A.G-m; if(Math.abs(x-u.x)<u.H) x=sol?A.G-m:m; Object.assign(u,{mod:'kose',tepki:null,gozluk:1,gz:null,kx0:x,bekle:0,vy:-520}) }
function eveDon(){ const h=u.hedef; Object.assign(u,{mod:'don',t:0,bx:u.x,by:u.y,dr:Math.atan2(Math.sin(u.r-h.r),Math.cos(u.r-h.r))}) }
function tepkiAdim(dt){ // el hedefi ve ağırlığı döner
  const q=u.tepki; if(!q) return null; q.t+=dt
  if(q.ad==='kiz'){ if(q.t>2){ u.tepki=null; return null } const v=Math.abs(Math.sin(q.t*11)); return {w:yumusak(ara(q.t/.12,0,1))*yumusak(ara((2-q.t)/.35,0,1)),k:[[.62,.05-v*.62],[.98,.05-(1-v)*.62]]} } // masayı yumruklar
  if(q.ad==='sevin'){ if(q.t>2.4){ u.tepki=null; return null } return {w:yumusak(ara(q.t/.15,0,1))*yumusak(ara((2.4-q.t)/.4,0,1)),k:[[-.62+Math.sin(q.t*14)*.16,-1.05],[.78,-.3]]} } // mektup gelince el sallar
  const g=u.gz, zemin=Math.min(A.Y-8,u.y+u.H*(u.b<.5||Math.abs(Math.sin(u.r))>.6?.42:1.36))
  if(!g){} // takıldı, elini indiriyor
  else if(q.t<2.1){ g.vy+=3000*dt; g.x+=g.vx*dt; g.y+=g.vy*dt; g.r+=g.vr*dt; if(Math.abs(A.s-5)>.4&&g.y>zemin&&g.vy>0){ g.y=zemin; g.vy*=-.35; g.vx*=.5; g.vr*=.3; if(Math.abs(g.vy)<90){ g.vy=g.vr=0; g.r*=.8 } } g.bx=g.x; g.by=Math.min(g.y,A.Y+u.H); g.br=g.r }
  else{ const [x,y]=don(u.kx*u.b,-.9*u.b,u.r), p=yumusak(ara((q.t-2.1)/.4,0,1)), hx=u.x+x*u.H, hy=u.y+y*u.H; g.x=kar(g.bx,hx,p); g.y=kar(g.by,hy,p)-Math.sin(Math.PI*p)*u.H*.5; g.r=kar(g.br,u.r+u.kr,p); if(p===1&&!u.gozluk){ u.gozluk=1; u.vez=-3; u.gz=null } }
  if(q.t>3.1){ u.tepki=null; return null }
  return q.t<1.9?{w:yumusak(ara(q.t/.18,0,1)),k:[[-.5,-.7],[.5,-.7]]}:{w:yumusak(ara((3.1-q.t)/.45,0,1)),k:[[-.27,.26],[.42,-.86]],cep:[1,0]}
}
const ASILI=[[-.4,.42],[.4,.42]]
let eskiH=null
function adim(dt){
  const h=hedefBul(); if(ilkKare||!eskiH){ Object.assign(u,{x:h.x,y:h.y}); eskiH=h; ilkKare=false } u.hedef=h
  const kf=1-Math.exp(-14*dt), evde=u.mod==='yol', dik=Math.round(h.r/Math.PI/2)*Math.PI*2-h.r, zemin=A.Y-u.H*1.58
  u.H=kar(u.H,h.H,A.s<1?1:kf); u.kr=kar(u.kr,evde?h.kr:0,kf); u.kx=kar(u.kx,evde?h.kx:0,kf)
  if(!evde&&u.mod!=='don'){ u.b=kar(u.b,1,kf); u.dr=kar(u.dr,dik+(u.mod==='tut'?ara(u.vx*.0004,-.45,.45):0),1-Math.exp(-12*dt)) }
  if(evde){ u.x+=h.x-eskiH.x; u.y+=h.y-eskiH.y; const g=1-Math.exp(-16*dt); u.x+=(h.x-u.x)*g; u.y+=(h.y-u.y)*g; u.dr*=Math.exp(-10*dt); u.b=kar(u.b,h.b,.35); u.vx=u.vy=0 }
  else if(u.mod==='tut'){ const ox=u.x, g=1-Math.exp(-22*dt); u.x+=(fx-u.x)*g; u.y+=(fy+u.H*.9*u.b-u.y)*g; u.vx=kar(u.vx,(u.x-ox)/dt,.2); u.vy=0 }
  else if(u.mod==='kose'){ // iner, elleri cebinde yürür, köşede bekler, döner
    if(u.y<zemin||u.vy<0){ u.vy+=3200*dt; u.y+=u.vy*dt; if(u.y>=zemin){ u.y=zemin; if(u.vy>250) carp(u.vy*.7); u.vy=0 } } else u.y=zemin
    const d=u.kx0-u.x, hiz=Math.max(A.G*.42,u.H*4), a=Math.min(Math.abs(d),hiz*dt); u.x+=Math.sign(d)*a; u.yuru=Math.abs(d)>2; if(u.yuru) u.yur+=a/u.H*3.1; else if(u.y===zemin&&(u.bekle+=dt)>2.4) eveDon()
    if(Math.abs(A.hiz)>500) eveDon()
  }else if(u.mod==='don'){ u.t+=dt/.75; const p=Math.min(1,u.t), g=yumusak(p); u.x=kar(u.bx,h.x,g); u.y=kar(u.by,h.y,g)-Math.sin(Math.PI*p)*A.Y*.16; u.dr*=Math.exp(-7*dt); u.b=kar(u.b,h.b,kf*p); if(p===1){ u.mod='yol'; carp(500) } }
  eskiH=h; u.r=h.r+u.dr
  u.vez+=(-u.ez*420-u.vez*17)*dt; u.ez+=u.vez*dt
  if(evde&&h.w>.25&&u.tepki){ u.tepki=null; u.gozluk=1; u.gz=null }            // kaydırınca tepki biter
  const tp=evde?tepkiAdim(dt):null; u.sas=u.tepki?.ad==='kiz'?2:u.mod==='tut'||u.tepki?.ad==='gozluk'&&u.tepki.t<2.3||evde&&h.i===4&&h.w>.4?1:0; u.yan=evde?h.yan:0
  const cak=h.i===5||h.i===4&&h.e>.998; if(cak&&u.cak===false&&A.s<5.3){ u.vez=-8; u.toz=T() } u.cak=cak; 
  // el ve ayaklar yayla peşinden gelir
  const t=T(), adimla=u.mod==='kose'&&u.yuru, ay=j=>adimla?[Math.sin(u.yur+j*Math.PI)*.36,1.42-Math.max(0,Math.cos(u.yur+j*Math.PI))*.2]:u.mod==='tut'?[(j?.13:-.13)+Math.sin(t*3+j)*.05,1.42]:[(j?.2:-.2),1.42]
  u.cep=evde?h.cep:u.mod==='tut'?[0,0]:[1,1]
  let el=evde?h.k:u.mod==='tut'?ASILI:CEP; if(tp){ el=el.map((p,j)=>nokta(p,tp.k[j],tp.w)); if(tp.w>.12) u.cep=tp.cep||[0,0] }
  const l=[...el,...(evde?h.a:[ay(0),ay(1)])], n=Math.max(1,Math.ceil(dt/.006)), q=dt/n
  l.forEach((p,j)=>{
    const [dx,dy]=don(p[0]*u.b,p[1]*u.b,u.r), gx=dx*u.H, gy=dy*u.H-(evde?ara(A.hiz*.012,-u.H*.2,u.H*.2)*h.w:0), o=u.uc[j]||(u.uc[j]={x:gx,y:gy,vx:0,vy:0})
    for(let i=0;i<n;i++){ o.vx+=((gx-o.x)*520-o.vx*30)*q; o.vy+=((gy-o.y)*520-o.vy*30)*q; o.x+=o.vx*q; o.y+=o.vy*q }
    if(Math.hypot(o.x-gx,o.y-gy)>u.H*1.2){ o.x=gx; o.y=gy; o.vx=o.vy=0 }
  })
}
function uzuv(ax,ay,o,L,yon){ const dx=o.x-ax, dy=o.y-ay, d=Math.hypot(dx,dy)||1, k=Math.sqrt(Math.max(0,L*L-d*d))*.5*yon; return [ax,ay,(ax+o.x)/2-dy/d*k,(ay+o.y)/2+dx/d*k,o.x,o.y] } // ortadaki nokta dirsek ya da diz
function yuzCiz(ms,sd=1){
  c.save(); c.translate(-256,-256)
  const pay=ara(Math.min(A.s,B.length-1-A.s)*12,0,1), s=u.sas===1?pay:0, kizgin=u.sas===2&&pay>.5; if(cikartma) c.drawImage(cikartma,-24,-24); if(pay<1) c.drawImage(normal,0,0); c.globalAlpha=sd*pay; c.drawImage(YUZ[(u.gozluk?1:0)+''+u.sas],0,0); c.globalAlpha=sd
  const kapali=!s&&!kizgin&&(ms<u.gul||ms%4100<115), [lx,ly]=oturuyor()&&!kizgin?[1,.45]:don(bakX,bakY,-u.r-u.kr)
  for(const [x,y] of [[255,219],[347,184]]){ c.save(); c.translate(x,y); if(s) c.scale(1.18,1.18); c.rotate(-.42); c.fillStyle='#faebf6'; c.beginPath(); c.ellipse(0,0,21,24,0,0,7); c.fill()
    if(kapali){ c.strokeStyle=KOYU; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(-15,4); c.quadraticCurveTo(0,-12,15,4); c.stroke() }
    else{ c.translate(lx*10,ly*8); c.rotate(.42); c.beginPath(); c.ellipse(0,0,20,22,-.42,0,7); c.clip(); c.drawImage(normal,x-22,y-23,44,46,-22,-23,44,46) } c.restore()
    const gk=pay*(1-s); if(!kapali&&gk>.05){ c.save(); c.globalAlpha=sd*gk; c.translate(x,y); c.rotate(-.3); c.fillStyle=TEN; c.fillRect(-25,-29,50,26); c.strokeStyle=KOYU; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(-23,-3); c.quadraticCurveTo(0,-8,23,-3); c.stroke(); c.restore() }
    if(kizgin){ const m=x<300; c.strokeStyle=KOYU; c.lineWidth=15; c.lineCap='round'; c.beginPath(); c.moveTo(x-27,m?y-37:y-9); c.lineTo(x+(m?27:22),m?y-23:y-48); c.stroke() }
    if(s){ c.strokeStyle=KOYU; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x-24,y-37); c.quadraticCurveTo(x-6,y-54,x+18,y-46); c.stroke() } }
  c.restore()
}
// Açılıştan düşerken, ilk yarım turda açılıştaki çizimin kendisi; tam hızla dönerken iskelete geçer
function dususCiz(){
  const h=u.hedef; if(h.i||h.e>=.49||u.mod!=='yol') return false
  const ad=h.e>.012?'dusus':'dur', p=window.POZ[ad], k=u.H*2.95/window.POZ.dur.boy, ez=ara(u.ez,-.45,.45); if(ad!==u.dusAd){ if(u.dusAd) u.vez=-5; u.dusAd=ad }
  c.save(); c.translate(u.x,u.y); c.rotate(u.r); c.scale(k*(1-ez*.6),k*(1+ez*.8)); c.drawImage(POZR[ad],-p.x,-(p.y-1.47*window.POZ.dur.boy/2.95)); c.restore(); return true
}
const eklem=z=>{ const o=.62, a=[kar(z[0],z[2],o),kar(z[1],z[3],o)], b=[kar(z[4],z[2],o),kar(z[5],z[3],o)]; c.beginPath(); c.moveTo(z[0],z[1]); c.lineTo(...a); c.quadraticCurveTo(z[2],z[3],...b); c.lineTo(z[4],z[5]) }
function esyaCiz(ad,H,w){ // ayağının altındaki
  c.save(); c.globalAlpha=Math.min(1,w*2); c.rotate(u.r); c.scale(H,H); c.strokeStyle='#1d0120'
  if(ad==='tabela'){ c.lineWidth=.05; for(const x of [-.52,.34]){ c.strokeStyle='#1d0120'; c.setLineDash([]); c.lineWidth=.1; c.beginPath(); c.moveTo(x,1.6); c.lineTo(x,-A.Y/H); c.stroke(); c.strokeStyle='#bd9dff'; c.lineWidth=.045; c.setLineDash([.09,.075]); c.stroke() }
    c.setLineDash([]); c.strokeStyle='#1d0120'; c.lineWidth=.06; c.fillStyle='#fff2ff'; c.beginPath(); c.roundRect(-.72,1.52,1.3,.46,.08); c.fill(); c.stroke(); c.fillStyle=KOYU; c.font='.34px Kalam'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('Açık',-.07,1.78) }
  if(ad==='ucak'){ c.lineWidth=.045; c.strokeStyle='#fff2ff'; c.setLineDash([.12,.13]); c.beginPath(); c.moveTo(-1.5,.7); c.bezierCurveTo(-2.2,.9,-2.1,-.1,-1.7,.1); c.bezierCurveTo(-1.4,.35,-2.4,.8,-3.4,-.3); c.stroke(); c.setLineDash([]); c.translate(.1,.52); c.scale(1.25,1.25); ucakCiz(c) }
  if(ad==='cd'){ c.translate(0,1.42); c.scale(1,.26); cdCiz(c,.95,'#f4ff36',T()*3) }
  c.restore()
}
// ---- Bilgisayar masası. Birim H, başlangıç noktası oturan adamın gövde ortası, zemin y=1.08
const CIZ=(dolu,g=.045)=>{ c.fillStyle=dolu; c.fill(); c.lineWidth=g; c.strokeStyle='#1d0120'; c.stroke() }
const kutuCiz=(x,y,w,h,r,d,g)=>{ c.beginPath(); c.roundRect(x,y,w,h,r); CIZ(d,g) }
function monitorCiz(kirik){ // sol üst köşesi 0,0; ekran .92 x .74
  c.save(); c.transform(1,.13,0,1,0,0); kutuCiz(0,0,1,.84,.06,'#fff2ff'); c.beginPath(); c.rect(.07,.07,.86,.66); c.save(); c.clip(); c.fillStyle=kirik?'#1d0120':'#300432'; c.fillRect(0,0,1,1); const t=T(), ekran=belge(B[4])?.body?.dataset.ekran
  if(kirik){ c.strokeStyle='#23edff'; c.lineWidth=.022; c.beginPath(); for(const [x,y] of [[.1,.1],[.5,.02],[.95,.2],[.9,.75],[.4,.8],[.05,.55]]){ c.moveTo(.45,.36); c.lineTo((x+.45)/2+.06,(y+.36)/2-.03); c.lineTo(x,y) } c.stroke() }
  else if(ekran==='akis'){ // rampada gidip gelen küçük kaykaycı
    const a=Math.sin(t*2.1), x=.5+a*.27, y=.3+(1-a*a)*.24; c.fillStyle='#23edff'; c.beginPath(); c.moveTo(.07,.24); for(let i=0;i<=16;i++){ const q=-1+i/8; c.lineTo(.5+q*.33,.36+(1-q*q)*.25) } c.lineTo(.93,.24); c.lineTo(.93,.8); c.lineTo(.07,.8); c.fill()
    c.save(); c.translate(x,y+.02); c.rotate(-a*.75); c.fillStyle='#f4ff36'; c.fillRect(-.08,0,.16,.03); c.fillStyle='#fff2ff'; c.fillRect(-.035,-.13,.07,.13); c.fillStyle='#bd9dff'; c.fillRect(-.04,-.17,.08,.05); c.restore() }
  else if(ekran){ c.fillStyle='#f4ff36'; c.fillRect(.62,.13,.15,.15); const y=.4+Math.round(Math.sin(t*3)*2)*.012; c.fillStyle='#ff6a4d'; c.fillRect(.24,y-.2,.13,.15); c.fillRect(.41,y-.16,.1,.11); c.fillStyle='#fff2ff'; c.fillRect(.18,y,.4,.09); c.fillRect(.24,y+.09,.28,.05); const g=t*1.3%1; c.fillRect(.6+g*.34,y-.02-Math.sin(g*3.1)*.1,.045,.045)
    for(const [yy,r,h] of [[.52,'#23edff',.09],[.6,'#0566ff',-.13]]){ c.fillStyle=r; for(let i=-1;i<9;i++) c.fillRect(i*.13+(t*h%.26+.26)%.26-.13,yy+(i&1?.03:0),.135,.3) } }
  else{ c.fillStyle='#bd9dff'; c.font='.5px Kalam'; c.textAlign='center'; c.textBaseline='middle'; if(t%1.2<.8) c.fillText('?',.5,.42) }
  c.restore(); c.lineWidth=.03; c.strokeStyle='#1d0120'; c.strokeRect(.07,.07,.86,.66); c.restore()
}
function koltukCiz(){ c.lineCap='round'; for(const [g,r] of [[.13,'#1d0120'],[.05,'#bd9dff']]){ c.lineWidth=g; c.strokeStyle=r; c.beginPath(); c.moveTo(-.1,.6); c.lineTo(-.1,.88); c.moveTo(-.5,.98); c.lineTo(-.1,.88); c.lineTo(.3,.98); c.stroke() }
  for(const x of [-.5,.3]){ c.beginPath(); c.arc(x,1.01,.075,0,7); CIZ('#fff2ff') } c.save(); c.translate(-.43,.5); c.rotate(-.1); kutuCiz(-.14,-1.15,.26,1.2,.12,'#ff6a4d'); c.restore(); kutuCiz(-.52,.46,.86,.2,.1,'#ff6a4d') }
function masaCizim(sars){ kutuCiz(1.3,.42,.42,.66,.05,'#bd9dff'); c.beginPath(); c.arc(1.51,.6,.08,0,7); CIZ(T()%.8<.4?'#f4ff36':'#23edff',.03); c.fillStyle='#1d0120'; for(const y of [.78,.86,.94]) c.fillRect(1.39,y,.24,.035)
  for(const x of [1.02,1.98]) kutuCiz(x,.2,.13,.88,.02,'#c98a4b'); kutuCiz(.44,.12,1.76,.15,.04,'#ffc968')
  c.save(); c.translate(0,-sars); kutuCiz(1.58,-.12,.14,.22,.01,'#bd9dff'); kutuCiz(1.42,.05,.46,.08,.03,'#bd9dff'); c.translate(1.16,-.95); monitorCiz(); c.restore()
  c.save(); c.translate(0,-sars*.7); kutuCiz(.5,.055,.4,.075,.025,'#fff2ff',.035); kutuCiz(.95,.055,.15,.075,.04,'#23edff',.035); c.restore() }
function enkazCiz(){ // 0,0 zemin; masa ortadan kırılmış
  const du=(x,y,r,w,h,d)=>{ c.save(); c.translate(x,y); c.rotate(r); kutuCiz(-w/2,-h/2,w,h,.03,d); c.restore() }
  du(-1.02,-.2,.5,.12,.8,'#c98a4b'); du(1.35,-.12,-1.2,.12,.8,'#c98a4b'); c.save(); c.translate(.72,-1.02); c.rotate(.42); monitorCiz(1); c.restore(); du(-.72,-.34,.62,1.05,.16,'#ffc968'); du(.62,-.3,-.55,.95,.16,'#ffc968')
  du(-1.25,-.62,-.5,.44,.09,'#fff2ff'); for(const [x,y,r] of [[-.62,-.95,.4],[-.95,-1.05,-.3],[.45,-.86,.7],[-1.5,-.12,.2],[1.75,-.1,.5]]) du(x,y,r,.1,.1,'#fff2ff')
  const t=T(); for(let i=0;i<3;i++){ const q=(t*.35+i/3)%1; c.globalAlpha=(1-q)*.75; c.beginPath(); c.arc(1.25+Math.sin(q*5+i)*.1,-1.15-q*.95,.08+q*.15,0,7); CIZ('#bd9dff',.03) } c.globalAlpha=1 }
function masaCiz(){
  if(A.s<=3||A.s>=6||u.hedef.i<3) return; const h=u.hedef, P=DURAK[4].yer(), kay=(4-A.s)*A.Y, kiz=u.tepki?.ad==='kiz'?Math.abs(Math.sin(u.tepki.t*11))*.07*ara((2-u.tepki.t)*2,0,1):0
  const koy=(x,y,H,r,f)=>{ c.save(); c.translate(x,y); c.rotate(r); c.scale(H,H); c.lineJoin='round'; f(); c.restore() }
  if(A.s<=4){ koy(P.x,P.y+kay,P.H,0,koltukCiz); koy(P.x,P.y+kay,P.H,0,()=>masaCizim(kiz)); return }
  const zemin=(6-A.s)*A.Y, q=yumusak(ara((h.e-.01)/.14,0,1)); koy(P.x-q*P.H*.5,P.y+kay,P.H,-q*.5,koltukCiz)
  if(u.cak){ const k=u.toz?ara((T()-u.toz)/.7,0,1):1; koy(DURAK[5].yer().x,zemin,DURAK[5].yer().H*(dar()?.8:1.25),0,()=>{ enkazCiz(); if(k<1) for(let i=0;i<9;i++){ const y=i/8*Math.PI; c.globalAlpha=1-k; c.beginPath(); c.arc(-Math.cos(y)*(.6+k*1.7),-Math.sin(y)*k*1.1-.1,.2+k*.16,0,7); CIZ('#fff2ff',.035) } c.globalAlpha=1 }); return }
  const H=u.H, r=q*(.42+Math.sin(T()*4)*.06), el=[(u.uc[0].x+u.uc[1].x)/2,(u.uc[0].y+u.uc[1].y)/2], [gx,gy]=don(.74,.12,r)
  koy(u.x+(el[0]-gx*H)*q,Math.min(u.y+(el[1]-gy*H)*q,zemin-H*1.08),H,r,()=>masaCizim(kiz))
}
function kizgilCiz(kx,ky){ const t=u.tepki.t, H=u.H, k=ara(t*6,0,1)*ara((2-t)*4,0,1); c.save(); c.translate(u.x+kx*H,u.y+ky*H); c.scale(H*k,H*k)
  for(const s of [-1,1]) for(let i=0;i<2;i++){ const q=(t*1.7+i*.5)%1; c.globalAlpha=1-q; c.beginPath(); c.arc(s*(.62+q*.4),-.12-q*.35,.07+q*.1,0,7); CIZ('#fff2ff',.03) }
  c.globalAlpha=1; c.translate(.52,-.66); c.rotate(Math.sin(t*14)*.12); for(const [g,r] of [[.13,'#1d0120'],[.065,'#ff6a4d']]){ c.lineWidth=g; c.strokeStyle=r; c.beginPath(); for(let i=0;i<4;i++){ c.rotate(Math.PI/2); c.moveTo(.06,.19); c.quadraticCurveTo(.06,.06,.19,.06) } c.stroke() } c.restore() }
function govde(ms,ox,oy,saydam){
  const {H,b,r}=u, pay=H*.045, cep=u.cep||[1,1]; c.save(); c.globalAlpha=saydam; c.translate(u.x+ox,u.y+oy)
  if(b>.04){
    const P=(x,y)=>{ const q=don(x*b,y*b,r); return [q[0]*H,q[1]*H] }, om=[P(-.27,-.36),P(.27,-.36)], ka=[P(-.12,.34),P(.12,.34)]
    const kol=om.map((p,i)=>{ const o=u.uc[i], dy=don(o.x-p[0],o.y-p[1],-r)[1]/H; return uzuv(...p,o,H*.98*b,kar((i?-1:1)*ara(dy*5,-1,1),1,u.yan||0)) }) /* dirsek hep dışa bakar */, bac=ka.map((p,i)=>uzuv(...p,u.uc[i+2],H*1.1*b,kar(i?-1:1,-1,u.yan||0)))
    for(const ust of [0,1]){
      const e=ust?0:pay*2, renk=x=>ust?x:ACIK
      bac.forEach((z,i)=>{ // önce ayakkabı, üstüne paça iner: iki ayak aynı kalıptan
        const inc=Math.atan2(z[5]-z[3],z[4]-z[2]), alt=r+Math.PI/2, fark=Math.atan2(Math.sin(inc-alt),Math.cos(inc-alt)), m=u.mod==='kose'&&u.yuru?-Math.sign(u.kx0-u.x)||1:i||u.yan>.5?-1:1
        c.save(); c.translate(z[4],z[5]); c.rotate(alt+fark*.35); c.scale(H*b,H*b); c.lineWidth=.04+(ust?0:pay*2/H); c.strokeStyle=renk(KOYU); c.fillStyle='#fffaff'
        c.beginPath(); c.moveTo(-.1,-m*.1); c.lineTo(.1,-m*.12); c.lineTo(.1,m*.29); c.bezierCurveTo(.03,m*.33,-.02,m*.25,-.04,m*.12); c.lineTo(-.1,m*.1); c.closePath(); c.stroke(); c.fill()
        if(ust){ c.lineWidth=.045; c.beginPath(); c.moveTo(.092,-m*.11); c.lineTo(.092,m*.28); c.stroke(); c.lineWidth=.026; c.beginPath(); c.moveTo(-.02,m*.09); c.lineTo(.03,m*.15); c.moveTo(-.045,m*.05); c.lineTo(.005,m*.11); c.stroke() } c.restore()
        eklem(z); c.lineCap='butt'; if(ust){ c.strokeStyle=DIKIS; c.lineWidth=H*.235*b; c.stroke() } c.strokeStyle=renk(KUMAS); c.lineWidth=H*.205*b+e; c.stroke(); c.lineCap='round'
        c.save(); c.translate(z[4],z[5]); c.rotate(inc); c.scale(H*b,H*b); c.beginPath(); c.roundRect(-.07,-.128,.085,.256,.02); c.lineWidth=.018+(ust?0:pay*2/H); c.strokeStyle=ust?DIKIS:ACIK; c.stroke(); if(ust){ c.fillStyle=KUMAS; c.fill() } c.restore() })
      const arka=u.yan>.5, kolCiz=(z,i)=>{ eklem(z); c.strokeStyle=renk(KOYU); c.lineWidth=H*.15*b+e; c.stroke(); if(ust){ c.strokeStyle=TEN; c.lineWidth=H*.09*b; c.stroke() }
        const kx=kar(z[0],z[2],.56), ky=kar(z[1],z[3],.56); c.lineCap='butt'; for(const [renk2,g,uz] of ust?[[DIKIS,.25,1.05],[KUMAS,.215,1]]:[[ACIK,.25,1]]){ c.beginPath(); c.moveTo(z[0],z[1]); c.lineTo(kar(z[0],kx,uz),kar(z[1],ky,uz)); c.strokeStyle=renk2; c.lineWidth=H*g*b+e; c.stroke() } c.lineCap='round'; if(ust){ c.fillStyle=KUMAS; c.beginPath(); c.arc(z[0],z[1],H*.105*b,0,7); c.fill() }
        if(cep[i]) return
        c.save(); c.translate(z[4],z[5]); c.rotate(Math.atan2(z[5]-z[3],z[4]-z[2])); c.scale(H*b,H*b); c.lineWidth=.036+(ust?0:pay*2/H); c.strokeStyle=renk(KOYU); c.fillStyle='#fffaff'; const m=i?-1:1
        for(const [x,yy,ra] of [[.05,.13*m,.055],[.2,-.08*m,.052],[.225,0,.055],[.2,.08*m,.05]]){ c.beginPath(); c.ellipse(x,yy,ra*1.25,ra,0,0,7); c.stroke(); c.fill() }
        c.beginPath(); c.ellipse(.1,0,.115,.11,0,0,7); if(!ust) c.stroke(); c.fill(); c.restore() }
      if(arka) kolCiz(kol[0],0)
      // düz siyah tişört
      c.save(); c.rotate(r); c.scale(H*b,H*b); c.beginPath(); c.moveTo(-.12,-.5); c.quadraticCurveTo(-.36,-.48,-.37,-.3); c.lineTo(-.29,.36); c.quadraticCurveTo(0,.44,.29,.36); c.lineTo(.37,-.3); c.quadraticCurveTo(.36,-.48,.12,-.5); c.closePath()
      c.lineWidth=.045+(ust?0:pay*2/H); c.strokeStyle=renk(KOYU); c.stroke()
      if(ust){ c.fillStyle=KUMAS; c.fill(); c.strokeStyle=DIKIS; c.lineWidth=.02; c.stroke(); c.fillStyle=TEN; c.beginPath(); c.moveTo(-.13,-.52); c.quadraticCurveTo(0,-.27,.13,-.52); c.closePath(); c.fill(); c.stroke()
        c.lineWidth=.016; c.beginPath(); c.moveTo(-.17,-.5); c.quadraticCurveTo(0,-.2,.17,-.5); c.moveTo(-.27,.31); c.quadraticCurveTo(0,.38,.27,.31); c.moveTo(-.2,.14); c.lineTo(-.12,.11); c.moveTo(.21,.18); c.lineTo(.13,.16); c.stroke() } c.restore()
      kol.forEach((z,i)=>{ if(i||!arka) kolCiz(z,i) })
    }
  }
  const [kx,ky]=don(u.kx*b,-.9*b,r), ez=ara(u.ez,-.45,.45), k=H*1.15/512; c.translate(kx*H,ky*H); c.scale(1-ez*.8,1+ez); c.rotate(r+u.kr); c.scale(k,k); yuzCiz(ms,saydam); c.restore(); return [kx,ky]
}
const izler=[]
// Tuval telefonda adres çubuğu kapalıykenki boydadır (100lvh), çubuk oynadıkça yeniden kurulmaz. Yüz açılıştayken tuval hiç çizilmez.
let tvY=tv.offsetHeight||innerHeight, bos=false; addEventListener('resize',()=>{ tvY=tv.offsetHeight||Math.max(tvY,innerHeight) })
function ciz(ms){
  const g=pencere(B[0]), bende=A.s>.004||u.mod!=='yol', bosMu=!bende&&!son; if(bosMu!==bos){ bos=bosMu; tv.style.display=bos?'none':'' }
  const o=Math.max(1,Math.min(2,devicePixelRatio,Math.sqrt((akis.nokta||3.4e6)/(A.G*tvY)))), W=Math.round(A.G*o), Yy=Math.round(tvY*o); if(!bos&&(tv.width!==W||tv.height!==Yy)){ tv.width=W; tv.height=Yy }
  c.setTransform(1,0,0,1,0,0); if(!bos) c.clearRect(0,0,W,Yy); if(g) g.yuzYok=bende; if(son?.dondu&&g) g.yuzYok=false
  dokun.style.touchAction=finalde()?'pan-y':''; dokun.classList.toggle('tikla',finalde()); dokun.style.display=A.engel||A.s<.3&&u.mod==='yol'?'none':'block'; if(A.engel||bos) return
  c.setTransform(o,0,0,o,0,0); c.globalAlpha=1; c.lineCap=c.lineJoin='round'; gecisCiz(c,ms); if(!bende&&!son||!YUZ['12']||!POZR.dusus.complete) return
  if(sonCiz(ms)) return
  const h=u.hedef, {H,b}=u, yol=u.mod==='yol'
  masaCiz(); const davet=ara((A.s-(B.length-1.4))/.36,0,1); if(davet) davetArka(ms,davet,u.x,u.y,H)
  if(yol&&h.esya&&h.w>.02){ c.save(); c.translate(u.x,u.y); esyaCiz(h.esya,H,h.w); c.restore() }
  if(yol&&h.halat>.1&&u.uc[1]){ c.save(); c.globalAlpha=h.halat; const x=u.x+u.uc[1].x, y=u.y+u.uc[1].y; for(const [g2,r2] of [[7,'#1d0120'],[3,'#d6a564']]){ c.lineWidth=g2; c.strokeStyle=r2; c.beginPath(); c.moveTo(x-H*.35,y-H*1.5); c.quadraticCurveTo(x-H*.02,y-H*.4,x,y); c.lineTo(x+H*.1,y+H*1.75); c.stroke() } c.restore() }
  izler.unshift([u.x,u.y+A.s*A.Y]); izler.length=Math.min(izler.length,22)
  if(yol&&h.iz>.1) for(const n of [18,12,6]) if(izler[n]){ const x=izler[n][0]-u.x+n*H*.045, y=izler[n][1]-A.s*A.Y-u.y-n*H*.05; govde(ms,x,y,h.iz*(.42-n*.017)) }
  const bas=davet>.9&&elKacti<.3?basim(ms):0; c.save(); if(bas){ c.translate(u.x,u.y); c.rotate(-bas*.05); c.scale(1+bas*.06,1-bas*.1); c.translate(-u.x,-u.y) }
  const [kx,ky]=dususCiz()?[0,-.9]:govde(ms,0,0,1); c.restore()
  if(davet){ davetOn(ms,davet,u.x+kx*H,u.y+ky*H,H); elCiz(ms,davet,u.x+kx*H,u.y+ky*H,H) }
  if(u.tepki?.ad==='kiz') kizgilCiz(kx,ky)
  if(u.gz&&!u.gozluk){ c.save(); c.translate(u.gz.x,u.gz.y); c.rotate(u.gz.r); c.scale(H*1.15/512,H*1.15/512); gozlukCiz(); c.restore() }
  const mx=u.x+kx*H*.6, my=ara(u.y+ky*H*.6,0,A.Y-H*.4), cap=H*(1.1+b*.6); dokun.style.transform=`translate(${mx}px,${my}px) scale(${cap/100})`; u.mx=mx; u.my=my; u.cap=cap
}
// ---- Fare: tut, fırlat, çarp, tıkla
let tut=null, sx=0, sy=0, st=0, dokunma=0
akis.fare=(x,y,dugme,ms)=>{ const n=performance.now(), dt=Math.max(1,n-st), vx=(x-sx)/dt, vy=(y-sy)/dt; sx=fx=x; sy=fy=y; st=n
  if(!tut&&!dugme&&(u.mod==='yol'||u.mod==='kose'&&!u.yuru)&&A.s>.3&&!finalde()&&!A.engel&&!sakin.matches&&dt<60&&n-dokunma>1200&&Math.hypot(vx,vy)>1.5&&Math.hypot(x-u.mx,y-u.my)<u.cap*.5){ dokunma=n; oturuyor()?tepkiVer('kiz'):koseyeGit() } }
addEventListener('pointermove',e=>akis.fare(e.clientX,e.clientY,e.buttons),{passive:true})
dokun.onpointerdown=e=>{ if(e.button) return; e.preventDefault(); dokun.setPointerCapture(e.pointerId); fx=e.clientX; fy=e.clientY; tut={x:fx,y:fy} }
dokun.onpointermove=e=>{ if(tut&&u.mod!=='tut'&&!oturuyor()&&!finalde()&&!sakin.matches&&Math.hypot(e.clientX-tut.x,e.clientY-tut.y)>8) Object.assign(u,{mod:'tut',tepki:null,gozluk:1,gz:null}) }
dokun.onpointerup=dokun.onpointercancel=e=>{ if(!tut) return; tut=null; if(finalde()&&e.type==='pointercancel') return // telefonda yüzün üstünden kaydırma
  if(u.mod==='tut') Object.assign(u,{mod:'kose',kx0:ara(u.x,u.H*.7,A.G-u.H*.7),bekle:1.4,vy:0}) // bırakınca ayaklarının üstüne iner, sonra yerine döner
  else if(finalde()) akis.patla()
  else if(u.mod==='yol') tepkiVer(oturuyor()?'kiz':'gozluk') }

let once=0
function kare(ms){
  requestAnimationFrame(kare); if(window.oyunda){ once=ms; return } window.kaliteOlc?.(ms-once); const dt=ara((ms-once)/1000,.001,.033); once=ms
  akisKare(ms,dt); bakX+=(ara((fx-u.x)/(A.G*.4),-1,1)-bakX)*.13; bakY+=(ara((fy-u.y)/(A.Y*.4),-1,1)-bakY)*.13
  adim(dt); ciz(ms)
}
requestAnimationFrame(kare)
