// "Nasıl yapılır?": görev kartındaki soru işareti. Karakter, görevi kendi yerinde gerçek fizikle yapar; basılan tuş altta yanar.
// Her görev: bas [x,z,yön,hız,yükseklik (yerdeyse yok)], sure, tus (gösterilecek tuşlar), soz [klavye, telefon], bot(t,D,a)
const P=Math.PI, {abs,min,max,hypot,atan2,sign}=Math
const TUS={zip:['Boşluk','Zıpla'],z:['Z','Zıpla’yı sola kaydır'],x:['X','Zıpla’yı sağa kaydır'],c:['C basılı','Zıpla’yı aşağı kaydır, tut'],tut:['C basılı','Zıpla’yı basılı tut'],yon:['Ok tuşları','Sol parmak']}
export const NASIL={
 'Raf zinciri':{bas:[-8,-239.9,-P/2+.07,16,38.05],sure:7,tus:['zip'],soz:['Zincire düz sür, ucuna gelmeden az önce Boşluk’a dokun. Tezgaha kadar kayarsın.','Zincire düz sür, ucuna gelmeden az önce Zıpla’ya dokun. Tezgaha kadar kayarsın.'],bot:(t,D,a)=>a.zip(D.x+27.3,.3)},
 'Cetvel':{bas:[109,-206,0,16,17.05],sure:6,tus:['zip'],soz:['Uzun masadan cetvele düz sür, ucuna gelince Boşluk’a dokun.','Uzun masadan cetvele düz sür, ucuna gelince Zıpla’ya dokun.'],bot:(t,D,a)=>a.zip(-194-D.z,.3)},
 'Kambur demir':{bas:[-112,-16,-P/2,16],sure:7,tus:['zip'],soz:['Demire düz sür, ucuna gelince Boşluk’a dokun. Üstüne konunca kayarsın.','Demire düz sür, ucuna gelince Zıpla’ya dokun. Üstüne konunca kayarsın.'],bot:(t,D,a)=>a.zip(D.x+148,.2)},
 'Armut atlayışı':{bas:[-58,-100,P,16],sure:3.6,tus:['zip'],soz:['Hızlan, rampanın tepesinde Boşluk’a bas ve armut koltuğa uç.','Hızlan, rampanın tepesinde Zıpla’ya bas ve armut koltuğa uç.'],bot:(t,D,a)=>a.zip(D.z+128,.4)},
 'Dil masası':{bas:[-109,-16,-P/2,13],sure:5,tus:['c'],soz:['Masanın üstüne çık, çıkınca C’ye basılı tut. Ön tekerler kalkar, öyle git.','Masanın üstüne çık, sonra Zıpla’yı aşağı kaydırıp basılı tut. Ön tekerler kalkar, öyle git.'],bot:(t,D,a)=>a.tut('c',D.x<-118&&D.x>-153)},
 'Yatak sırtı':{bas:[112,-125,P/2,15],sure:3.6,tus:['zip','z'],soz:['Tepede Boşluk’la atla, havadayken hemen Z’ye bas.','Tepede Zıpla, havadayken tuşu sola kaydır.'],bot:(t,D,a)=>{ a.zip(131-D.x,.5); a.bir('z',!D.yer&&D.x>131) }},
 'Basamak':{bas:[66,-88,P,13],sure:3.6,tus:['zip','z'],soz:['Basamağa çık, ucunda Boşluk’la atla, havada Z’ye bas.','Basamağa çık, ucunda Zıpla, havada tuşu sola kaydır.'],bot:(t,D,a)=>{ a.zip(D.z+107,.4); a.bir('z',!D.yer&&D.z<-108) }},
 'Kademeli iniş':{bas:[192,-28,-P/2,14],sure:5,tus:['zip'],soz:['Rampadan demire yaklaş, ucunda Boşluk’a dokun, aşağı kadar kay.','Rampadan demire yaklaş, ucunda Zıpla’ya dokun, aşağı kadar kay.'],bot:(t,D,a)=>a.zip(D.x-178,.2)},
 'Pencere sırtı':{bas:[100,34,P/2,16],sure:3.6,tus:['zip','tut'],soz:['Tepede Boşluk’la atla, havada C’ye basılı tut. İnmeden bırak.','Tepede Zıpla, havada tuşu basılı tut. İnmeden bırak.'],bot:(t,D,a)=>{ a.zip(124-D.x,.6); a.tut('tut',!D.yer&&D.hav>.05&&D.vy>-3) }},
 'Çifte atlama':{bas:[130,124,0,18],sure:3.6,tus:['zip'],soz:['Hızlı gel, rampanın ucunda Boşluk’a bas, karşı rampaya kon.','Hızlı gel, rampanın ucunda Zıpla’ya bas, karşı rampaya kon.'],bot:(t,D,a)=>a.zip(151.5-D.z,.4)},
 'Göl masası':{bas:[-218,226,P/2,13],sure:5.4,tus:['c'],soz:['Uzun masaya çık, üstünde C’ye basılı tut, ön tekerler havada git.','Uzun masaya çık, üstünde Zıpla’yı aşağı kaydırıp basılı tut.'],bot:(t,D,a)=>a.tut('c',D.x>-197&&D.x<-152)},
 'Yarım boru':{bas:[186,213,0,9],sure:8,tus:['yon','zip'],soz:['İki sırtın arasında dön, çıkmadan 3 kez Boşluk’la zıpla.','İki sırtın arasında dön, çıkmadan 3 kez Zıpla’ya dokun.'],bot:(t,D,a)=>{ const f=atan2(186-D.x,213-D.z)-D.yaw; a.yon(D.yer?max(-1,min(1,-3*atan2(Math.sin(f),Math.cos(f))*(hypot(D.x-186,D.z-213)>9?1:.25))):0,D.yer&&hypot(D.vx,D.vz)<8?1:0); a.her('zip',D.yer&&t>a.son+1.1&&hypot(D.x-186,D.z-213)<11,.35) }},
 'Boynuz slalomu':{bas:[-146,152,P/2,9],sure:9,tus:['yon'],soz:['Yavaş gel. İlk boynuzun sağından, sonrakinin solundan; hep taraf değiştir.','Yavaş gel. İlk boynuzun sağından, sonrakinin solundan; hep taraf değiştir.'],bot:(t,D,a)=>{ const i=max(0,min(4,Math.round((D.x+136)/16))), x=-130+i*16, z=(i%2?148:142)+(i%2?-5:5), f=atan2(max(3,x-D.x),z-D.z)-D.yaw; a.yon(max(-1,min(1,-f*3)),hypot(D.vx,D.vz)<9?1:0) }},
 'Kademe demiri':{bas:[-14,171,P/2,15],sure:6,tus:['zip'],soz:['Demire düz sür, ucunda Boşluk’a dokun, iki kademe de üstünde kal.','Demire düz sür, ucunda Zıpla’ya dokun, iki kademe de üstünde kal.'],bot:(t,D,a)=>a.zip(4-D.x,.24)},
 'Bütün ev ayakta':{bas:[-62,-122,-P/2,15],sure:8,tus:['zip','z','x','c'],soz:['Kombo bitmesin diye araya arka teker koy: zıpla + Z, C, zıpla + X, C, zıpla.','Kombo bitmesin diye araya arka teker koy: zıpla ve sola kaydır, aşağı kaydır, zıpla ve sağa kaydır.'],bot:(t,D,a)=>{ const n=a.say; a.her('zip',D.yer&&n<3&&t>a.son+1.15&&t>.4,.45); a.bir('z',!D.yer&&n===1&&D.hav>.08); a.bir('x',!D.yer&&n===2&&D.hav>.08); a.tut('c',D.yer&&n>0&&n<3&&t>a.son+.2) }}}
export function nasilKur({D,IN,GV,$,kok,ufak,api}){
  let S=null; const kutu=$('nasil'), dok=()=>kok.classList.contains('dokun')?1:0
  const a={zip(u,g){ if(S.zip) return; if(u<4) IN.bas=true; if(u<=0){ S.zip=1; IN.bas=false; yak('zip',.45); api.zipla(g) } },
    her(k,c,g){ if(c){ a.son=S.t; a.say++; yak('zip',.4); api.zipla(g) } },
    bir(k,c){ if(c&&!S.y[k]){ S.y[k]=1; yak(k,.5); k==='z'?api.flip():api.shove() } }, tut(k,c){ IN.c=c; if(c) yak(k,.12) }, yon(x,g){ IN.x=x; IN.g=g; if(abs(x)>.15) yak('yon',.12) }, son:0, say:0}
  const yak=(k,s)=>S.isik[k]=max(S.isik[k]||0,s)
  const basa=()=>{ const [x,z,y,v,h]=S.n.bas; api.koy(x,z,y,v,h); Object.assign(S,{t:0,zip:0,y:{}}); a.son=a.say=0 }
  // bot: ölçümde de aynı hareketler koşulur
  const sur=dt=>{ IN.x=IN.y=0; IN.g=1; IN.c=IN.bas=IN.birak=IN.hiz=IN.z=IN.xx=false; S.n.bot(S.t,D,a); S.t+=dt }
  const kapat=dene=>{ if(!S) return; const s=S; S=null; kok.classList.remove('gosteri'); api.geri(s.ani); if(dene){ const [x,z,y,,h]=s.n.bas; api.koy(x,z,y,0,h); ufak('Sıra sende') } IN.x=IN.g=IN.y=0; IN.c=IN.bas=IN.birak=IN.z=IN.xx=false }
  $('gorevSor').onclick=e=>{ e.currentTarget.blur(); ac() }; $('nasilKapat').onclick=()=>kapat(); $('nasilDene').onclick=()=>kapat(1)
  function ac(ad){ const g=ad?{ad}:GV.GOREV[GV.simdi()]; if(S||!g||!NASIL[g.ad]||D.mod!=='oyun') return; const n=NASIL[g.ad], d=dok(); S={n,ani:api.ani(),t:0,y:{},isik:{}}; D.demo=1; kok.classList.add('gosteri'); $('nasilAd').textContent=g.ad; $('nasilSoz').textContent=n.soz[d]; $('nasilTus').replaceChildren(...n.tus.map(k=>{ const b=document.createElement('kbd'); b.textContent=TUS[k][d]; b.dataset.k=k; return b })); basa() }
  return {ac,kapat,acik:()=>!!S,adim(dt){ sur(dt); if(D.dus>0&&D.dus<.5||S.t>S.n.sure) basa() },
    kare(dt){ for(const b of $('nasilTus').children){ const k=b.dataset.k; S.isik[k]=max(0,(S.isik[k]||0)-dt); b.classList.toggle('bas',S.isik[k]>0) } },
    dene(ad,dt,sn){ S={n:NASIL[ad],t:0,y:{},isik:{}}; basa(); let r=0; while(S.t<sn&&!r&&!D.dus){ sur(dt); api.adim(dt); r=GV.bit.has(ad) } S=null; return r } }
}
