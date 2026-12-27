// Kimlik kitabı: dükkândaki tezgâhtan alınır, sayfaları çevrilir. Markada "kitap" varsa kurulur (ilk örnek ow-kitap.js).
// kitap:{ad, sayfalar:b=>[600x800 svg içi, ...], g:[x,y,w], d:[x,y,w], bekle:1 kapakta kalır, basla(kitap), is(öğe)}. İlk sayfa ön kapak, son sayfa arka kapak, sayı çift olmalı.
const Kitap={
  kur(kap,b){
    const k=b.kitap, ham=k.sayfalar(b), dar=innerWidth<innerHeight, [x,y,w]=k[dar?'d':'g'], cer=(i,ic)=>`<svg viewBox="0 0 600 800" role="group" aria-label="Sayfa ${i+1}">${ic}</svg>`
    const svg=i=>cer(i,ham[i]), s=ham.map((_,i)=>svg(i))
    this.kap=kap; this.k=k; this.sf=s; this.dar=dar; this.n=dar?s.length:s.length/2; this.y=0
    kap.querySelector('.sahne').insertAdjacentHTML('beforeend',`<button class="urun kural" aria-label="${k.ad}, aç ve sayfalarını çevir" style="--x:${x};--y:${(y-w*4/3).toFixed(2)};--w:${w};--o:.75;--g:620ms"><span class="mini"><i></i>${svg(0)}</span><em>${k.etiket}</em></button>`)
    kap.insertAdjacentHTML('beforeend',`<div class="kitap" role="dialog" aria-label="${k.ad}" hidden><div class="cilt">${[...Array(this.n)].map((_,j)=>`<div class="yaprak"><div class="yuz">${s[dar?j:j*2]}</div>${dar?'':`<div class="yuz arka">${s[j*2+1]}</div>`}</div>`).join('')}</div>
<div class="alt"><button class="geri" aria-label="Önceki sayfa">‹</button><button class="birak">Kitabı bırak</button><button class="ileri" aria-label="Sonraki sayfa">›</button></div></div>`)
    const q=t=>kap.querySelector(t); this.dugme=q('.kural'); this.kat=q('.kitap'); this.cilt=q('.cilt'); this.l=[...this.cilt.children]
    this.dugme.onclick=()=>this.ac(); q('.geri').onclick=()=>this.git(this.y-1); q('.ileri').onclick=()=>this.git(this.y+1); q('.kitap .birak').onclick=()=>this.birak()
    this.cilt.querySelectorAll('.bak').forEach(e=>{ e.setAttribute('tabindex','0'); e.setAttribute('role','button'); e.setAttribute('aria-label',e.dataset.u+', eline al'); e.onkeydown=v=>{ if(v.key==='Enter'||v.key===' '){ v.preventDefault(); this.al(e) } } })
    this.cilt.querySelectorAll('[data-is]').forEach(e=>{ e.setAttribute('tabindex','0'); e.setAttribute('role','button'); e.onkeydown=v=>{ if(v.key==='Enter'||v.key===' '){ v.preventDefault(); this.k.is(e) } } })
    let bas=0; this.cilt.onpointerdown=e=>{ bas=e.clientX }
    // kaydırınca ya da yarısına basınca çevrilir
    this.cilt.onpointerup=e=>{ const d=e.clientX-bas, r=this.cilt.getBoundingClientRect(); if(Math.abs(d)>30) return this.git(this.y+(d<0?1:-1)); const u=e.target.closest('.bak'); if(u) return this.al(u); const s=e.target.closest('[data-is]'); if(s) return this.k.is(s); this.git(this.y+(e.clientX>r.left+r.width*(dar?.35:.5)?1:-1)) }
    this.yerles(0,true)
    this.onReturn=null; if(b.vitrin){b.vitrin(kap,this);return}
    clearTimeout(this.saat); const d=this.dugme; this.saat=setTimeout(()=>{ if(d.isConnected&&!d.closest('[hidden]')&&!this.acik()) this.ac() },1500) // içeri girince kendi açılır
  },
  // sayfadaki ürün ele gelir (magaza.js inceleme sahnesi)
  al(e){ Magaza.ac(Magaza.l.findIndex(u=>u.id===e.dataset.u)); },
  bul(id){ return this.gorunen().find(e=>e.dataset.u===id) },
  sayfasi(id){ return this.sf.findIndex(t=>t.includes(`data-u="${id}"`)) },
  goster(id){ if(this.bul(id)) return; const e=this.y; this.y=this.yer(this.sayfasi(id)); this.yerles(e,true) },
  gorunen(){ const l=this.dar?[this.l[this.y]]:[this.l[this.y-1]?.children[1],this.l[this.y]?.children[0]]; return l.flatMap(k=>k?[...k.querySelectorAll('.bak,[data-is]')]:[]) },
  yer(p){ return this.dar?p:Math.ceil(p/2) },
  son(){ return this.dar||this.k.inline?this.n-1:this.n },
  ilk(){ return this.k.inline&&!this.dar?1:0 },
  z(j){ return j<this.y?j+1:this.n-j },
  yerles(eski,hemen){
    this.cilt.classList.toggle('hemen',!!hemen)
    this.l.forEach((e,j)=>{
      const a=j<eski, c=j<this.y, z=this.z(j); clearTimeout(e.saat)
      if(a===c||hemen){ e.style.transitionDelay='0ms'; e.style.zIndex=z; e.classList.toggle('cevrik',c); return }
      const g=Math.abs(c?j-eski:eski-1-j)*90; e.style.transitionDelay=g+'ms'; e.style.zIndex=100+(a?j+1:this.n-j); e.classList.toggle('cevrik',c)
      e.saat=setTimeout(()=>{ e.style.zIndex=100+z; e.saat=setTimeout(()=>e.style.zIndex=z,380) },g+330)
    })
    this.cilt.style.translate=this.dar?'':this.y===0?'-25% 0':this.y===this.n?'25% 0':'0 0'
    this.kat.querySelector('.geri').disabled=this.y===this.ilk(); this.kat.querySelector('.ileri').disabled=this.y===this.son()
    this.k.onPage?.(this)
    if(hemen){ this.cilt.offsetWidth; this.cilt.classList.remove('hemen') }
  },
  git(y){ y=Math.max(this.ilk(),Math.min(this.son(),y)); if(y===this.y) return; const e=this.y; this.y=y; this.yerles(e,sakin.matches) },
  yol(ters){
    const a=this.dugme.querySelector('.mini').getBoundingClientRect(), c=this.cilt.getBoundingClientRect(), s=a.height/c.height
    const k=[{transform:`translate(${a.left+a.width/2-c.left-c.width/2}px,${a.top+a.height/2-c.top-c.height/2}px) scale(${s})`},{transform:'none'}]
    return this.cilt.animate(ters?k.reverse():k,{duration:ters?320:520,easing:ters?'ease-in':'cubic-bezier(.2,1.05,.35,1)'})
  },
  ac(){
    if(this.acik()) return; this.cilt.style.transition='none'; this.y=0; this.yerles(0,true); this.kat.hidden=false; this.cilt.offsetWidth; this.cilt.style.transition=''; this.kat.querySelector('.ileri').focus({preventScroll:true})
    this.k.basla?.(this); if(sakin.matches) return this.k.bekle||this.git(1)
    if(!this.onReturn)this.yol(); this.kat.animate([{backgroundColor:'transparent'},{}],{duration:320}); this.dugme.style.visibility='hidden'
    clearTimeout(this.saat); if(!this.k.bekle) this.saat=setTimeout(()=>{ if(this.acik()&&this.y===0) this.git(1) },900)
  },
  async birak(){
    if(!this.acik()||this.gidiyor) return; this.gidiyor=true; clearTimeout(this.saat)
    if(!sakin.matches&&!this.onReturn){ if(this.y){ const e=this.y; this.y=0; this.yerles(e); await new Promise(r=>setTimeout(r,Math.min(700,420+e*40))) } this.kat.classList.add('giden'); await Promise.race([this.yol(true).finished.catch(()=>{}),new Promise(r=>setTimeout(r,360))]) }
    this.kat.hidden=true; this.kat.classList.remove('giden'); this.dugme.style.visibility=''; this.gidiyor=false; if(this.onReturn)await this.onReturn();else this.dugme.focus({preventScroll:true})
  },
  acik(){ return !!this.kat?.isConnected&&!this.kat.hidden },
}
