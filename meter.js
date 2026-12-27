// Optional local frame pacing display, enabled only by ?measure.
if(location.search.includes('measure')){
 const output=document.createElement('output')
 output.style='position:fixed;top:0;left:0;background:white;color:black;font:13px monospace;white-space:pre;pointer-events:none'
 document.body.append(output)
 let previous=0,until=0,mode='idle'
 const times={idle:[],grab:[],paint:[]}
 const stats=k=>{
   const a=times[k].slice().sort((a,b)=>a-b)
   return k+' '+a.length+' frames  median '+(a[a.length>>1]||0).toFixed(1)+'  p95 '+(a[Math.floor(a.length*.95)]||0).toFixed(1)+' ms'
 }
 function meter(now){
   if(gesture){mode=gesture.mode;until=now+850}
   if(now>until)mode='idle'
   if(previous&&times[mode]&&now-previous<500){
     times[mode].push(now-previous)
     if(times[mode].length>240)times[mode].shift()
     if(times[mode].length%8===0||mode==='idle'&&times.idle.length===240&&Math.round(now)%5===0)output.textContent=Object.keys(times).map(stats).join('\n')
   }
   previous=now;requestAnimationFrame(meter)
 }
 requestAnimationFrame(meter)
}
