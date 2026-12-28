const $=s=>document.querySelector(s)
const stage=$('main'),face=$('#face'),pull=$('#pull'),drawer=$('#drawer')
const ctx=$('#scene').getContext('2d')
const surface=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
const dark=surface(1,1), portrait=surface(512,512)
const images=['normal','flame'].map(name=>{const img=new Image();img.src='assets/'+name+'.webp';return img})
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
const ink='#310633',snow='#fff2ff'
let w,h,size,dpr,unit,tiles=[],gesture,open=false,progress=0,target=0,velocity=0
let start=0,last=0,px=0,py=0,lookX=0,lookY=0,pulse=0,preview=0
const stretch={x:0,y:0,vx:0,vy:0,ax:256,ay:256,tx:0,ty:0}
function resize(){
  w=innerWidth;h=innerHeight;dpr=Math.max(1,Math.min(2,devicePixelRatio,Math.sqrt((window.gomulu&&parent.akis.nokta||3.4e6)/(w*h))))
  size=Math.min(h*.46,w*.61)
  for(const c of [ctx,dark]){
    c.canvas.width=Math.round(w*dpr);c.canvas.height=Math.round(h*dpr)
    c.setTransform(dpr,0,0,dpr,0,0)
  }
  unit=Math.min(h*.1,w*.09)
  prepareMasks()
  tiles=[]
  for(let x=0;x<w;x+=unit)for(let y=0;y<h;y+=unit)
    tiles.push({x:x+unit/2,y:y+unit/2,life:0,value:0,seed:Math.random()})
}
// Cache the stippled edges instead of laying down thousands of random dots per frame.
const masks=[]
const okur=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{willReadFrequently:true})}
const mask=surface(1,1)
function prepareMasks(){
  mask.canvas.width=ctx.canvas.width;mask.canvas.height=ctx.canvas.height
  mask.setTransform(dpr,0,0,dpr,0,0)
  const n=Math.ceil(unit*dpr),noise=Float32Array.from({length:n*n},()=>Math.random())
  masks.length=0
  for(let k=0;k<=24;k++){
    const m=surface(n,n),p=k/24
    const size=n*(.62+.38*Math.min(1,p*1.36)),a=(n-size)*.5
    const kalip=k<18?okur(n,n):m
    kalip.beginPath();kalip.roundRect(a,a,size,size,n*.092);kalip.fill()
    if(k<18){
      const data=kalip.getImageData(0,0,n,n)
      for(let i=0;i<n*n;i++)if(noise[i]>p*1.38)data.data[i*4+3]=0
      m.putImageData(data,0,0)
    }
    masks.push(m.canvas)
  }
}
function paint(x,y){
  const radius=Math.min(h*.57,w*.78)
  for(const tile of tiles){
    const distance=Math.hypot(x-tile.x,y-tile.y)/radius
    const strength=(1-distance)*2.8+tile.seed*.09
    if(strength>0)tile.life=Math.max(tile.life,strength)
  }
}
const motion={x:0,y:0,vx:0,vy:0,pop:0,speed:0,twist:0,mouth:0}
function follow(t,dt){
  const s=stretch,m=motion,held=gesture?.mode==='grab'
  const n=Math.ceil(dt/6),q=dt/n/1000
  // Small fixed-size substeps keep recoil comparable at 60 and 120Hz.
  for(let i=0;i<n;i++){
    for(const k of ['x','y']){
      const v='v'+k
      const goal=s['t'+k]
      const force=held?48:24,damping=held?1.64:.77
      m[v]+=((goal*.48-m[k])*force*force-m[v]*force*damping)*q
      m[k]+=m[v]*q
      s[v]+=((goal*.55-s[k])*1450-s[v]*(held?61:35))*q
      s[k]+=s[v]*q
    }
    m.speed+=((Number(held)*-.09-m.pop)*620-m.speed*16)*q
    m.pop+=m.speed*q
    m.twist+=((m.x*.0019+m.vx*.000046)-m.twist)*q*17
    m.mouth+=((held||t<pulse?1:0)-m.mouth)*q*17
  }
}
function grab(x,y){
  stretch.ax=256+(x-w/2)*512/size;stretch.ay=256+(y-h/2)*512/size
  pulse=performance.now()+390;motion.speed=-2.6
}
function begin(e){
  if(gesture||open||e.button!==0)return
  const x=e.clientX,y=e.clientY
  px=x/w*2-1;py=y/h*2-1
  const mode=e.target.closest('#face,#stretch')?'grab':'paint'
  gesture={mode,x,y,id:e.pointerId,shortcut:!!e.target.closest('#stretch'),dragged:false}
  stage.setPointerCapture(e.pointerId)
  if(mode==='grab')grab(e.target===face?x:w*.6,e.target===face?y:h/2)
  else if(e.target.closest('#paint'))preview=performance.now()+950
  else paint(x,y)
}
stage.onpointerdown=begin
window.addEventListener('pointermove',e=>{
  px=e.clientX/w*2-1;py=e.clientY/h*2-1
  if(!gesture||gesture.id!==e.pointerId)return
  const x=e.clientX,y=e.clientY
  if(gesture.mode==='paint'){
    const dx=x-gesture.x,dy=y-gesture.y
    const steps=Math.min(18,Math.ceil(Math.hypot(dx,dy)/unit))
    for(let i=1;i<=steps;i++)paint(gesture.x+dx*i/steps,gesture.y+dy*i/steps)
    gesture.x=x;gesture.y=y
  }
  if(gesture.mode==='grab'){
    const dx=x-gesture.x,dy=y-gesture.y
    if(Math.hypot(dx,dy)>=14)gesture.dragged=true
    const amount=179/(.38*size+Math.hypot(dx,dy))
    stretch.tx=dx*amount;stretch.ty=dy*amount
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
    if(e.type==='pointerup'&&(gesture.shortcut||gesture.dragged||distance>=14))showWorks()
    pulse=performance.now()+540
    motion.speed=3.9
    motion.vx-=stretch.tx*5
    motion.vy-=stretch.ty*5
  }
  stretch.tx=stretch.ty=0;gesture=null
}
window.addEventListener('pointerup',end)
window.addEventListener('pointercancel',end)
pull.onpointerdown=e=>{
  if(gesture||e.button!==0)return
  gesture={mode:'panel',id:e.pointerId,x:e.clientX,initial:progress}
  pull.setPointerCapture(e.pointerId)
}
pull.onclick=e=>{if(!e.detail)setPanel(!open)}
$('#paint').onclick=e=>{if(!e.detail)preview=performance.now()+1500}
face.onclick=$('#stretch').onclick=e=>{if(!e.detail)showWorks()}
window.onkeydown=e=>{if(e.key==='Escape'&&open)setPanel(false)}
document.addEventListener('pointerdown',e=>{if(open&&!drawer.contains(e.target))setPanel(false)})
// Keep the eyes separate so the gaze and blink can respond independently of the head.
function expression(t){
  const c=portrait
  c.clearRect(0,0,512,512);c.drawImage(images[0],0,0)
  // Open jaw and show a narrow upper row of teeth on the recoil.
  if(motion.mouth>.01){
    c.save();c.translate(329,355);c.rotate(-.36)
    c.globalAlpha=motion.mouth
    c.fillStyle=ink;c.beginPath()
    c.moveTo(-84,-46);c.quadraticCurveTo(0,-22,86,-42)
    c.bezierCurveTo(99,87,-91,90,-84,-46);c.fill()
    c.fillStyle=snow;c.beginPath()
    c.moveTo(-72,-33);c.quadraticCurveTo(0,-13,74,-30)
    c.lineTo(68,-13);c.quadraticCurveTo(0,0,-68,-16);c.fill()
    c.fillStyle='#caabf2';c.beginPath();c.ellipse(1,35,34,11,0,0,7);c.fill();c.restore()
  }
  const laugh=t<pulse||gesture?.mode==='grab',blink=!reduce.matches&&t%4100<115
  for(const [x,y] of [[255,219],[347,184]]){
    c.save();c.translate(x,y);c.rotate(-.42)
    c.fillStyle='#faebf6';c.beginPath();c.ellipse(0,0,21,24,0,0,7);c.fill()
    if(laugh||blink||(px>.76&&Math.abs(py)<.25&&x>300)){
      c.strokeStyle=ink;c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(-15,4);c.quadraticCurveTo(0,-12,15,4);c.stroke()
    }else{
      c.translate(lookX*10,lookY*8);c.rotate(.42)
      c.beginPath();c.ellipse(0,0,20,22,-.42,0,7);c.clip()
      c.drawImage(images[0],x-22,y-23,44,46,-22,-23,44,46)
    }
    c.restore()
  }
}
// Pull the local contour along the drag axis. Neighbouring slices share edges.
const sheet=surface(768,768)
function rubber(c){
  const s=stretch,r=Math.hypot(s.x,s.y)
  if(r<.45||reduce.matches){c.drawImage(portrait.canvas,0,0);return}
  const angle=Math.atan2(s.y,s.x)
  const anchor=384+(s.ax-256)*Math.cos(angle)+(s.ay-256)*Math.sin(angle)
  sheet.clearRect(0,0,768,768)
  sheet.save();sheet.translate(384,384);sheet.rotate(-angle)
  sheet.drawImage(portrait.canvas,-256,-256);sheet.restore()
  c.save();c.translate(256,256);c.rotate(angle)
  let from=-384
  for(let i=0;i<768;i+=6){
    const to=i+6-384+r*Math.exp(-((i+6-anchor)**2)/33000)
    const thickness=1-.09*r/100*Math.exp(-((i-anchor)**2)/19000)
    c.drawImage(sheet.canvas,i,0,6,768,from,-384*thickness,to-from+.52,768*thickness)
    from=to
  }
  c.restore()
}
function label(c,text,x,y,scale,angle,font='Marker'){
  c.save();c.translate(x,y);c.rotate(angle);c.font=scale+'px '+font
  c.textAlign='center';c.textBaseline='middle';c.fillText(text,0,0);c.restore()
}
// Turn the blue pigment from Umut's illustration into moving streams of sparks.
const core=surface(512,512),embers=[]
function prepareFlame(){
  const kalip=okur(512,512);kalip.drawImage(images[1],0,0)
  let frame
  try{frame=kalip.getImageData(0,0,512,512)}catch{return}
  const a=frame.data
  for(let i=0;i<a.length;i+=4){
    if(a[i+2]-a[i]<72||a[i+3]<60)continue
    const x=i/4%512,y=Math.floor(i/2048)
    if(Math.random()<.068)embers.push({x,y,blue:a[i+1]<147,phase:Math.random(),size:2+Math.random()*6})
    a[i+3]=0
  }
  core.putImageData(frame,0,0)
}
function flame(c,time){
  if(reduce.matches||!embers.length){c.drawImage(images[1],0,0);return}
  c.drawImage(core.canvas,0,0)
  const wind=lookX*60 + Math.sin(time*3.7)*21
  for(const blue of [true,false]){
    c.fillStyle=blue?'#0566ff':'#03ecff'
    c.beginPath()
    for(const p of embers){
      if(p.blue!==blue)continue
      const age=(time*(.95+p.phase*.6)+p.phase*8)%1
      const drift=age*age
      const f=time*6.2+p.x*.033+p.y*.019
      const x=p.x+drift*(wind-43+32*Math.sin(f))+Math.sin(f)*6
      const y=p.y-drift*(46+p.size*5)+Math.sin(f*1.25)*(6+drift*13)
      const r=p.size*(.87-.7*drift)
      c.moveTo(x+r,y);c.arc(x,y,r,0,Math.PI*2)
    }
    c.fill()
  }
}
function layer(c,hot,t){
  const elapsed=reduce.matches?3:(t-start)/1000
  const bob=reduce.matches?0:Math.sin(elapsed*2)
  const enter=clamp((elapsed-.08)/.82)
  const zoom=1-Math.pow(1-enter,3)*Math.cos(enter*9)
  c.save();c.translate(w/2,h/2);c.scale(size/512,size/512)
  c.fillStyle=hot?snow:ink
  c.save();c.globalAlpha=clamp((elapsed-.42)*3)*(1-clamp(progress*3))
  const top=w<h?-338:-315
  label(c,hot?'Ne yapıyorum?':'Merhaba, ben',-28,top-51,43,-.11,'Kalam')
  label(c,hot?'Görsel tasarım':'UMUT!',-17,top+13,hot?42:84,-.105,hot?'Kalam':'Marker')
  c.restore()
  if(w>h*.99){
    c.save();c.globalAlpha=clamp((elapsed-.75)*4)
    label(c,hot?'Yine ben  →':'Ben  →',-364,118+bob*5,32,-.19,'Kalam')
    c.restore()
  }
  if(window.yuzYok){c.restore();return} // kaydırınca yüzü adam.js devralır
  c.translate(lookX*16,bob*7+lookY*11+(1-zoom)*95)
  c.rotate(lookX*.11+bob*.037+(zoom-1)*1.2)
  if(!reduce.matches){
    c.translate(motion.x,motion.y)
    c.rotate(motion.twist)
    const breathe=1+.012*bob
    c.scale(breathe+motion.pop,breathe+motion.pop*1.23)
  }
  c.scale(zoom,zoom)
  if(hot){
    c.translate(-307,-258)
    flame(c,elapsed)
  }else{
    c.translate(-256,-256);expression(t);rubber(c)
  }
  c.restore()
}
// A moving aperture: each tile charges quickly and evaporates independently.
function reveal(t,dt){
  if(preview>t)paint(w/2,h/2)
  if(gesture?.mode==='paint')paint((px+1)*w/2,(py+1)*h/2)
  const active=[]
  for(const tile of tiles){
    const target=clamp(tile.life)
    tile.value+=(target-tile.value)*(1-Math.exp(-dt/(target>tile.value?52:84)))
    tile.life=Math.max(0,tile.life-dt*.00265)
    if(tile.value>.025)active.push(tile)
  }
  stage.classList.toggle("lit",active.some(tile=>tile.value>.45&&Math.abs(tile.x-w/2)<size*.32&&Math.abs(tile.y-h/2-size*.74)<size*.18))
  if(!active.length)return
  dark.fillStyle='#300432';dark.fillRect(0,0,w,h)
  layer(dark,true,t)
  mask.clearRect(0,0,w,h)
  for(const tile of active){
    const x=tile.x-unit/2,y=tile.y-unit/2
    mask.drawImage(masks[Math.round(tile.value*24)],x,y,unit+.55,unit+.55)
  }
  dark.globalCompositeOperation='destination-in'
  dark.drawImage(mask.canvas,0,0,w,h)
  dark.globalCompositeOperation='source-over'
  ctx.drawImage(dark.canvas,0,0,w,h)
}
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
  follow(t,dt)
  lookX+=((reduce.matches?0:px)-lookX)*.13*step
  lookY+=((reduce.matches?0:py)-lookY)*.13*step
  ctx.clearRect(0,0,w,h);layer(ctx,false,t);reveal(t,dt)
  requestAnimationFrame(animate)
}
addEventListener('resize',resize); window.kaliteDegisti=resize
window.basla=()=>{start=0;pulse=preview=0;for(const tile of tiles)tile.life=tile.value=0} // açılış animasyonunu baştan oynat (son.js çağırır)
resize()
Promise.all([...images.map(img=>img.decode()),document.fonts.load('24px Marker'),document.fonts.load('24px Kalam')]).then(()=>{prepareFlame();requestAnimationFrame(animate)})
