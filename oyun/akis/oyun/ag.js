// Beraber kayma: sitede aynı anda Akış oynayanlar birbirini odada görür.
// Herkes kendi pozunu saniyede birkaç kez sunucuya yazar, ötekilerinkini tek bir akıştan dinler; çarpışma yok, herkes kendi oyununu oynar.
// Sunucu Firebase Realtime Database: yalnız fetch ve EventSource kullanılır, ek kütüphane yok. Adres ag-ayar.js'de; boşsa hiçbir şey yapılmaz.
import * as T from 'three'
import {adamYap} from './oyuncak.js?v=13'
import {kodla,coz,KOD} from './stil.js'
import {kanatYap} from './kanat.js'
import {AG} from './ag-ayar.js'
const yerel=/^(127\.0\.0\.1|localhost)$/.test(location.hostname), KOK=((yerel&&new URLSearchParams(location.search).get('ag'))||AG).replace(/\/$/,''), YOL=KOK+'/akis/o'
const DUNYA=4, N=46+KOD, ACI=[7,8,9,10,43,44], GEC=180, kar=(a,b,k)=>a+(b-a)*k, aci=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k
export function agKur({A,Z,D,dag,KAR,sahne,yer}){
  const bos=()=>{}; if(!KOK) return Object.assign(bos,{say:()=>0})
  const ben=Math.random().toString(36).slice(2,10), oteki=new Map(), kukla=[], EN=matchMedia('(pointer:coarse)').matches?3:5, kisi=document.getElementById('kisi')
  let es=null, ofs=null, enT=0, sonG=0, sonS='', yolda=false, yazili=false, kur=0
  // ---- gönder
  const topla=()=>{ const k=A.kok, r=k.rotation, p=k.position, th=A.tahta, q=th.quaternion, ky=A.kay, d=Z.ayakD
    const v=[DUNYA,(A.cepli()?16:0)|(D.uc?32:0),D.yzN|0,D.ucS||0,p.x,p.y,p.z,r.x,r.y,r.z,A.ic.rotation.x,A.ic.position.y,
      ...Z.kalca.toArray(),...Z.ayaklar[0].toArray(),...Z.ayaklar[1].toArray(),...Z.eller[0].toArray(),...Z.eller[1].toArray(),Z.don,Z.egil,Z.yat,Z.bas,Z.basX,Z.basZ,d?d[0]:-1.35,d?d[1]:-1.35,Z.ayakE||0,
      th.position.x,th.position.y,th.position.z,q.x,q.y,q.z,q.w,ky.rotation.x,ky.rotation.z,ky.position.y,...kodla(KAR)] // son sayılar: karakterin görünüşü
    return v.map((x,i)=>i<3||i>45?x:Math.round(x*100)).join(',') }
  const yaz=(now)=>{ const s=topla(), durgun=s.split(',').slice(4,7).join()===sonS.split(',').slice(4,7).join(); if(yolda||now-sonG<(durgun?1000:125)) return; sonG=now; sonS=s; yolda=yazili=true
    fetch(YOL+'/'+ben+'.json?x-http-method-override=PUT',{method:'POST',body:JSON.stringify({p:s,t:{'.sv':'timestamp'}})}).catch(bos).finally(()=>yolda=false) }
  const sil=id=>{ try{ navigator.sendBeacon(YOL+'/'+id+'.json?x-http-method-override=DELETE','') }catch{} }, cik=()=>{ if(yazili){ yazili=false; sil(ben) } }
  // ---- dinle
  const koy=(id,d,now)=>{ if(id===ben){ if(d&&typeof d.t==='number') ofs=d.t-Date.now(); return } if(!d||typeof d.p!=='string'||typeof d.t!=='number'){ const o=oteki.get(id); if(o){ birak(o); oteki.delete(id) } return }
    const v=d.p.split(',').map(Number); if(v.length!==N||v.some(x=>!isFinite(x))) return; for(let i=3;i<46;i++) v[i]/=100; enT=Math.max(enT,d.t)
    let o=oteki.get(id); if(!o){ if(oteki.size>60) return; oteki.set(id,o={id,l:[],k:null,t:0,sil:0}) } o.t=d.t; o.l.push({z:now,v}); if(o.l.length>3) o.l.shift() }
  const al=(e,yama)=>{ let m; try{ m=JSON.parse(e.data) }catch{ return } if(!m) return; const now=performance.now(), p=(m.path||'/').split('/').filter(Boolean)
    if(!p.length){ const d=m.data||{}; if(!yama) for(const id of [...oteki.keys()]) if(!d[id]) koy(id,null,now); for(const id in d) koy(id,d[id],now) } else if(p.length===1) koy(p[0],m.data,now) }
  const baglan=()=>{ if(es) return; es=new EventSource(YOL+'.json'); es.addEventListener('put',e=>al(e,false)); es.addEventListener('patch',e=>al(e,true)) }, kes=()=>{ es?.close(); es=null }
  addEventListener('pagehide',()=>{ cik(); kes() }); document.addEventListener('visibilitychange',()=>{ if(document.hidden){ cik(); kes() } })
  // ---- kuklalar: öteki oyuncuların karakteri, gelen pozu aynen oynar
  const kuklaYap=()=>{ const a=adamYap(true), Zk={kalca:new T.Vector3(),ayaklar:[new T.Vector3(),new T.Vector3()],eller:[new T.Vector3(),new T.Vector3()]}; a.kok.rotation.order='YXZ'; a.kok.visible=a.golge.visible=false; sahne.add(a.kok,a.golge); return {a,Z:Zk,kanat:kanatYap(a.ic),f:-1,w:-1,o:null} }
  const birak=o=>{ if(o.k){ o.k.o=null; o.k.a.kok.visible=o.k.a.golge.visible=false; o.k=null } }
  const V=new Array(N)
  const oynat=(k,o,now,t)=>{ const l=o.l, tr=now-GEC; let a=l[0], b=l[l.length-1]; for(let i=0;i<l.length-1;i++) if(l[i+1].z>=tr){ a=l[i]; b=l[i+1]; break } else a=l[i+1]
    const q=a===b?1:Math.min(1.25,Math.max(0,(tr-a.z)/(b.z-a.z))), uzak=Math.hypot(b.v[4]-a.v[4],b.v[5]-a.v[5],b.v[6]-a.v[6])>12; for(let i=0;i<N;i++) V[i]=i<3||i>45||uzak?b.v[i]:ACI.includes(i)?aci(a.v[i],b.v[i],q):kar(a.v[i],b.v[i],q)
    const {a:m,Z:z}=k, kd=Array.from(V).slice(46,N), f=kd.join('_'); if(f!==k.f){ const K=coz(...kd); if(m.hazirla(K,3)){ k.f=f; m.gor(K) } } // görünüş parça parça kurulur, oyun takılmaz if(V[0]!==k.w){ k.w=V[0]; m.kis(V[0]===1) }
    m.kok.visible=k.f!==-1; m.kok.position.set(V[4],V[5],V[6]); m.kok.rotation.order=V[1]&32?'YZX':'YXZ'; m.kok.rotation.set(V[7],V[8],V[9]); m.ic.rotation.set(V[10],0,0); m.ic.position.y=V[11]
    z.kalca.fromArray(V,12); z.ayaklar[0].fromArray(V,15); z.ayaklar[1].fromArray(V,18); z.eller[0].fromArray(V,21); z.eller[1].fromArray(V,24); z.don=V[27]; z.egil=V[28]; z.yat=V[29]; z.bas=V[30]; z.basX=V[31]; z.basZ=V[32]; z.ayakD=[V[33],V[34]]; z.ayakE=V[35]
    m.poz(z); k.kanat(z,V[3],t); m.yuzS(V[2]); m.cep(!!(V[1]&16)); m.tahta.position.set(V[36],V[37],V[38]); m.tahta.quaternion.set(V[39],V[40],V[41],V[42]).normalize(); m.kay.rotation.set(V[43],0,V[44]); m.kay.position.y=V[45]
    const h=yer(V[4],V[6],V[5]+.6), s=Math.max(.35,1-(V[5]-h)*.07); m.golge.position.set(V[4],h+.04,V[6]); m.golge.scale.setScalar(s); m.golge.visible=V[5]-h<14 }
  let sonSay=-1
  const adim=t=>{ const now=performance.now(), oyun=D.mod==='oyun'&&!D.demo&&!document.hidden; if(oyun){ baglan(); yaz(now) } else cik()
    const sn=ofs!=null?Date.now()+ofs:enT, w=DUNYA, gor=[]; for(const o of oteki.values()){ const yas=sn-o.t; if(yas>45000&&!o.sil){ o.sil=1; sil(o.id) } const v=o.l[o.l.length-1].v; if(!oyun||yas>6000||v[0]!==w){ birak(o); continue } o.u=(v[4]-D.x)**2+(v[6]-D.z)**2; gor.push(o) }
    gor.sort((a,b)=>a.u-b.u); for(const o of gor.slice(EN)) birak(o)
    for(const o of gor.slice(0,EN)){ if(!o.k){ let k=kukla.find(k=>!k.o); if(!k){ if(now-kur<400) continue; kur=now; kukla.push(k=kuklaYap()) } k.o=o; o.k=k; k.a.kok.visible=true } oynat(o.k,o,now,t) }
    if(gor.length!==sonSay&&kisi){ sonSay=gor.length; kisi.textContent=sonSay?`Evde ${sonSay+1} kişi kayıyorsunuz`:''; kisi.classList.toggle('var',!!sonSay) } }
  return Object.assign(adim,{say:()=>[...oteki.values()].filter(o=>o.k).length,ben,oteki})
}
