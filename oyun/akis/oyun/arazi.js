// Kaykaycının evinin zemini: salon, yatak odası ve bahçe tek kesintisiz yüzeydir. Her parça bir formüldür; oyun da çizim de (../dunya.js) buradan okur.
// Ölçü: 25 birim = 1 metre. Ev z<0, bahçe z>0. Salon x<20, yatak odası x>20.
const {min,max,abs,hypot,sqrt,sin,cos,PI}=Math
const KT=/[?&]kat=1\b/.test(globalThis.location?.search||'') // akış haritası (kat.js)
export const W={ad:'oda',y:0}, X0=-320, X1=320, Z0=-260, Z1=280, TAVAN=190
export const tavanY=(x,z)=>z<2?78:TAVAN
export const S=u=>{ u=max(0,min(1,u)); return u*u*(3-2*u) }
// köşesi yuvarlak dikdörtgenin kenarına uzaklık (içeride eksi)
export const yuvar=(x,z,cx,cz,w,d,R)=>{ const a=abs(x-cx)-w/2+R, b=abs(z-cz)-d/2+R; return hypot(max(a,0),max(b,0))+min(max(a,b),0)-R }
const birles=(a,b,k)=>{ const h=max(k-abs(a-b),0)/k; return min(a,b)-h*h*k/4 }
// çeyrek boru: dipte düz, dudakta eğimi 1.8. h yüksekliği için genişlik GEN*h
const EG=1.8, KK=EG/hypot(1,EG), HK=1-sqrt(1-KK*KK)
export const GEN=KK/HK
export const ceyrek=(u,h)=>{ const r=h/HK; u=max(0,min(KK*r,u)); return r-sqrt(r*r-u*u) }
// ---- Çukurlar: s içeride eksi. Derinlik en çok 5.5, ağız dik (yoksa çukurdan havaya çıkılmaz)
const daire=(x,z,cx,cz,r)=>hypot(x-cx,z-cz)-r
// Kanal: noktalardan geçen yumuşak hat; s = hatta uzaklık - yarı en. Yakındaki parçalar 12 birimlik gözlerde durur, 34 birimden uzağı 99 sayılır
const kanal=(N,w)=>{ const P=[],al=i=>N[max(0,min(N.length-1,i))]; for(let i=0;i<N.length-1;i++){ const a=al(i-1),b=al(i),c=al(i+1),e=al(i+2),n=Math.ceil(hypot(c[0]-b[0],c[1]-b[1])/2); for(let k=0;k<n;k++){ const u=k/n,u2=u*u,u3=u2*u,f=q=>.5*(2*b[q]+(c[q]-a[q])*u+(2*a[q]-5*b[q]+4*c[q]-e[q])*u2+(3*b[q]-a[q]-3*c[q]+e[q])*u3); P.push([f(0),f(1)]) } } P.push(N.at(-1))
  const G=new Map(), r=34; for(let i=1;i<P.length;i++){ const [a,b]=[P[i-1],P[i]]; for(let X=Math.floor((min(a[0],b[0])-r)/12);X<=Math.floor((max(a[0],b[0])+r)/12);X++) for(let Z=Math.floor((min(a[1],b[1])-r)/12);Z<=Math.floor((max(a[1],b[1])+r)/12);Z++){ const k=X*1000+Z; (G.get(k)||G.set(k,[]).get(k)).push([a[0],a[1],b[0]-a[0],b[1]-a[1]]) } }
  for(const [k,L] of G) G.set(k,Float64Array.from(L.flat())); const f=(x,z)=>{ const L=G.get(Math.floor(x/12)*1000+Math.floor(z/12)); if(!L) return 99; let m=1e9; for(let i=0;i<L.length;i+=4){ const ax=L[i],az=L[i+1],ux=L[i+2],uz=L[i+3]; let t=((x-ax)*ux+(z-az)*uz)/(ux*ux+uz*uz); t=t<0?0:t>1?1:t; const a=x-ax-ux*t,b=z-az-uz*t,q=a*a+b*b; if(q<m) m=q } m=sqrt(m)-w; return m>20?99:m }, L=[0]; for(let i=1;i<P.length;i++) L.push(L[i-1]+hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])); f.u=(x,z)=>{ let m=1e9,r=[0,0]; for(let i=1;i<P.length;i++){ const [a,b]=[P[i-1],P[i]],ux=b[0]-a[0],uz=b[1]-a[1],t=max(0,min(1,((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz))),q=hypot(x-a[0]-ux*t,z-a[1]-uz*t); if(q<m){ m=q; r=[L[i-1]+hypot(ux,uz)*t,q*Math.sign(ux*(z-a[1])-uz*(x-a[0]))] } } return r }; return f }
// salon çukurundan kapıya ve havuza; havuzdan bahçenin dibini dolanıp yarım borunun ağzına
export const KANAL1=[...(KT?[[-108,-70],[-108,-45],[-108,-15]]:[[-104,-116],[-97,-98],[-84,-72],[-80,-45],[-92,-15]]),[-108,15],[-130,58],[-165,94],[-198,126]], KANAL2=[[-192,176],[-168,188],[-140,192],[-110,187],[-80,177],[-50,182],[-20,206],[10,229],[35,236],[62,229],[92,217],[122,213.5],[152,213.5]]
const KW=KT?18:14, K2W=KT?15.5:14, k1=kanal(KANAL1,KW), k2=kanal(KANAL2,K2W), havuz=(x,z)=>daire(x,z,-215,164,48)
export const havuzS=havuz, kanalU=(x,z)=>{ const a=z<150?k1(x,z):99,b=z>140?k2(x,z):99; return a>6&&b>6?[0,0]:a<b?k1.u(x,z):k2.u(x,z) }
export const CUKUR=[
 // üç çukur ve iki kanal tek oyuk. uc: havuzun ağızlarında kanal sığdır (su dışarı taşmaz), yarım borunun önünde düze çıkar
 {ad:'Büyük kanal',t:7,d:5.5,x0:-280,x1:172,z0:-188,z1:262,bas:KT?[-203,-138]:[-190,-140],s:(x,z)=>{ let s=z<0?KT?daire(x,z,-203,-138,42):birles(daire(x,z,-190,-140,42),daire(x,z,-124,-128,38),16):x<-140?havuz(x,z):99; if(z<150) s=birles(s,k1(x,z),14); if(z>140) s=birles(s,k2(x,z),14); return s },
  uc:(x,z)=>{ let u=x>100?S((150-x)/36):KT&&z<-20&&x>-140?S((z+84)/52):1; if(x<-120&&z>60){ const r=hypot(x+215,z-164), w=S((19-KW-min(k1(x,z),k2(x,z)))/6); u*=1-.54*w*S((r-35)/9)*S((86-r)/24) } return u }},
 {ad:'Park havuzu',t:3,d:5.5,x0:166,x1:304,z0:-160,z1:-30,egik:13,s:(x,z)=>min(yuvar(x,z,240,-118,118,62,3.5),yuvar(x,z,212,-95.5,62,107,3.5))},
 {ad:'Bahçe kasesi',t:0,d:5,x0:-14,x1:66,z0:106,z1:148,bas:[4,128],s:(x,z)=>birles(daire(x,z,4,128,16),daire(x,z,46,126,17.5),16)}]
const cukurH=(c,x,z)=>{ const s=c.s(x,z); if(s>=0) return 0; const d=c.d; if(c.egik){ const u=min(1,-s/c.egik); return -d*(u<.8?u*1.06:1-(1-u)*(1-u)*3.8) } return (ceyrek(GEN*d+s,d)-d)*(c.uc?c.uc(x,z):1) }
export const cukurS=(x,z)=>{ let m=99; for(const c of CUKUR) if(x>c.x0-6&&x<c.x1+6&&z>c.z0-6&&z<c.z1+6) m=min(m,c.s(x,z)); return m }
// ---- Tümsekler ve duvara tırmanan dalgalar
const kubbe=(ad,t,cx,cz,r,h)=>({ad,t,x0:cx-r,x1:cx+r,z0:cz-r,z1:cz+r,s:(x,z)=>daire(x,z,cx,cz,r),h:(x,z)=>h*S(1-hypot(x-cx,z-cz)/r)})
const piramit=(ad,t,cx,cz,w,d,h,e)=>({ad,t,x0:cx-w/2,x1:cx+w/2,z0:cz-d/2,z1:cz+d/2,s:(x,z)=>yuvar(x,z,cx,cz,w,d,e),h:(x,z)=>h*S(-yuvar(x,z,cx,cz,w,d,e)/e)})
// oda kenarı boyunca kıvrılan dalga duvar: m maskesi başını ve sonunu yere indirir
const dalga=(ad,t,cx,cz,w,d,R,h,m,b)=>({ad,t,x0:b[0],x1:b[1],z0:b[2],z1:b[3],s:(x,z)=>max(-(yuvar(x,z,cx,cz,w,d,R)+GEN*h),(.04-m(x,z))*60),h:(x,z)=>ceyrek(yuvar(x,z,cx,cz,w,d,R)+GEN*h,h)*m(x,z)})
// ---- Parkurlar: her biri başka bir hareket ister. rampa: tek yöne kalkan atlama; sirt: iki yüzü çeyrek boru; masa: arka teker düzlüğü; kambur: üstü düz tümsek
// Kenarlar gerçek parkur rampası gibi keskin: yanlar dik duvar (çarpması k2ev.js parkur), tepe köşeli. yer(u,v): u en, v boy
const rampa=(ad,cx,cz,w,L,h,der)=>{ const c=cos(der*PI/180),n=sin(der*PI/180),R=hypot(w/2,L/2), T=L/2; return {ad,bic:'rampa',w,L,yuk:h,yer:(u,v)=>[cx+u*c+v*n,cz-u*n+v*c],t:3,x0:cx-R,x1:cx+R,z0:cz-R,z1:cz+R,s:(x,z)=>{ const v=(x-cx)*n+(z-cz)*c,u=(x-cx)*c-(z-cz)*n; return max(abs(u)-w/2,abs(v)-T) },h:(x,z)=>{ const v=(x-cx)*n+(z-cz)*c,u=abs((x-cx)*c-(z-cz)*n); if(abs(v)>T||u>w/2) return 0; const q=(v+T)/(L-6); return h*(q<1?q*q*(1.6-.6*q):(T-v)/6) }} }
const sirt=(ad,cx,cz,boy,h,yon)=>{ const g=GEN*h, X=yon==='z'?g:boy/2, Z=yon==='z'?boy/2:g; return {ad,bic:'sirt',w:boy,L:2*g,yuk:h,yer:(u,v)=>yon==='z'?[cx+v,cz-u]:[cx+u,cz+v],t:3,x0:cx-X,x1:cx+X,z0:cz-Z,z1:cz+Z,s:(x,z)=>max(abs(x-cx)-X,abs(z-cz)-Z),h:(x,z)=>{ const u=abs(yon==='z'?x-cx:z-cz),v=abs(yon==='z'?z-cz:x-cx); return v>boy/2?0:ceyrek(g-u,h) }} }
const masa=(ad,cx,cz,w,d,h,ex,ez)=>({ad,bic:'masa',w,L:d,yuk:h,ex,ez,yer:(u,v)=>[cx+u,cz+v],t:3,x0:cx-w/2,x1:cx+w/2,z0:cz-d/2,z1:cz+d/2,s:(x,z)=>max(abs(x-cx)-w/2,abs(z-cz)-d/2),h:(x,z)=>h*max(0,min(1,(w/2-abs(x-cx))/ex,(d/2-abs(z-cz))/ez))})
const boruR=(ad,cx,cz,w,h,der)=>{ const c=cos(der*PI/180),n=sin(der*PI/180),L=GEN*h,R=hypot(w/2,L/2); return {ad,bic:'boru',w,L,yuk:h,yer:(u,v)=>[cx+u*c+v*n,cz-u*n+v*c],t:3,x0:cx-R,x1:cx+R,z0:cz-R,z1:cz+R,s:(x,z)=>{ const v=(x-cx)*n+(z-cz)*c,u=(x-cx)*c-(z-cz)*n; return max(abs(u)-w/2,abs(v)-L/2) },h:(x,z)=>{ const v=(x-cx)*n+(z-cz)*c,u=abs((x-cx)*c-(z-cz)*n); return abs(v)>L/2||u>w/2?0:ceyrek(v+L/2,h) }} }
// arka arkaya kabartı: zıplamadan pompalanır, kenarları yere iner
const kabarti=(ad,cx,cz,w,L,n,h)=>({ad,bic:'kabarti',w,L,yuk:h,yer:(u,v)=>[cx+u,cz+v],t:3,x0:cx-w/2,x1:cx+w/2,z0:cz-L/2,z1:cz+L/2,s:(x,z)=>max(abs(x-cx)-w/2,abs(z-cz)-L/2),h:(x,z)=>(.7*S((L/2-abs(z-cz))/4)+(h-.7)*(.5-.5*cos((z-cz+L/2)*2*PI*n/L)))*S((w/2-abs(x-cx))/7)})
// tek dalga: sırtın yanına yaslanan alçak tümsek, yanları dik. Uzunluğu yon ekseninde
const dalgacik=(ad,cx,cz,w,L,h,yon)=>{ const X=yon==='x'?L/2:w/2,Z=yon==='x'?w/2:L/2; return {ad,bic:'dalgacik',w,L,yuk:h,yer:(u,v)=>yon==='x'?[cx+v,cz-u]:[cx+u,cz+v],t:3,x0:cx-X,x1:cx+X,z0:cz-Z,z1:cz+Z,s:(x,z)=>max(abs(x-cx)-X,abs(z-cz)-Z),h:(x,z)=>{ const v=yon==='x'?x-cx:z-cz,u=yon==='x'?z-cz:x-cx; return abs(u)>w/2||abs(v)>L/2?0:h*(.5+.5*cos(2*PI*v/L)) }} }
// ---- Akan zemin: yumuşak birleşen dairelerden yüksek ada (yayla), yanardağ ve kıvrılan dalga duvar. Yerden kesiksiz yükselir, zeminle birlikte çizilir (t:0, boyası plazaS'ten)
const obek=(L,k)=>{ const D=Float64Array.from(L.flat()); return (x,z)=>{ let m=1e9; for(let i=0;i<D.length;i+=3){ const q=hypot(x-D[i],z-D[i+1])-D[i+2]; m=m>1e8?q:birles(m,q,k) } return m } }
const kutuS=(L,p=2)=>({x0:min(...L.map(q=>q[0]-q[2]))-p,x1:max(...L.map(q=>q[0]+q[2]))+p,z0:min(...L.map(q=>q[1]-q[2]))-p,z1:max(...L.map(q=>q[1]+q[2]))+p})
// ban: [x,z,yarıçap] yakınında dik çeyrek boru yerine yatık çıkış olur
const yayla=(ad,L,k,h,ban)=>{ const s=obek(L,k); return {ad,sert:1,t:0,...kutuS(L,k/3),s,h:(x,z)=>{ const q=-s(x,z); if(q<=0) return 0; let w=0; for(const [a,b,r] of ban) w=max(w,S(1.6-1.6*hypot(x-a,z-b)/r)); return ceyrek(q,h)*(1-w)+h*S(q/(h*2.9))*w }} }
const volkan=(ad,cx,cz,r,h)=>{ const R=r+GEN*h; return {ad,sert:1,t:0,agiz:[cx,cz,r,h],x0:cx-R,x1:cx+R,z0:cz-R,z1:cz+R,s:(x,z)=>daire(x,z,cx,cz,R),h:(x,z)=>ceyrek(R-hypot(x-cx,z-cz),h)} }
// N: tepe çizgisi; kayılan yüz çizginin yon tarafında. Arkası toprak şev
const duvarK=(ad,N,h,yon)=>{ const P=[],al=i=>N[max(0,min(N.length-1,i))]; for(let i=0;i<N.length-1;i++) for(let k=0;k<12;k++){ const u=k/12,u2=u*u,u3=u2*u,[a,b,c,e]=[al(i-1),al(i),al(i+1),al(i+2)],f=q=>.5*(2*b[q]+(c[q]-a[q])*u+(2*a[q]-5*b[q]+4*c[q]-e[q])*u2+(3*b[q]-a[q]-3*c[q]+e[q])*u3); P.push([f(0),f(1)]) } P.push(N.at(-1)); const L=[0]; for(let i=1;i<P.length;i++) L.push(L[i-1]+hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])); const T=L.at(-1), G1=GEN*h, A=3+h*1.7, E=14
  const bul=(x,z)=>{ let m=1e9,u=0,q=0; for(let i=1;i<P.length;i++){ const [a,b]=[P[i-1],P[i]],ux=b[0]-a[0],uz=b[1]-a[1],t=max(0,min(1,((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz))),d=hypot(x-a[0]-ux*t,z-a[1]-uz*t); if(d<m){ m=d; u=L[i-1]+hypot(ux,uz)*t; q=d*Math.sign(ux*(z-a[1])-uz*(x-a[0]))*yon } } return [u,q] }
  const mas=u=>S(u/E)*S((T-u)/E), hh=(x,z)=>{ const [u,q]=bul(x,z); return mas(u)*(q>=0?ceyrek(G1-q,h):h*S(1-(-q-3)/(h*1.7))) }
  return {ad,sert:1,t:0,tepe:P.map((p,i)=>[p[0],p[1],mas(L[i])*h]),...kutuS(P.map(p=>[p[0],p[1],max(G1,A)]),0),s:(x,z)=>{ const [u,q]=bul(x,z); return max(q-G1,-q-A,(.03-mas(u))*40) },bant:(x,z)=>{ const [u,q]=bul(x,z); return min(G1-q,q+1,u-3,T-u-3) },h:hh} }
export const PARKURLAR=[
 {...masa('Kambur demir',-194,-16,46,22,2.3,11,8),is:'demir',oda:0,ek:'yalniz tumsek'},
 ...(KT?[]:[{...rampa('Armut atlayışı',-58,-124,26,22,4.4,180),is:'atla',oda:0}]), // üç katlı evde yerinde tezgah rampası var
 {...masa('Dil masası',KT?-150:-136,-16,KT?36:46,12,1.5,5.5,2.2),is:'teker',oda:0},
 ...(KT?[]:[{...sirt('Yatak sırtı',138,-131,40,5,'z'),is:'cevir',oda:1}]),
 masa('Meydan piramidi',254,-118,40,26,3.4,13,9),
 {...masa('Basamak',66,-108,36,13,1.5,2.4,4),is:'teker',oda:1},
 {...sirt('Pencere sırtı',132,34,36,5,'z'),is:'tut',oda:2},
 {...rampa('Çifte atlama',130,150,24,22,4.6,0),is:'atla',oda:2},
 {...rampa('Çifte atlama inişi',130,173,24,22,4.6,180),is:'',oda:2},
 {...masa('Göl masası',-174,226,52,13,1.5,5.5,2.2),is:'teker',oda:2},
 {...sirt('Yarım boru',186,200,38,5,'x'),is:'cevir',oda:2},
 {...sirt('Yarım boru karşısı',186,227,38,5,'x'),is:'',oda:2},
 // büyük halkanın parçaları
 ...(KT?[]:[boruR('Arka duvar borusu',-140,-230.75,76,9.6,180)]), kabarti('Kabartılar',158,92,30,54,3,2.2),
 sirt('Meydan sırtı',70,42,76,5,'x'),
 // sırt + dalga ikizleri: biri uçurur, yanındaki pompalatır
 ...(KT?[]:[sirt('Salon sırtı',-33,-104,26,5,'z'), dalgacik('Salon dalgası',-33,-84,14,28,2.6,'x')]),
 ...(KT?[]:[dalgacik('Yatak dalgası',138,-104,14,28,2.6,'x')]), dalgacik('Pencere dalgası',132,59,14,28,2.6,'x')]
export const YAYLA=[yayla('Bahçe adası',[[4,128,33],[46,126,34]],16,5,[[-29,126,26],[84,130,24],[24,160,20]]), yayla('Oda adası',[[62,-58,22],[92,-56,23]],12,4,[[40,-58,24],[115,-56,24]]),
 volkan('Yanardağ',76.5,94.5,5.5,4.5), volkan('Oda yanardağı',270,-60,5.5,4.5), duvarK('Mercan dalga',[[208,68],[215,87],[215,106],[207,124]],8,1)]
// Meydan: parçaların üstünde durduğu kesintisiz kayma zemini. Oda oda yumuşak daireler; ADA içi çim kalır
const MEYDAN=[obek([[-62,-98,24],[-33,-102,30],[-6,-108,26],[-40,-62,26],[-2,-58,20],[-64,-138,16],[-28,-146,12]],14),obek([[36,-58,22],[66,-58,36],[100,-66,36],[130,-84,36],[165,-100,50],[235,-98,74],[262,-62,42],[140,-132,26]],16),
 obek([[-74,108,22],[-48,104,24],[-10,126,42],[30,128,46],[70,100,44],[100,78,42],[60,62,38],[130,58,46],[165,84,40],[204,92,28],[150,128,40],[132,166,26],[158,196,26],[190,213,26],[-46,66,28],[-84,54,22],[204,30,30]],20)]
// Çiçek adaları: betondan bordür, üstünde kayılır. L daireler, bas: kaymanın başladığı açı
export const ADA=[{L:[[-55,128,8],[-45,136,6.5]],k:8,h:1.6},{L:[[98,116,8],[107,107,6.5]],k:8,h:1.6},{L:[[176,146,7.5],[172,160,6]],k:8,h:1.6}]
for(const a of ADA) a.s=obek(a.L,a.k)
export const plazaS=(x,z)=>{ let m=MEYDAN[z>0?2:x<20?0:1](x,z); if(z>0&&m<4) for(const a of ADA) m=max(m,-a.s(x,z)); return m }
// boyanacak kavis bandı: + ise nokta bir çeyrek borunun yüzünde (değer bandın kenarına uzaklık)
const BANT=[...YAYLA.map(p=>[p,p.bant||((g)=>(x,z)=>{ const s=p.s(x,z); return min(-s,g+s) })(GEN*(p.agiz?p.agiz[3]:p.ad==='Oda adası'?4:5))]),[CUKUR[2],(x,z)=>{ const s=CUKUR[2].s(x,z); return min(-s,GEN*5+s) }]]
export const bant=(x,z)=>{ let m=-9; for(const [p,f] of BANT) if(x>p.x0-9&&x<p.x1+9&&z>p.z0-9&&z<p.z1+9) m=max(m,f(x,z)); return m }
// Dudaktan kalkış: yüksek boruda dik hava verir, akan parçalarda ileri taşır. 0 dik hava; adada/yanardağda .72, iki yüzlü sırtta .45 (karşı yüze iner)
const SIRTI=PARKURLAR.filter(p=>p.bic==='sirt'&&!/^Yarım/.test(p.ad))
export const akar=(x,z)=>{ for(const [p,f] of BANT) if(!p.tepe&&x>p.x0-2&&x<p.x1+2&&z>p.z0-2&&z<p.z1+2&&f(x,z)>-1.4) return .72; for(const p of SIRTI) if(x>p.x0&&x<p.x1&&z>p.z0&&z<p.z1) return .45; return 0 }
export const SLALOM=[0,1,2,3,4].map(i=>[-130+i*16,i%2?148:142])
// bekçiler: [x,z,baktığı yön], görev sırasıyla
export const BEKCI=[KT?[-160,-34,0]:[-194,-36,0],KT?[-46,-112,-PI/2]:[-38,-129,-PI/2],[-136,-34,0],KT?[174,-152,PI]:[160,-136,PI],KT?[82,-92,-PI*.7]:[94,-94,-PI*.7],[134,-11,PI],[112,48,PI*.7],[107,164,PI/2],[-138,222,-.9],[158,245,PI*.75],[-98,128,.0],[8,186,PI]]
// köşe rampaları (k2ev.js levhayla kaplar): x,z köşe; sx,sz duvarın yönü; lx,lz kolların boyu; R köşe yayı
export const KOSE=[{x:-320,z:-2,sx:-1,sz:1,R:24,h:9,lx:72,lz:35},{x:18,z:-2,sx:1,sz:1,R:20,h:7,lx:33,lz:25},{x:18,z:-98,sx:1,sz:0,R:0,h:7,lx:0,lz:107},{x:22,z:-260,sx:-1,sz:-1,R:30,h:10,lx:100,lz:52},{x:22,z:-2,sx:-1,sz:1,R:24,h:8,lx:100,lz:27},...(KT?[{x:320,z:-260,sx:1,sz:-1,R:66,h:14,lx:200,lz:254,mor:['.45,.28,.68','.98,.92,.80']},{x:-320,z:-260,sx:-1,sz:-1,R:62,h:12,lx:144,lz:156,mor:['.14,.44,.48','.97,.90,.76']}]:[])]
export const TUMSEK=[...PARKURLAR,...YAYLA,
 dalga('Karton dalga duvar',1,-150,-130,340,260,62,12,(x,z)=>S((-176-x)/34)*S((-104-z)/34),[-320,-176,-260,-104]),
 // köşe rampaları: evin boş köşeleri ve televizyonun altındaki duvar kayılır
 dalga('Sofra köşesi',1,-151,-131,338,258,24,9,(x,z)=>S((-246-x)/22)*S((z+38)/10),[-320,-246,-38,0]),
 dalga('Kapı köşesi',3,-151,-131,338,258,20,7,(x,z)=>S((x+16)/9)*S((z+28)/8),[-16,20,-28,0]),
 dalga('Televizyon rampası',3,-151,-131,338,258,24,7,(x,z)=>S((x+20)/6)*S((z+206)/14)*S((-98-z)/12),[-6,20,-206,-98]),
 dalga('Yatak köşesi',3,171,-131,298,258,30,10,(x,z)=>S((124-x)/26)*S((-206-z)/16),[20,124,-260,-206]),
 dalga('Oyuncak köşesi',1,171,-131,298,258,24,8,(x,z)=>S((124-x)/24)*S((z+30)/9),[20,124,-30,0]),
 ...(KT?[]:[kubbe('Dev armut koltuk',3,-58,-176,25,7.5),kubbe('Yastık tepesi',3,146,-204,15,3.6)]),
 dalga('Büyük dalga duvar',3,170,-130,300,260,66,14,...(KT?[(x,z)=>S((x-122)/36)*S((-8-z)/26),[120,320,-260,-6]]:[(x,z)=>S((x-240)/30)*S((z+196)/30)*S((-8-z)/26),[236,320,-196,-6]])),
 dalga('Çimen dalgası',5,0,140,640,280,80,12,(x,z)=>S((z-34)/44),[-320,320,34,280]),
 kubbe('Uzak tepe',5,-262,72,40,8)]
// Levhası ayrı çizilen duvar rampaları: kaba zemin örgüsü levhanın altında kalsın diye çizimde biraz iner (kayılan yüzey değişmez)
for(const p of TUMSEK) if(/köşesi$|^Televizyon rampası|^Büyük dalga|^Karton dalga/.test(p.ad)) p.kose=1
// ---- Büyük kot: yatak odasındaki park 8 birim yukarıdadır, pencereden bahçedeki tepeye aynı kotla geçer
export const kot=(x,z)=>x<112?0:z<=0?8*S((x-114)/36)*S((z+214)/34):8*S((x-114)/36)*S((66-z)/54)*S((330-x)/34)
export const PRK={ac:1} // 0: parkursuz zemin (zemin çizilirken)
// 20 birimlik gözlerde yalnız o gözden geçen parçalar durur: her noktada bütün listeye bakılmaz
const GOZ=new Map(), gozBul=(x,z)=>{ const a=Math.floor(x/20),b=Math.floor(z/20),k=a*1000+b; let q=GOZ.get(k); if(!q){ const ic=e=>p=>p.x0-e<(a+1)*20&&p.x1+e>=a*20&&p.z0-e<(b+1)*20&&p.z1+e>=b*20; GOZ.set(k,q={h:TUMSEK.filter(ic(0)),c:CUKUR.filter(ic(0)),t:[...TUMSEK.filter(ic(14)),...CUKUR.filter(ic(14))]}) } return q }
export function H(x,z){ let y=kot(x,z), t=0; const g=gozBul(x,z); for(const p of g.h) if((PRK.ac||!p.bic)&&x>p.x0&&x<p.x1&&z>p.z0&&z<p.z1){ const h=p.h(x,z); t=max(t,!PRK.ac&&p.kose?h-Math.min(.6,h*.5):h) } y+=t; for(const c of g.c) if(x>c.x0&&x<c.x1&&z>c.z0&&z<c.z1) y+=cukurH(c,x,z); return y }
// kayılan yüzeyin türü ve kenarına uzaklığı (çizim için): 0 düz zemin
const TS={s:99,t:0}; export function tur(x,z){ TS.s=99; TS.t=0; for(const p of gozBul(x,z).t) if(x>p.x0-14&&x<p.x1+14&&z>p.z0-14&&z<p.z1+14){ const s=p.s(x,z); if(s<TS.s){ TS.s=s; TS.t=p.t; TS.p=p } } return TS }
const egu=(a,b,c,e)=>{ const m=(b-a)/(2*e); if(abs(m)<3) return m; const p=(b-c)/e,q=(c-a)/e; return abs(p)<abs(q)?p:q } // dik yan duvarın dibinde eğim sayılmaz
export const egim=(x,z,o)=>{ const e=.06,c=H(x,z); o.gx=egu(H(x-e,z),H(x+e,z),c,e); o.gz=egu(H(x,z-e),H(x,z+e),c,e); return o }
export const kenar=(x,z)=>max(X0-x,x-X1,Z0-z,z-Z1)
export const ODALAR=[{ad:'Salon',o:KT?[-40,-110]:[-150,-80]},{ad:'Yatak odası',o:[170,-60]},{ad:'Bahçe',o:[0,120]}]
export const odaBul=(x,z)=>z>0?2:x<20?0:1
export const KIVRIM=[]
