// Oyunun sesi: gerçek kayıtlar (CC0, kaynakları yazi/KAYNAKLAR.md içinde). Hepsi tek dosyada, ses.mp3; D_ ile başlayanlar kesintisiz döner.
import {H,tur,cukurS} from './arazi.js'
const {max,min,abs,hypot,random,sin}=Math, kis=(x,a,b)=>max(a,min(b,x)), yum=(a,b,x)=>{ x=kis((x-a)/(b-a),0,1); return x*x*(3-2*x) }
const YER={_:0.05,pop1:[0.2009,0.33],pop2:[0.6209,0.323],pop3:[1.0339,0.2239],inis1:[1.3478,0.6117],inis2:[2.0495,0.4442],inis3:[2.5837,0.6203],inis4:[3.294,0.4294],demir1:[3.8134,0.5311],demir2:[4.4345,0.5803],demir3:[5.1048,0.486],surt1:[5.6808,0.62],surt2:[6.3908,0.63],vur:[7.1107,0.6],dus1:[7.8007,0.9226],dus2:[8.8133,0.2967],miyav1:[9.2,0.85],miyav2:[10.14,0.78],miyav3:[11.01,0.84],civ1:[11.94,0.28],civ2:[12.31,0.3],horla:[12.7,1.8],uf:[14.59,1.9],gicir:[16.5799,1.6],yirt:[18.2699,1.2],kal1:[19.5599,1.7],kal2:[21.3499,1.4536],D_yol:[22.8935,5.15],D_puruz:[28.1335,4.75],D_demir:[32.9735,2.82],D_mir:[35.8835,5.75],D_kus:[41.7235,8.2],D_dere:[50.0135,6.2],D_cim:[56.3035,3.75],D_ahsap:[60.1435,4.85],D_beton:[65.0835,3.55],D_islak:[68.7235,4.5]}
const DOSYA=fetch(new URL('ses.mp3?v=2',import.meta.url)).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null)
export function sesKur(c){
  const ana=c.createGain(), sik=c.createDynamicsCompressor(), sur=c.createGain(), tek=c.createGain(), ort=c.createGain(); ana.gain.value=1.3; const tavan=c.createDynamicsCompressor(); tavan.threshold.value=-5; tavan.ratio.value=20; tavan.knee.value=0; tavan.attack.value=.001; tavan.release.value=.08; sik.threshold.value=-14; sik.ratio.value=3; sik.attack.value=.003; sik.release.value=.18; sur.gain.value=ort.gain.value=0;
  // mikserin üç kanalı: kayma, efekt, ortam. Sürgü ve düzey ölçer her birinin sonundadır
  const KN={}, kanal=(ad,g)=>{ const a=c.createGain(), o=c.createAnalyser(); o.fftSize=512; g.connect(a).connect(o); a.connect(sik); KN[ad]={a,o,d:new Float32Array(512),v:0} }; kanal('kayma',sur); kanal('efekt',tek); kanal('ortam',ort);
  // küçük oda yankısı, yalnız boost ve tahta tıkırtısı için
  const yan=c.createGain(); { const yk=c.createConvolver(), yg=c.createGain(), n=c.sampleRate*.5|0, b=c.createBuffer(2,n,c.sampleRate); for(let k=0;k<2;k++){ const a=b.getChannelData(k); let s=0; for(let i=0;i<n;i++){ s+=.35*((random()*2-1)-s); a[i]=s*Math.exp(-i/n*7) } } yk.buffer=b; yg.gain.value=.5; yan.connect(tek); yan.connect(yk).connect(yg).connect(tek) }
  const gur=c.createBuffer(1,c.sampleRate*2,c.sampleRate); { const a=gur.getChannelData(0); for(let i=0;i<a.length;i++) a[i]=random()*2-1 }
  const his=(f0,f1,s,g,{q=1,t=0,kalk=.003,h=yan}={})=>{ const T=c.currentTime+t, b=c.createBufferSource(), f=c.createBiquadFilter(), a=c.createGain(); b.buffer=gur; b.loop=true; f.type='bandpass'; f.Q.value=q; f.frequency.setValueAtTime(f0,T); f.frequency.exponentialRampToValueAtTime(f1,T+s); a.gain.setValueAtTime(.0001,T); a.gain.exponentialRampToValueAtTime(g,T+kalk); a.gain.exponentialRampToValueAtTime(.0001,T+s); b.connect(f).connect(a).connect(h); b.start(T,random()*1.5); b.stop(T+s+.02) }
  const ton=(f0,f1,s,g,{t=0,kalk=.002,h=yan}={})=>{ const T=c.currentTime+t, o=c.createOscillator(), a=c.createGain(); o.frequency.setValueAtTime(f0,T); o.frequency.exponentialRampToValueAtTime(f1,T+s); a.gain.setValueAtTime(.0001,T); a.gain.exponentialRampToValueAtTime(g,T+kalk); a.gain.exponentialRampToValueAtTime(.0001,T+s); o.connect(a).connect(h); o.start(T); o.stop(T+s+.02) }
  sik.connect(ana).connect(tavan).connect(c.destination)
  // yere değen sesler (itiş, sürtme) bu kapıdan geçer: kaykay yerden kalkınca kapanır
  const zem=c.createGain(); zem.connect(tek); let zemA=1
  let B=null, kay0=0; const DON={}, bekle=[]
  const pan=(p,hedef)=>{ const o=c.createStereoPanner(); o.pan.value=kis(p,-1,1); o.connect(hedef); return o }
  // tek vuruş: kayıttan bir parça; hız (perde), kazanç, yön ve tını süzgeci
  const cal=(ad,g=1,{hiz=1,p=0,t=0,lp=0,h=tek,bas=0,sure=0}={})=>{ if(!B) return; const [s,n]=YER[ad], b=c.createBufferSource(), a=c.createGain(), T=c.currentTime+t; b.buffer=B; b.playbackRate.value=hiz; a.gain.value=g; let u=b; if(lp){ const f=c.createBiquadFilter(); f.type='lowpass'; f.frequency.value=lp; b.connect(f); u=f } u.connect(a).connect(p?pan(p,h):h); const uz=min(n-bas,sure||n); if(sure){ a.gain.setValueAtTime(g,T+uz/hiz*.6); a.gain.linearRampToValueAtTime(.0001,T+uz/hiz) } b.start(T,s+kay0+bas,uz) }
  const son={}, sec=(...L)=>{ const k=L[0]; let i; do i=random()*L.length|0; while(L.length>1&&i===son[k]); son[k]=i; return L[i] }, sap=(a=.06)=>1+(random()*2-1)*a
  let fisT=0
  // vurulan cisimler: döşeme, içi boş mobilya
  const TAHTA=[[212,.13,1],[498,.075,.7],[871,.05,.45],[1540,.03,.25]], KOF=[[118,.2,1],[236,.14,.7],[405,.08,.4]], cisim=(L,g,t=0,k=1,h=yan)=>{ for(const [f,s,v] of L) ton(f*k,f*k*.97,s,g*v,{t,h}) }
  // döngü kaydından rastgele kısa parça; ıslak dilin şapırtısı
  const parca=(ad,g,sure,lp=0,t=0,h=tek)=>{ const n=YER[ad][1]; cal(ad,g,{bas:random()*(n-sure-.1),sure,lp,t,h}) }, sap_=(g,t=0,h=tek)=>{ parca('D_islak',g*3,.13,2600,t,h); ton(190*sap(.15),420*sap(.1),.06,g*.6,{t:t+.01,kalk:.012,h}) }
  const V={
    pop(g=0){ cal(sec('pop1','pop2','pop3'),.55+.3*g,{hiz:sap()}) },
    inis(s=.4,yer='parke'){ const y=yer==='cim'||yer==='dil'||yer==='kumas'; cal(sec('inis1','inis2','inis3','inis4'),.22+.6*s,{hiz:sap()*(1-.08*s),lp:y?900:0}); if(yer==='dil') sap_(.1+.22*s); if(yer==='cim') parca('D_cim',.5+.7*s,.2); if(yer==='kumas') parca('D_cim',.5+.6*s,.16,700); if(yer==='ahsap') cisim(KOF,.1+.16*s); if(s>.6) cal('vur',.35*s,{hiz:.7,lp:500}) },
    itis(g=1){ if(zemA) cal(sec('surt1','surt2'),.3*g,{hiz:1.35*sap(.1),sure:.3,lp:3800,h:zem}) },
    kay(){ if(zemA) cal(sec('surt2','surt1'),.42,{hiz:.95*sap(),h:zem}) },
    ray(){ cal(sec('demir1','demir2','demir3'),.55,{hiz:sap(.05)}) },
    rayCik(){ cal(sec('pop3','pop2'),.35,{hiz:1.12*sap()}) },
    duvar(s=.5){ cal('vur',.25+.5*s,{hiz:.95*sap()}) },
    dus(){ cal('dus1',.8,{hiz:sap()}); cal('dus2',.5,{t:.12}); cal('inis3',.45,{t:.2,hiz:1.06}) },
    // boost tuşu: tok basış, her tuşta bir perde yukarı (Umut'un sevdiği eski ses)
    tus(i=0){ const n=392*2**([0,4,7][i]/12), g=1.5; ton(165,72,.09,.42*g); his(2900,1300,.022,.2*g); ton(n,n*1.004,.3,.12*g,{kalk:.004}); ton(n*2.01,n*2,.16,.045*g,{kalk:.004}); his(420,1500,.24,.035*g,{q:.8,t:.02,kalk:.09}); his(3300,2100,.016,.07*g,{t:.15}); ton(230,300,.035,.07*g,{t:.15}) },
    nota(f,g=.14,t=0){ const y=f>590; cal(y?'kal2':'kal1',min(.5,g*2.1),{hiz:f/(y?784:392),t}) },
    // kısa hamle: havada savrulan tahtanın rüzgârı. Sürtünme kaydı kullanılmaz, yerde sürtüyormuş gibi duyuluyordu
    fis(g=.1,hiz=1.6){ const n=c.currentTime; if(n-fisT<.05) return; fisT=n; const k=hiz*sap(.08); his(260*k,620*k,.2,min(.1,g*.7),{q:.9,kalk:.07,h:tek}) },
    yirt(){ cal('yirt',.75); cal('pop1',.3,{hiz:.8}) }, gicir(){ cal('gicir',.5,{sure:.62}) }, atla(){ cal('inis1',.6); cal('vur',.35,{hiz:.8}) },
    miyav(p=0,g=.1,uz=1){ cal(sec('miyav1','miyav2','miyav3'),min(.5,g*3.2),{hiz:kis(1.12-.12*uz,.9,1.12)*sap(.05),p}) },
    prr(p=0,g=.1){ cal(sec('civ1','civ2'),min(.5,g*3.4),{hiz:sap(.06),p}) },
    esne(p=0,g=.08){ cal('miyav2',min(.45,g*3),{hiz:.72,p}) },
    horul(p=0,g=.06,ince=1){ cal('horla',g*2.4,{hiz:.8+.45*ince,p,h:ort}); cal('uf',g*2.2,{hiz:.85+.4*ince,p,h:ort,t:1.7/(.8+.45*ince)}) } }
  // ---- Sürekli katmanlar
  const dongu=(ad,hd=sur)=>{ const [s,n]=YER[ad], b=c.createBufferSource(), f=c.createBiquadFilter(), g=c.createGain(), p=c.createStereoPanner(), a=(s+kay0)*B.sampleRate|0, u=n*B.sampleRate|0, k=c.createBuffer(1,u,B.sampleRate); k.copyToChannel(B.getChannelData(0).subarray(a,a+u),0); b.buffer=k; b.loop=true; f.type='lowpass'; f.frequency.value=8000; g.gain.value=0; b.connect(f).connect(g).connect(p).connect(hd); b.start(0,random()*n); return {h:b.playbackRate,f:f.frequency,g:g.gain,p:p.pan} }
  const ruz=(()=>{ const n=c.sampleRate*3, k=c.createBuffer(1,n,c.sampleRate), d=k.getChannelData(0); let s=0; for(let i=0;i<n;i++){ s+=.06*((random()*2-1)-s); d[i]=s*3 } for(let i=0;i<4000;i++) d[i]=d[i]*i/4000+d[n-4000+i]*(1-i/4000); const b=c.createBufferSource(), f=c.createBiquadFilter(), g=c.createGain(); b.buffer=k; b.loop=true; b.loopEnd=(n-4000)/c.sampleRate; f.type='lowpass'; f.frequency.value=300; g.gain.value=0; b.connect(f).connect(g).connect(sur); b.start(); return {f:f.frequency,g:g.gain} })()
  DOSYA.then(a=>a&&c.decodeAudioData(a.slice(0))).then(b=>{ if(!b) return; const d=b.getChannelData(0); let i=0; while(i<d.length&&abs(d[i])<.4) i++; kay0=i<b.sampleRate*.3?i/b.sampleRate-YER._:0; B=b; for(const k of ['yol','puruz','demir','cim','ahsap','beton','islak']) DON[k]=dongu('D_'+k); for(const k of ['mir','kus','dere']) DON[k]=dongu('D_'+k,ort); for(const f of bekle.splice(0)) f() }).catch(()=>{})
  const kur=(k,v,f,p,h)=>{ if(!k) return; const t=c.currentTime; k.g.setTargetAtTime(v,t,zemA?.06:.014); if(f) k.f.setTargetAtTime(f,t,.07); if(p!==undefined&&k.p) k.p.setTargetAtTime(p,t,.1); if(h) k.h.setTargetAtTime(h,t,.08) }
  let hT=1, mT=3, dolu=0, TT=0, ek=0, yzS='', yzT=0
  // Zemin, görünen dokuya göre: kati = oyunun bastığı şey ('yol:karton', 'esya:raf', 'kedi')
  const yuzey=(x,y,z,kati='')=>{ if(kati){ if(/^yol:(tahta|agac)|raf|masa|bank|dolab|ünite|akvaryum|altı|başı|gövde/.test(kati)) return 'ahsap'; if(/^yol/.test(kati)) return 'dil'; if(/minder|koltuk|yatak|kedi|mantar|kitap/.test(kati)) return 'kumas'; return 'ahsap' }
    const q=tur(x,z); if(q.s<0&&q.p){ const ad=q.p.ad; if(/Dil|Göl masası/.test(ad)) return 'dil'; if(q.p.bic) return 'rampa'; if(q.p.d) return 'dil'; if(/Çimen/.test(ad)) return 'cim'; return 'kumas' } return z>0?abs(x+112)<26&&z<34?'dil':'cim':'parke' }
  // her yüzeyin karışımı: [kayıt, kazanç, parlaklık, perde]
  const YZ={parke:[['yol',.95,5200,1],['puruz',.06,4000,1]],ahsap:[['ahsap',1.35,2600,1.12],['yol',.3,900,.8]],rampa:[['beton',1.15,7500,1.1],['puruz',.3,6500,1.1]],dil:[['islak',.62,2600,.9],['yol',.42,520,.72]],kumas:[['cim',.34,900,.62],['ahsap',.5,300,.7]],cim:[['cim',.95,7000,1],['ahsap',.35,420,.8]]}, KAT=['yol','puruz','cim','ahsap','beton','islak'], KX={}
  return {...V,zemin:()=>zem.gain.value,seviye(k,v){ KN[k]?.a.gain.setTargetAtTime(v,c.currentTime,.03) },duzey(k){ const q=KN[k]; q.o.getFloatTimeDomainData(q.d); let m=0; for(const x of q.d) m=max(m,abs(x)); return q.v=max(m,q.v*.86) },YZ,hazirsa:f=>B?f():bekle.push(f),c,yuzey,cikis:tek,sus(){ for(const g of [sur,ort]) g.gain.setTargetAtTime(0,c.currentTime,.04) },
    cal(f,s,tip,g,k){ k===1||s>=.28&&(tip==='sine'||tip==='triangle')?V.nota(f,g):V.fis(g,f>350?1.9:1.35) },
    // o: {x,y,z,h hız,yer,ray,kayma,fren,dus, sag:[x,z] kameranın sağı, kedi:{x,z}, bekci:[{x,z,uyku}]}
    adim(dt,o){ TT+=dt; { const a=o.yer&&!o.ray&&!o.dus?1:0; if(a!==zemA){ zemA=a; zem.gain.cancelScheduledValues(c.currentTime); zem.gain.setTargetAtTime(a,c.currentTime,a?.004:.014) } } for(const g of [sur,ort]) g.gain.setTargetAtTime(1,c.currentTime,.12); const yz=yuzey(o.x,o.y,o.z,o.kati), Y=YZ[yz], h=o.h, d=o.yer&&!o.ray&&!o.dus?yum(.4,15,h):0, hz=.62+.027*h
      const yon=(x,z)=>{ const a=x-o.x,b=z-o.z,l=hypot(a,b)||1; return [l,kis((a*o.sag[0]+b*o.sag[1])/l,-1,1)*min(1,l/12)*.8] }
      const ka=min(1,o.kayma+.7*o.fren); for(const k of KAT) KX[k]=null; for(const q of Y) KX[q[0]]=q
      for(const k of KAT){ const q=KX[k]; kur(DON[k],((q?q[1]*(1-.4*ka):0)+(k==='puruz'&&(yz==='parke'||yz==='rampa'||yz==='ahsap')?.5*ka:0)+(k==='cim'&&yz==='cim'?.4*ka:0))*d,q?q[2]*(.6+.02*h)*(1+.7*ka):k==='puruz'?6500:undefined,undefined,hz*(q?q[3]:1)*(1+.25*ka)) }
      // döşeme aralıkları ve ek yerleri: ön, sonra arka teker; yüzey değişince kenardan inip çıkma tıkırtısı
      if(d>.05){ ek+=h*dt; const ar={parke:9.5,ahsap:6.5,rampa:12,dil:5.5}[yz], ik=min(.12,2.2/max(6,h)), g=.05+.075*d; if(ar&&ek>ar){ ek%=ar; if(yz==='dil') sap_(.05*d*(.5+random()),0,sur); else if(yz==='rampa'){ cal('vur',.16*d,{hiz:1.9*sap(),h:sur}); cal('vur',.12*d,{hiz:2*sap(),t:ik,h:sur}) } else { const L=yz==='ahsap'?KOF:TAHTA; cisim(L,g,0,.7*sap(.08),sur); cisim(L,g*.8,ik,.74*sap(.08),sur) } }
        if(yzS&&yz!==yzS&&TT-yzT>.25){ yzT=TT; const yu=yz==='cim'||yz==='kumas'||yz==='dil'; cal('vur',.3*d,{hiz:1.25*sap(),lp:yu?700:3200,h:sur}); cal('vur',.24*d,{hiz:1.35*sap(),lp:yu?700:3200,t:ik,h:sur}) } yzS=yz } else if(!o.yer) yzS=''
      const r=o.ray?yum(.5,15,h):0; kur(DON.demir,.95*r,3000+190*h,undefined,.8+.016*h); ruz.g.setTargetAtTime(.5*yum(12,31,h)*(o.yer||o.ray?1:.25),c.currentTime,o.yer||o.ray?.12:.03); ruz.f.setTargetAtTime(220+22*h,c.currentTime,.12)
      const dis=yum(-26,14,o.z), su=max(0,1-max(0,cukurS(o.x,o.z))/46)*(o.z>90?1:0); kur(DON.kus,.55*dis,7000); kur(DON.dere,.75*su,6000)
      if((hT-=dt)<0){ hT=4.2+random()*1.6; let e=null,m=44; for(const b of o.bekci||[]) if(b.uyku){ const l=hypot(b.x-o.x,b.z-o.z); if(l<m){ m=l; e=b } } if(e){ const [l,p]=yon(e.x,e.z); V.horul(p,.2*yum(44,8,l),.8+((e.x*7+e.z)%5+5)%5*.09) } }
      if(o.kedi){ const [l,p]=yon(o.kedi.x,o.kedi.z); kur(DON.mir,.8*yum(30,7,l),900,p); if(o.kediOlay&&l<80){ const g=yum(80,10,l), k=o.kediOlay; if(k==='gerin') V.esne(p,.09*g); else if(k!=='yala') V.prr(p,.11*g) } mT-=dt; if(mT<0){ mT=8+random()*10; if(l<70) random()<.4?V.prr(p,.09*yum(70,12,l)):V.miyav(p,.05+.06*yum(70,12,l),.7+random()*.9) } if(l<9&&dolu<=0){ dolu=5; V.miyav(p,.13,.6) } dolu-=dt } } }
}
