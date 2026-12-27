const find = selector => document.querySelector(selector)
const track = find('#track')
const dialog = find('dialog')
const palette = ['#f4ff36','#ff987e','#bd9dff','#fff0dc','#72eccc','#ff9fd6','#83deff','#ffc968','#c9b4ff']
const items = posters.length ? posters : palette.map(tint => ({tint}))
const count = items.length
const wrap = i => (i % count + count) % count
const number = i => String(i + 1).padStart(2,'0')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let position=0, target=0, frame=0, previous=0, drag=null, width=0, selected=-1
function content(index){
  const item=items[index]
  const el=document.createElement('div')
  el.className='poster'
  if(item.file){
    const image=new Image()
    image.alt=item.alt||item.title
    image.src='assets/posterler/'+item.file
    el.append(image)
  }else{
    el.classList.add('placeholder')
    el.style.setProperty('--tint',item.tint)
    el.textContent=number(index)
  }
  return el
}
// Keep only the visible arc and its two offscreen neighbours mounted.
const cards=Array.from({length:count===1?1:9},()=>{
  const el=document.createElement('button')
  el.className='slot'
  el.tabIndex=-1
  track.append(el)
  return el
})
// Project each vertical strip onto a continuous curved surface.
const textures=new Map()
let bend=0,phase=0
function texture(index){
  if(textures.has(index))return textures.get(index)
  const item=items[index]
  if(item.file){
    const img=new Image()
    textures.set(index,img)
    img.onload=()=>{ // kıvrılırken her kare çizilir, küçük kopya akıcı tutar
      const k=document.createElement('canvas');k.width=720;k.height=Math.round(720*img.height/img.width)
      const c=k.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(img,0,0,k.width,k.height)
      textures.set(index,k);render()
    }
    img.src='assets/posterler/'+item.file
    return img
  }
  const paper=document.createElement('canvas')
  paper.width=640;paper.height=960
  const g=paper.getContext('2d')
  g.fillStyle=item.tint;g.fillRect(0,0,640,960)
  g.fillStyle='#300432';g.font='260px Marker';g.textAlign='center';g.textBaseline='middle'
  g.fillText(number(index),320,480)
  g.globalAlpha=.48
  for(const x of [44,596])for(const y of [44,916]){
    g.fillRect(x,y,x<320?40:-40,4)
    g.fillRect(x,y,4,y<480?42:-40)
  }
  textures.set(index,paper)
  return paper
}
function project(x){
  return width*(x*.68+Math.atan(x*.62)*.52)
}
function drawPaper(card,index,d){
  const image=texture(index)
  if(!image.width||!width)return
  const canvas=card.firstChild
  const ratio=Math.min(2,devicePixelRatio)
  const W=Math.round(width*ratio),H=Math.round(width*1.68*ratio)
  if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
  const g=canvas.getContext('2d')
  g.clearRect(0,0,W,H)
  const middle=d*1.23
  const aspect=image.width/image.height
  const visibleWidth=Math.min(1,1.5*aspect)
  const visibleHeight=visibleWidth/aspect
  const left=project(middle-visibleWidth/2)
  const right=project(middle+visibleWidth/2)
  card.style.transform='translate(-50%,-50%) translateX('+((left+right)*.5)+'px) scaleX('+((right-left)/width)+')'
  const strips=Math.min(W,Math.max(90,Math.round(W/3)))
  for(let j=0;j<strips;j++){
    const u=j/strips
    const x=middle+(u-.5)*visibleWidth
    const a=(project(x)-left)/(right-left)*W
    const b=(project(x+visibleWidth/strips)-left)/(right-left)*W
    const wave=Math.sin(u*6.28+phase+d*.8)*bend
    const h=visibleHeight*W*(.79+.21/(1+.54*x*x)+.023*wave)
    const y=(H-h)/2+wave*W*.029
    g.drawImage(image,u*image.width,0,image.width/strips,image.height,a,y,b-a+.65,h)
  }
}
document.fonts.load('260px Marker').then(()=>{textures.clear();render()})
function render(){
  if(!width)return
  const center=Math.round(position)
  for(let i=0;i<cards.length;i++){
    const slot=center+i-Math.floor(cards.length/2)
    const card=cards[(slot%cards.length+cards.length)%cards.length]
    const index=wrap(slot),d=slot-position,dist=Math.abs(d)
    if(card.index!==index){
      card.index=index
      card.replaceChildren(document.createElement('canvas'))
      card.setAttribute('aria-label',items[index].title||'Poster alanı '+number(index))
    }
    card.slotIndex=slot
    card.classList.toggle('current',slot===center)
    card.style.zIndex=String(100-Math.round(dist*20))
    const visible=Math.abs(project(d*1.23))<track.clientWidth/2+width*.55
    card.style.visibility=visible?'visible':'hidden'
    if(visible)drawPaper(card,index,d)
  }
  if(selected!==wrap(center)){
    selected=wrap(center)
    find('output').textContent=number(selected)+' / '+number(count-1)
    find('#caption').textContent=items[selected].title||'Yer tutucu · Sürükleyerek gez'
  }
}
function clamp(v,min,max){return Math.max(min,Math.min(max,v))}
function tick(now){
  frame=0
  const dt=Math.min(48,now-previous)
  previous=now
  const gap=target-position
  bend=reduced.matches?0:bend+(clamp(gap*2,-1,1)-bend)*(1-Math.exp(-dt/80))
  phase+=dt*.009
  position+=gap*(1-Math.exp(-dt/145))
  if(Math.abs(target-position)<.001||reduced.matches)position=target
  render()
  if(position!==target||Math.abs(bend)>.008)frame=requestAnimationFrame(tick)
}
function go(value){
  if(count===1)return
  target=Math.round(value)
  if(!frame){previous=performance.now();frame=requestAnimationFrame(tick)}
}
function enlarge(){
  find('#large').replaceChildren(content(selected))
  dialog.showModal()
}
function resize(){
  width=cards[0].offsetWidth
  if(width)render()
}
function route(){
  if(location.hash==='#oyunlar')return location.replace('oyunlar.html')
  document.title='Posterler — Umut Seçkin'
  find('nav a[href="#posterler"]').setAttribute('aria-current','page')
  if(dialog.open)dialog.close()
  resize()
  window.scrollTo(0,0)
}
window.addEventListener('hashchange',route)
window.addEventListener('resize',resize)
track.onpointerdown=e=>{
  if(drag||e.button!==0)return
  cancelAnimationFrame(frame);frame=0
  drag={id:e.pointerId,x:e.clientX,origin:position,v:0,last:e.timeStamp,card:e.target.closest('.slot'),moved:false}
  track.setPointerCapture(e.pointerId)
}
track.onpointermove=e=>{
  if(drag?.id!==e.pointerId||count===1)return
  const dx=drag.x-e.clientX
  if(Math.abs(dx)>5)drag.moved=true
  if(!drag.moved)return
  const next=drag.origin+dx/width
  drag.v=.5*drag.v+.5*(next-position)/Math.max(6,e.timeStamp-drag.last)
  drag.last=e.timeStamp
  bend=reduced.matches?0:clamp(drag.v*170,-1,1)
  phase+=(next-position)*3
  position=next
  render()
}
function release(e){
  if(drag?.id!==e.pointerId)return
  const held=drag;drag=null
  if(!held.moved&&held.card&&e.type==='pointerup'){
    go(held.card.slotIndex)
    if(held.card.slotIndex===Math.round(position))enlarge()
  }else{
    const inertia=e.type==='pointerup'&&e.timeStamp-held.last<90&&!reduced.matches?clamp(held.v*120,-2,2):0
    go(position+inertia)
  }
}
track.onpointerup=track.onpointercancel=track.onlostpointercapture=release
track.onclick=e=>{
  if(e.detail!==0)return
  const card=e.target.closest('.slot')
  if(card)card.slotIndex===Math.round(position)?enlarge():go(card.slotIndex)
}
let nextWheel=0
track.addEventListener('wheel',e=>{
  if(e.ctrlKey||count===1||window.gomulu&&Math.abs(e.deltaY)>=Math.abs(e.deltaX))return
  const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY
  if(!delta)return
  e.preventDefault()
  if(performance.now()<nextWheel||Math.abs(delta)<1)return
  nextWheel=performance.now()+220
  go(target+Math.sign(delta))
},{passive:false})
find('#prev').onclick=()=>go(target-1)
find('#next').onclick=()=>go(target+1)
find('dialog button').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
window.onkeydown=e=>{
  if(dialog.open||drag)return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault()
    go(target+(e.key==='ArrowLeft'?-1:1))
  }else if(e.key==='Enter'&&e.target===track)enlarge()
}
find('.controls').hidden=count===1
route()
