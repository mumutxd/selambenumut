// Bölüm geçişleri. Her sınırın kendi sahnesi var, girilen sayfanın temasını taşır.
// y: sınırın ekrandaki yeri, k: 0-1 görünürlük (bölüm yerine oturunca 0), p: 0 geçişin başı, 1 sonu
const MUR='#1d0120', KALEM=(c,g=5,r=MUR)=>{ c.lineWidth=g; c.strokeStyle=r; c.lineJoin=c.lineCap='round' }
const zar=n=>{ const x=Math.sin(n*127.1+11.7)*43758.5453; return x-Math.floor(x) }
function cdCiz(c,r,renk,t){ const daire=(q,d)=>{ c.beginPath(); c.arc(0,0,r*q,0,7); c.fillStyle=d; c.fill(); c.lineWidth=r*.08; c.strokeStyle=MUR; c.stroke() }
  daire(1,'#fff2ff'); c.beginPath(); c.arc(0,0,r*.9,0,7); c.fillStyle=renk; c.fill(); c.fillStyle='#ffffffa0'; for(const a of [t,t+Math.PI]){ c.beginPath(); c.moveTo(0,0); c.arc(0,0,r*.9,a,a+.45); c.fill() } daire(.3,'#fff2ff'); daire(.12,'#300432') }
function ucakCiz(c,renk='#fff2ff'){ // burnu sağda kâğıt uçak, boyu yaklaşık 2.6
  const p=(d,...n)=>{ c.beginPath(); n.forEach(q=>c.lineTo(...q)); c.closePath(); c.fillStyle=d; c.fill(); c.stroke() }; KALEM(c,.05)
  p('#9a74b8',[1.5,0],[-.8,.1],[-.5,.72]); p('#cdb4dd',[1.5,0],[-1.15,-.62],[-.95,-.04]); p(renk,[1.5,0],[-.95,-.04],[-1.2,.5]) }
const GECIS={
  // Posterler: sarı sayfa afiş gibi yırtılır, kâğıtlar savrulur
  posterler(c,y,k,p,t,G,Y){
    const adim=Math.max(9,G/80), kenar=(d,s)=>{ c.beginPath(); c.moveTo(-10,y-6); for(let i=0;i*adim<=G+adim;i++) c.lineTo(i*adim,y+Y*k*(.06+.022*Math.sin(i*.45+1)+.016*Math.sin(i*1.7))+k*(zar(i+s)*26+d)); c.lineTo(G+10,y-6); c.closePath() }
    kenar(20,90); c.fillStyle=MUR; c.globalAlpha=.35; c.fill(); c.globalAlpha=1; kenar(10,40); c.fillStyle='#fff2ff'; c.fill(); kenar(-6,3); c.fillStyle='#f4ff36'; c.fill(); c.fillRect(-10,y-120,G+20,124) // hızlı kaydırmada araya çizgi girmesin
    const g=belge(B[0])?.querySelector('#scene'); if(g?.width){ const o=g.height/Y; c.drawImage(g,0,g.height-120*o,g.width,120*o,0,y-120,G,120) } // harflerin altı şeridin üstünde de görünsün
    const R=['#ff987e','#c3b0ff','#ffcb70','#f4ff36','#83deff']
    for(let i=0;i<9;i++){ const b=Math.min(G,Y)*(.09+zar(i)*.07), x=G*(.04+zar(i+20)*.92)+Math.sin(t*1.1+i)*30, yy=y+Y*((zar(i+40)-.15)*.9)*k, d=Math.cos(t*(1+zar(i))+i*2)
      c.save(); c.globalAlpha=Math.min(1,k*1.6); c.translate(x,yy); c.rotate(Math.sin(t*.8+i)*.5+zar(i+9)-.5); c.scale(Math.abs(d)*.85+.15,1); c.fillStyle=d>0?R[i%5]:'#fff2ff'; KALEM(c,4); c.beginPath(); c.rect(-b/2,-b*.8,b,b*1.6); c.fill(); c.stroke()
      if(d>0){ KALEM(c,2); const q=b*.4, u=b*.12; c.beginPath(); for(const [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){ c.moveTo(sx*q,sy*b*.68-sy*u); c.lineTo(sx*q,sy*b*.68); c.lineTo(sx*q-sx*u,sy*b*.68) } c.stroke() } c.restore() }
  },
  // Kurumsal Kimlik: dükkân tentesi iner
  kimlik(c,y,k,p,t,G,Y,h){
    const w=G/Math.max(6,Math.round(G/92)), b=Y*.17*k, R=['#ff6a4d','#fffaff','#0566ff','#fffaff','#17935a','#fffaff']; KALEM(c)
    for(let i=0;i*w<G;i++){ const x=i*w, sal=Math.sin(t*2.2+i*.6)*4*k+Math.max(-26,Math.min(26,h*.012)), a=x+(x-G/2)*.05*k, a2=x+w+(x+w-G/2)*.05*k, o=b*.62; c.fillStyle=R[i%6]
      c.beginPath(); c.moveTo(x,y); c.lineTo(x+w,y); c.lineTo(a2,y+o); c.lineTo(a,y+o); c.closePath(); c.fill(); c.stroke()
      c.beginPath(); c.moveTo(a,y+o); c.lineTo(a2,y+o); c.lineTo(a2,y+o+b*.2-sal*.3); c.bezierCurveTo(a2,y+o+b*.55-sal,a,y+o+b*.55-sal,a,y+o+b*.2-sal*.3); c.closePath(); c.fill(); c.stroke() }
    c.fillStyle='#300432'; c.fillRect(-10,y-9*k,G+20,14*k)
  },
  // Video: klaket kapanır
  video(c,y,k,p,t,G,Y){
    const b=Math.max(26,Y*.075)*k, ac=Math.max(0,Math.min(1,(y/Y-.3)/.5)), cap=.24*ac*Math.min(1,Y/G*1.6), n=Math.max(7,Math.round(G/130)), w=G*1.1/n
    const cubuk=(yy,yon)=>{ c.save(); c.beginPath(); c.rect(-8,yy,G*1.1+16,b); c.clip(); c.fillStyle='#fffaff'; c.fillRect(-10,yy,G*1.2,b); c.fillStyle=MUR; for(let i=-1;i<n+1;i++){ c.beginPath(); c.moveTo(i*w,yy+(yon>0?0:b)); c.lineTo(i*w+w/2,yy+(yon>0?0:b)); c.lineTo(i*w+w/2+b*.8,yy+(yon>0?b:0)); c.lineTo(i*w+b*.8,yy+(yon>0?b:0)); c.fill() } c.restore(); KALEM(c,6); c.strokeRect(-8,yy,G*1.1+16,b) }
    cubuk(y-b,-1); c.save(); c.translate(0,y-b); c.rotate(-cap); cubuk(-b,1); c.fillStyle='#f4ff36'; KALEM(c,5); c.beginPath(); c.arc(b*.6,-b*.1,b*.24,0,7); c.fill(); c.stroke(); c.restore()
    const v=y/Y; if(v>.12&&v<.32){ const q=1-Math.abs(v-.22)/.1; KALEM(c,7*q+1,'#f4ff36'); c.beginPath(); for(let i=0;i<5;i++){ const a=-2.5+i*.45; c.moveTo(G*.9+Math.cos(a)*b*1.1,y-b*1.6+Math.sin(a)*b*1.1); c.lineTo(G*.9+Math.cos(a)*b*(1.5+q),y-b*1.6+Math.sin(a)*b*(1.5+q)) } c.stroke() }
  },
  // Oyunlar: piksel bloklar yükselir, CD'ler savrulur
  oyunlar(c,y,k,p,t,G,Y){
    const b=Math.max(20,Math.round(G/38)), n=Math.ceil(G/b)
    for(const [boy,hiz,renk,to] of [[.25,3,'#23edff',3],[.17,4,'#ff6a4d',50],[.09,5,'#300432',90]]){
      const h=i=>{ const a=t*hiz*.5+zar(i+to)*9, z=Math.floor(a), f=yumusak(Math.min(1,(a-z)*4)); return Math.round(Y*boy*k*(.35+.65*(zar(i*7+z+to)*(1-f)+zar(i*7+z+1+to)*f))/b*2)*b/2 }
      c.beginPath(); c.moveTo(-10,y+4); for(let i=0;i<n;i++){ const v=h(i); c.lineTo(i*b,y-v); c.lineTo(i*b+b,y-v) } c.lineTo(G+10,y+4); c.closePath(); c.fillStyle=renk; c.fill(); KALEM(c,5*k); c.lineJoin='miter'; c.stroke() }
    c.fillStyle='#300432'; c.fillRect(0,y-2,G,60)
    for(let i=0;i<6;i++){ c.save(); c.globalAlpha=Math.min(1,k*1.6); c.translate(G*(.08+i*.17)+Math.sin(t+i)*20,y-Y*(.1+zar(i+5)*.36)*k); c.rotate(Math.sin(t*.7+i*2)*.6); c.scale(1,Math.abs(Math.cos(t*(.9+zar(i))+i))*.8+.2); cdCiz(c,Math.min(G,Y)*(.045+zar(i+2)*.025),['#f4ff36','#bd9dff','#ff9fd6'][i%3],t+i); c.restore() }
  },
  // Karakterler: oyuncak kutusunun kapağı açılır
  karakterler(c,y,k,p,t,G,Y){
    const b=Y*.2*k, o=Math.max(0,Math.min(1,p*1.5-.25)), dik=Math.cos(o*2.5), ust=y-b*dik, ka=G*.16*o; KALEM(c,6)
    c.fillStyle='#7d5630'; c.fillRect(-10,y-4,G+20,Y*.075*k); c.beginPath(); c.moveTo(-10,y+Y*.071*k); c.lineTo(G+10,y+Y*.071*k); c.stroke()
    KALEM(c,3,'#a87a49'); c.beginPath(); for(let x=-10,i=0;x<G+20;x+=16,i++) i?c.lineTo(x,y+Y*k*(i%2?.05:.02)):c.moveTo(x,y+Y*k*.02); c.stroke(); KALEM(c,6)
    for(const s of [-1,1]){ const m=G/2+s*3, d=s<0?-12:G+12; c.fillStyle=dik>0?'#d6a564':'#b98748'; c.beginPath(); c.moveTo(m,y); c.lineTo(d,y); c.lineTo(d+s*ka,ust); c.lineTo(m+s*ka,ust); c.closePath(); c.fill(); c.stroke()
      if(dik>.2){ c.save(); c.translate(G/2+s*G*.3+s*ka*.5,(y+ust)/2); c.scale(1,dik); const q=b*.2; KALEM(c,5); for(const e of [-1,1]){ c.beginPath(); c.moveTo(e*q,q); c.lineTo(e*q,-q); c.moveTo(e*q-q*.45,-q*.45); c.lineTo(e*q,-q); c.lineTo(e*q+q*.45,-q*.45); c.stroke() } c.beginPath(); c.moveTo(-q*1.8,q*1.5); c.lineTo(q*1.8,q*1.5); c.stroke(); c.restore() } }
    if(o<.12){ c.fillStyle='#f4ff36'; c.globalAlpha=.9; c.fillRect(G/2-26,ust-2,52,b*dik+Y*.05*k); c.globalAlpha=1 }
  },
  // İletişim: uçak postası zarfı açılır, mektuplar ve kâğıt uçaklar geçer
  iletisim(c,y,k,p,t,G,Y,h){
    const b=Y*.055*k, w=Math.max(34,G/26), R=['#ff6a4d','#fff2ff','#300432','#fff2ff'], ac=Math.cos(Math.max(0,Math.min(1,p*1.7-.35))*Math.PI), u=Y*.27*k*ac, m=Math.min(G*.3,Y*.5)
    KALEM(c,6); c.fillStyle=ac>0?'#fff2ff':'#bd9dff'; c.beginPath(); c.moveTo(G/2-m,y); c.lineTo(G/2-m*.08,y+u*.94); c.quadraticCurveTo(G/2,y+u*1.03,G/2+m*.08,y+u*.94); c.lineTo(G/2+m,y); c.closePath(); c.fill(); c.stroke()
    if(ac>.15){ c.save(); c.translate(G/2,y+u*.86); c.scale(1,ac); c.fillStyle='#ff6a4d'; c.beginPath(); for(let i=0;i<=24;i++){ const a=i/24*Math.PI*2, r=Y*.036*k*(1+Math.sin(a*6)*.09); c.lineTo(Math.cos(a)*r,Math.sin(a)*r) } c.closePath(); KALEM(c,5); c.fill(); c.stroke(); c.restore() }
    for(let i=-1;i*w<G+w;i++){ c.beginPath(); c.moveTo(i*w,y-b); c.lineTo(i*w+w,y-b); c.lineTo(i*w+w*.4,y+b*.35); c.lineTo(i*w-w*.6,y+b*.35); c.closePath(); c.fillStyle=R[(i+4)%4]; c.fill() }
    KALEM(c,6); for(const q of [y-b,y+b*.35]){ c.beginPath(); c.moveTo(-10,q); c.lineTo(G+10,q); c.stroke() }
    for(let i=0;i<7;i++){ const s=Math.min(G,Y)*(.05+zar(i+3)*.03), yon=i%2?1:-1, x=((zar(i+8)*G+yon*t*G*(.05+zar(i)*.05))%(G+200)+G+200)%(G+200)-100, yy=y+Y*((zar(i+30)-.5)*.75)*k+Math.sin(t*1.5+i)*12
      c.save(); c.globalAlpha=Math.min(1,k*1.6); c.translate(x,yy); if(i%3){ c.scale(yon*s,s); c.rotate(Math.sin(t+i)*.14-.1); ucakCiz(c,['#fff2ff','#f4ff36','#ff9fd6'][i%3]) } else{ c.rotate(Math.sin(t*.8+i)*.4); c.scale(s,s); KALEM(c,.09); c.fillStyle='#fff2ff'; c.beginPath(); c.rect(-1,-.65,2,1.3); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-1,-.65); c.lineTo(0,.15); c.lineTo(1,-.65); c.stroke() } c.restore() }
  },
}
GECIS.final=(c,y,k,p,t,G,Y)=>{ // bölümlerin renkleri aşağı akar: yuvarlak uçlu, seyrek boya damlaları
  const n=Math.max(4,Math.round(G/(Y*.17))), w=G/n, r=w*.27, f=w*.16
  ;['#0566ff','#ff6a4d','#23edff','#f4ff36','#bd9dff','#300432'].forEach((renk,i)=>{ const b=y+Y*k*(.17-i*.05), kay=(zar(i+5)-.5)*w; c.beginPath(); c.moveTo(-40,y-Y*.2*k); c.lineTo(-40,b)
    for(let m=-1;m<=n;m++){ const q=zar(m*3.1+i*17), x=m*w+kay+w*.5; if(q<.42) continue; const d=(f+Y*(.03+(q-.42)*.36)*(.55+.9*p)+Math.sin(t*1.4+m*2+i)*4)*k, a=Math.min(f,d*.5)
      c.lineTo(x-r-f,b); c.quadraticCurveTo(x-r,b,x-r,b+a); c.lineTo(x-r,b+d); c.arc(x,b+d,r,Math.PI,0,true); c.lineTo(x+r,b+a); c.quadraticCurveTo(x+r,b,x+r+f,b) }
    c.lineTo(G+40,b); c.lineTo(G+40,y-Y*.2*k); c.closePath(); c.fillStyle=renk; c.fill(); if(i<5){ KALEM(c,6); c.stroke() } })
}
function gecisCiz(c,ms){
  B.forEach((o,j)=>{ if(!j) return; const v=j-A.s; if(v<=.002||v>=.998) return; const k=yumusak(ara(v*3.4,0,1))*yumusak(ara((.99-v)*3.6,0,1)); if(k>.01){ c.save(); GECIS[o.ad](c,v*A.Y,k,ara(1-v,0,1),sakin.matches?0:ms/1000,A.G,A.Y,A.hiz); c.restore() } })
}
