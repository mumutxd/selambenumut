const $=s=>document.querySelector(s)
const stage=$('main'),face=$('#face'),pull=$('#pull'),drawer=$('#drawer')
const ctx=$('#scene').getContext('2d')
const surface=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
// Ayakta duran adam. x: iki ayağın ortası, y: tabanı. Hepsi aynı ölçekte çizildi.
const POZ=window.POZ
for(const ad in POZ){POZ[ad].r=new Image();POZ[ad].r.src='assets/poz/'+ad+'.webp'}
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
const ink='#310633'
let w,h,size,dpr,gesture,open=false,progress=0,target=0,velocity=0
let start=0,last=0,px=0,py=0,lookX=0,lookY=0
let dar,cx,boyM,ustY,cukur,yayG,adimG,kelime=null // cx: adamın yeri, boyM: boyu, ustY: harflerin üst çizgisi
function resize(){
  w=innerWidth;h=innerHeight;dpr=Math.max(1,Math.min(2,devicePixelRatio,Math.sqrt((window.gomulu&&parent.akis.nokta||3.4e6)/(w*h))))
  dar=w<h;cx=w/2;boyM=dar?Math.min(h*.5,w*1.3):Math.min(h*.72,w*.62);ustY=dar?h*.71:h*.76;cukur=dar?h*.028:h*.055;yayG=dar?w*.24:Math.min(w*.15,h*.3);size=boyM
  face.style.cssText=`left:${cx}px;top:${ustY+cukur-boyM*.5}px;width:${boyM*.36}px;height:${boyM*.98}px`
  ctx.canvas.width=Math.round(w*dpr);ctx.canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)
  kelime=null
}
// ---- Adam: gökten düşer, harflere çarpar, harfler lastik gibi çöküp geri iter.
// y: ayağın harflerden yüksekliği (yukarısı eksi). es: ezilme. g*: çekince uzama. cok: harflerin ortasındaki çöküntü.
const adam={mod:'yok',y:0,vy:0,t:0,es:0,ves:0,gx:0,gy:0,vgx:0,vgy:0,hx:0,hy:0,ilk:true,sira:0}
const harf={cok:0,v:0,gir:0,vgir:0}
let toz=null,yaziT=-1
const mod=m=>{adam.mod=m;adam.t=0}
function zipla(guc=.2){if(adam.mod==='dus'||reduce.matches)return;mod('dus');adam.vy=-Math.sqrt(2*h*5.2*boyM*guc);harf.v+=h*1.1}
const tepe=x=>{const s=clamp(x/w),d=(x-cx)/yayG;return ustY+cukur*Math.sin(Math.PI*s)+harf.cok*(Math.exp(-d*d)-.28*(Math.exp(-((d-2)**2))+Math.exp(-((d+2)**2))))+harf.gir}
function follow(t,dt){
  const a=adam,held=gesture?.mode==='grab',n=Math.ceil(dt/5),q=dt/n/1000
  if(reduce.matches){if(a.mod==='yok')mod('dur');a.y=0;harf.cok=harf.gir=0;yaziT=yaziT<0?t:yaziT;return}
  const gecen=(t-start)/1000
  if(a.mod==='yok'&&gecen>.55){mod('dus');a.y=-(ustY+boyM*.35);a.vy=h*.5}
  a.t+=dt/1000
  for(let i=0;i<n;i++){
    harf.vgir+=((gecen>.08?0:h*.42)-harf.gir)*190*q-harf.vgir*17*q;harf.gir+=harf.vgir*q
    harf.v+=(-harf.cok*330-harf.v*8.5)*q;harf.cok+=harf.v*q
    a.ves+=(-a.es*520-a.ves*15)*q;a.es+=a.ves*q
    a.vgx+=((held?a.hx:0)-a.gx)*(held?900:430)*q-a.vgx*(held?46:11)*q;a.gx+=a.vgx*q
    a.vgy+=((held?a.hy:0)-a.gy)*(held?900:430)*q-a.vgy*(held?46:11)*q;a.gy+=a.vgy*q
    if(a.mod==='dus'){
      a.vy+=h*5.2*q;a.y+=a.vy*q
      if(a.y>=0&&a.vy>0){
        const g=a.vy/h;a.y=a.vy=0;harf.v+=h*Math.min(2.6,g*.95);a.ves+=2.4+g*1.6;toz={t,g}
        a.ilk=false;zemin.carp(Math.min(1.5,g*.55))
        if(yaziT<0)yaziT=t+260
        mod('kon')
      }
    }
  }
  if(a.mod==='kon'&&a.t>(a.sira?.26:.52)){mod(a.sira?'dur':'selam');a.sira++;a.ves-=5.5}
  if(a.mod==='selam'&&a.t>2.3){mod('dur');a.ves+=2}
  if(a.mod==='dur'&&a.t>8&&!held){mod('selam');a.ves-=3}
}
function grab(x,y){adam.hx=adam.hy=0;adam.ves+=2.6}
function begin(e){
  if(gesture||open||e.button!==0)return
  const x=e.clientX,y=e.clientY
  px=x/w*2-1;py=y/h*2-1
  const mode=e.target.closest('#face')?'grab':'zemin'
  gesture={mode,x,y,id:e.pointerId,dragged:false}
  stage.setPointerCapture(e.pointerId)
  if(mode==='grab')grab(x,y)
  else if(!reduce.matches)zemin.bas(x,y)
}
stage.onpointerdown=begin
window.addEventListener('pointermove',e=>{
  const ox=(px+1)*w/2,oy=(py+1)*h/2
  px=e.clientX/w*2-1;py=e.clientY/h*2-1
  if(!reduce.matches&&!open&&(!gesture||gesture.mode==='zemin'))zemin.oyna(e.clientX,e.clientY,e.clientX-ox,e.clientY-oy)
  if(!gesture||gesture.id!==e.pointerId)return
  const x=e.clientX,y=e.clientY
  if(gesture.mode==='grab'){
    const dx=x-gesture.x,dy=y-gesture.y
    if(Math.hypot(dx,dy)>=14)gesture.dragged=true
    const r=Math.hypot(dx,dy)||1,uz=boyM*.62*(1-Math.exp(-r/(boyM*.55)))
    adam.hx=dx/r*uz;adam.hy=clamp(dy/r*uz,-boyM*.6,boyM*.42)
  }
  if(gesture.mode==='panel'){
    progress=clamp(gesture.initial+(gesture.x-x)/drawer.offsetWidth)
    velocity=0
  }
})
function setPanel(state){
  target=Number(state);open=state
  document.body.classList.toggle('open',state)
  pull.setAttribute('aria-expanded',state)
  pull.setAttribute('aria-label',state?'Kapat':'Hakkımda bölümünü aç')
  $('#portfolio').inert=!state;stage.inert=state
  if(!state)pull.focus({preventScroll:true})
}
let navigating=false
function showWorks(){
  if(window.akis){window.akis(1);return}
  if(navigating)return
  navigating=true
  document.body.classList.add('leaving')
  setTimeout(()=>location.assign('islerim.html'),reduce.matches?0:280)
}
window.addEventListener('pageshow',()=>{
  navigating=false
  document.body.classList.remove('leaving')
})
function end(e){
  if(!gesture||gesture.id!==e.pointerId)return
  if(gesture.mode==='panel'){
    const tap=Math.abs(gesture.x-e.clientX)<8
    setPanel(e.type==='pointercancel'?open:tap?!open:progress>(open ? .82 : .16))
  }
  if(gesture.mode==='grab'){
    const distance=Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)
    if(e.type==='pointerup'&&(gesture.dragged||distance>=14))showWorks()
    else if(e.type==='pointerup')zipla()
    harf.v+=Math.min(h*1.6,Math.abs(adam.gy)*6);adam.hx=adam.hy=0
  }
  if(gesture.mode==='zemin')zemin.birak()
  gesture=null
}
window.addEventListener('pointerup',end)
window.addEventListener('pointercancel',end)
pull.onpointerdown=e=>{
  if(gesture||e.button!==0)return
  gesture={mode:'panel',id:e.pointerId,x:e.clientX,initial:progress}
  pull.setPointerCapture(e.pointerId)
}
pull.onclick=e=>{if(!e.detail)setPanel(!open)}
face.onclick=e=>{if(!e.detail)showWorks()}
window.onkeydown=e=>{if(e.key==='Escape'&&open)setPanel(false)}
document.addEventListener('pointerdown',e=>{if(open&&!drawer.contains(e.target))setPanel(false)})
// Kelime bir kez düz çizilir, sonra ince dikey dilimlerle harflerin üst çizgisine gerilir.
function kelimeYap(){
  const f=600,o=surface(8,8);o.font=f+'px Anton';const m=o.measureText('UMUT'),W=Math.round(w*dpr*(dar?.96:.965)),H=Math.max(8,Math.round((h*1.02-ustY)*dpr))
  {
    const c=surface(W,H);c.scale(W/(m.actualBoundingBoxRight+m.actualBoundingBoxLeft),H/m.actualBoundingBoxAscent);c.font=f+'px Anton';c.fillStyle=ink
    c.fillText('UMUT',m.actualBoundingBoxLeft,m.actualBoundingBoxAscent);kelime=c.canvas
  }
}
function harfler(c){
  if(!kelime)kelimeYap()
  const g=kelime,W=g.width/dpr,x0=(w-W)/2,a=Math.max(2,Math.round(W/300)),alt=h*1.02
  for(let x=0;x<W;x+=a){const u=tepe(x0+x+a/2);if(u<alt+harf.gir)c.drawImage(g,x*dpr,0,Math.min(a*dpr,g.width-x*dpr),g.height,x0+x,u,Math.min(a,W-x)+.6,alt+harf.gir-u)}
}
function label(c,text,x,y,scale,angle,font='Kalam',hiza='center'){
  c.save();c.translate(x,y);c.rotate(angle);c.font=scale+'px '+font
  c.textAlign=hiza;c.textBaseline='middle';c.lineJoin='round';c.lineWidth=scale*.2;c.strokeStyle='#fff2ff';c.strokeText(text,0,0);c.fillText(text,0,0);c.restore()
}
function adamCiz(c,time){
  const a=adam;if(a.mod==='yok')return
  const uz=Math.hypot(a.gx,a.gy),ad=a.mod==='dus'||gesture?.mode==='grab'&&uz>boyM*.05||uz>boyM*.13?'dusus':a.mod==='kon'?'konma':a.mod==='selam'?'selam':'dur'
  const p=POZ[POZ[ad].r.complete?ad:'dur'],k=boyM/POZ.dur.boy,nefes=a.mod==='dur'||a.mod==='selam'?Math.sin(time*2.1)*.008:0
  const hiz=a.mod==='dus'?clamp(Math.abs(a.vy)/h*.045,0,.16):0,es=clamp(a.es,-.3,.42),sy=(1-es+hiz+nefes)*k,sx=(1+es*.62-hiz*.5-nefes*.6)*k
  c.save();c.translate(cx,tepe(cx)+a.y+boyM*.014)
  if(a.mod==='dus')c.rotate(Math.sin(time*7)*.05*clamp(-a.y/boyM));else c.rotate(lookX*.022*(1-clamp(uz/boyM*8)))
  c.scale(sx,sy);const g=p.r
  if(uz<1)c.drawImage(g,-p.x,-p.y)
  else{ // çekilince: ayaklar harflere yapışık, üst taraf parmağı izler
    const n=Math.ceil(p.y/7),gx=a.gx/sx,gy=a.gy/sy;let alt=0
    for(let i=0;i<n;i++){
      const y1=p.y-i*7,y0=Math.max(0,y1-7),v=(p.y-y0)/p.boy,ust=-(p.y-y0)+gy*v
      const f=i?2:0;c.drawImage(g,0,y0,p.w,y1-y0+f,-p.x+gx*Math.pow(v,1.7),ust,p.w,(alt-ust)*(1+f/(y1-y0)));alt=ust
    }
  }
  c.restore()
}
function tozCiz(c,t){ // çarpınca harflerden sıçrayan çizgiler
  if(!toz)return
  const q=(t-toz.t)/430;if(q>=1){toz=null;return}
  const r=boyM*(.22+q*.24*Math.min(1.5,toz.g)),y=tepe(cx)
  c.lineCap='round';c.strokeStyle=ink;c.lineWidth=boyM*.016*(1-q)
  c.beginPath();for(const s of [-1,1])for(let i=0;i<4;i++){const a=.12+i*.3,x=cx+s*Math.cos(a)*r,yy=y-Math.sin(a)*r*.62,b=boyM*.09*(1-q);c.moveTo(x,yy);c.lineTo(x+s*Math.cos(a)*b,yy-Math.sin(a)*b)}c.stroke()
}
function layer(c,t,dt){
  const time=reduce.matches?3:(t-start)/1000,bob=reduce.matches?0:Math.sin(time*2)
  if(!reduce.matches)zemin.ciz(c,t,dt)
  harfler(c)
  c.fillStyle=ink
  const bir=i=>{const e=yaziT<0?0:reduce.matches?1:clamp((t-yaziT-i*130)/420);return e<=0?0:1-Math.pow(1-e,3)*Math.cos(e*8)}
  c.save();c.globalAlpha=1-clamp(progress*3)
  const yaz=(m,x,y,b,aci,i,hiza)=>{const z=bir(i);if(z>0){c.save();c.translate(x,y);c.scale(z,z);label(c,m,0,0,b,aci,'Kalam',hiza);c.restore()}}
  if(dar)yaz('Merhaba, ismim',w/2,ustY+cukur-boyM-h*.085+bob*2,w*.105,-.05,0,'center')
  else{
    const b=Math.min(w*.062,h*.105),x=cx-boyM*.24-w*.035
    yaz('Merhaba,',x,h*.29+bob*3,b,-.09,0,'right');yaz('ismim',x,h*.29+b*1.02+bob*3,b,-.09,1,'right')
    const b2=b*.5,x2=cx+boyM*.24+w*.035;yaz('görsel iletişim',x2,h*.36-bob*3,b2,.06,3,'left');yaz('tasarımcısı',x2,h*.36+b2*1.1-bob*3,b2,.06,4,'left')
  }
  c.restore()
  if(!window.yuzYok){adamCiz(c,time);tozCiz(c,t)} // kaydırınca adamı adam.js devralır
}
// adam.js devralırken buradan sorar: ayağın yeri, boyu
window.adamYeri=()=>({x:cx,y:ustY+cukur,boy:boyM})
let yoktu=false
function animate(t){
  if(!start)start=t
  const dt=clamp(t-last,1,33),step=dt/16.67;last=t
  if(gesture?.mode!=='panel'){
    velocity=(velocity+(target-progress)*.15*step)*Math.pow(.61,step)
    progress+=velocity*step
    if(reduce.matches||Math.abs(progress-target)+Math.abs(velocity)<.001){progress=target;velocity=0}
  }
  const offset=Math.round(drawer.offsetWidth*progress)
  if(offset!==animate.lastOffset){
    document.body.style.setProperty('--reveal',offset+'px');animate.lastOffset=offset
  }
  if(!!window.yuzYok!==yoktu){yoktu=!!window.yuzYok;harf.v+=h*(yoktu?.9:.6);if(!yoktu&&adam.mod!=='yok'&&adam.mod!=='dus'){mod('kon');adam.ves+=2}}
  follow(t,dt)
  lookX+=((reduce.matches?0:px)-lookX)*.13*step
  lookY+=((reduce.matches?0:py)-lookY)*.13*step
  ctx.clearRect(0,0,w,h);layer(ctx,t,dt)
  requestAnimationFrame(animate)
}
addEventListener('resize',resize); window.kaliteDegisti=resize
window.basla=()=>{start=0;toz=null;yaziT=-1;Object.assign(adam,{mod:'yok',y:0,vy:0,es:0,ves:0,gx:0,gy:0,ilk:true,sira:0});harf.gir=h*.42;harf.vgir=harf.cok=harf.v=0} // açılış animasyonunu baştan oynat (son.js çağırır)
resize();harf.gir=h*.42
// Düşüş için ilk iki poz yeter; konma ve selam o düşerken iner
const iner=a=>Promise.all(a.map(ad=>POZ[ad].r.decode()))
Promise.all([iner(['dur','dusus']),document.fonts.load('24px Anton'),document.fonts.load('24px Kalam')]).then(()=>requestAnimationFrame(animate))

