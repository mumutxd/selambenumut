// Ters dönebilen parkurlar: halka, burgu, çift halka, boru. Yüzey formülle verilir; kaykay yüzeyin üstünde en düz yoldan gider.
// Yardım yok: yönü oyuncu verir, yaslanma kuvveti (hız² / yarıçap) yerçekimini yenemezse yüzeyden kopar.
import {H} from './arazi.js'
import {KAT} from '../kat.js'
const {sin,cos,PI,min,max,abs,hypot,atan2,asin,exp}=Math
// bas: geliş yönü (derece, 0 = +z, 90 = +x). R yarıçap, kay: bir turda yana kayma, w yarı en, yan: kaymanın yönü
export const TERS=[
 {ad:'360 halka',tip:'halka',x:173.5,z:-88,bas:180,R:4.6,kay:7.2,tur:1,w:2.6,yan:1,renk:'turuncu'},
 {ad:'Burgu',tip:'halka',x:-273,z:-132,bas:180,R:4.2,kay:20,tur:1,w:3.3,yan:1,renk:'nane'},
 {ad:'Çift halka',tip:'halka',x:58,z:32.5,bas:90,R:4.6,kay:6.2,tur:2,w:2.4,yan:1,renk:'gok'},
 {ad:'Yutak',tip:'boru',x:250,z:249,bas:270,R:4.9,L:44,renk:'hardal'}]
// tup: noktalardan geçen kapalı boru, katları bağlar. p'de y boşsa yer. kat: üst katta, kendi hız şeridi kat.js'te
if(KAT){ Object.assign(TERS[1],{x:-94,z:-175,y:21,bas:0,R:4.4,kay:22,yan:1,kat:1}) // burgu ikinci terasta: yamaçtan gelen hızla girilir
 TERS.push({ad:'Pikap halkası',tip:'halka',kat:1,x:160,z:-192,y:30,bas:-90,R:4,kay:6.5,tur:1,w:2.5,yan:1,renk:'nane'},
 {ad:'Salon kaydırağı',tip:'tup',kat:1,renk:'turuncu',p:[[-68,32,-225],[-63,31.6,-216],[-63,27,-200],[-67,19,-183],[-72,10.5,-167],[-76,4,-151],[-77,1,-137],[-77,null,-123]]},
 {ad:'Oda kaydırağı',tip:'tup',kat:1,renk:'lila',p:[[122,30,-174],[122,29.7,-160],[114,24.5,-136],[101,17.5,-110],[96,11.5,-84],[96,6.5,-60],[96,1.6,-40],[96,null,-27]]}) }
const cat=(a,b,c,d,u)=>.5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u*u*u)
function tupKur(e){ const N=e.p.map(([x,y,z,k])=>[x,y??H(x,z)+(k||0),z]), al=i=>{ if(i<0) return N[0].map((v,k)=>2*v-N[1][k]*(k===1?0:1)-(k===1?v:0)); if(i>=N.length){ const a=N.at(-1),b=N.at(-2); return [2*a[0]-b[0],a[1],2*a[2]-b[2]] } return N[i] }, Q=[]
 for(let i=0;i<N.length-1;i++) for(let k=0;k<40;k++) Q.push([0,1,2].map(q=>cat(al(i-1)[q],al(i)[q],al(i+1)[q],al(i+2)[q],k/40))); Q.push(N.at(-1)); const S=[0]; for(let i=1;i<Q.length;i++) S.push(S[i-1]+hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1],Q[i][2]-Q[i-1][2])); e.L=S.at(-1); e.n=Math.round(e.L); e.ad_=e.L/e.n; e.C=[]; let j=0
 for(let i=0;i<=e.n;i++){ const s=i*e.ad_; while(j<Q.length-2&&S[j+1]<s) j++; const u=min(1,(s-S[j])/(S[j+1]-S[j])); e.C.push([0,1,2].map(q=>Q[j][q]+(Q[j+1][q]-Q[j][q])*u)) }
 e.T=e.C.map((c,i)=>{ const a=e.C[max(0,i-1)],b=e.C[min(e.n,i+1)],d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hypot(...d); return d.map(v=>v/l) }); for(const i of[0,e.n]){ const t=e.T[i],l=hypot(t[0],t[2]); e.T[i]=[t[0]/l,0,t[2]/l] }
 e.R??=4.9; e.w=3.6; e.x=N[0][0]; e.y=N[0][1]+.42; e.z=N[0][2]; e.bas=atan2(e.T[0][0],e.T[0][2])*180/PI }
// tüpün s noktasındaki dibi, yönü, sağı ve yukarısı
const F={c:[0,0,0],t:[0,0,0],a:[0,0,0],u:[0,0,0]}
export function tupYer(e,s){ const q=max(0,min(e.L,s)),f=min(e.n-1e-6,q/e.ad_),i=Math.floor(f),k=f-i; for(let j=0;j<3;j++){ F.c[j]=e.C[i][j]+(e.C[i+1][j]-e.C[i][j])*k; F.t[j]=e.T[i][j]+(e.T[i+1][j]-e.T[i][j])*k } let l=hypot(...F.t); for(let j=0;j<3;j++){ F.t[j]/=l; F.c[j]+=F.t[j]*(s-q) } F.c[1]+=.42; l=hypot(F.t[0],F.t[2])||1; const hx=F.t[0]/l,hz=F.t[2]/l; F.a[0]=hz; F.a[1]=0; F.a[2]=-hx; F.u[0]=-F.t[1]*hx; F.u[1]=l; F.u[2]=-F.t[1]*hz; return F }
for(const e of TERS){ if(e.tip==='tup') tupKur(e); const b=e.bas*PI/180; e.y??=H(e.x,e.z)+(e.tip==='boru'?.42:0); e.t=[sin(b),cos(b)]
 if(e.tip==='halka'){ e.c=e.kay/2/PI; e.L1=hypot(e.R,e.c); e.L=e.L1*2*PI*e.tur; const a=b-e.yan*atan2(e.c,e.R); e.f=[sin(a),cos(a)]; e.A=[e.yan*cos(a),-e.yan*sin(a)] }
 else { e.f=e.t; e.A=[cos(b),-sin(b)]; e.w=3.6 }; const on=e.tip!=='halka'?2.6:.9; e.s0=-on; e.s1=e.L+on
 // iki ağzın kendi çerçevesi: düz parçalarda aynı, kavisli tüpte ayrı
 e.uc=[0,1].map(k=>{ if(e.tip!=='tup') return {f:e.f,A:e.A,t:e.t,y:e.y,o:[e.x+e.f[0]*(e.L||0)*k*(e.tip==='boru'?1:0),e.y,e.z+e.f[1]*(e.L||0)*k*(e.tip==='boru'?1:0)]}; const q=tupYer(e,k*e.L); return {f:[q.t[0],q.t[2]],t:[q.t[0],q.t[2]],A:[q.a[0],q.a[2]],y:q.c[1],o:[...q.c]} }) }
// yüzey noktası ve normali (o: x,y,z)
const agiz=(e,s)=>.42*max(0,min(1,(max(-s,s-e.L)-.3)/2.3))
export function P(e,s,u,o){ if(e.tip==='tup'){ const q=u/e.R,f=tupYer(e,s),a=e.R*sin(q),b=e.R*(1-cos(q)); for(let j=0;j<3;j++) o[j]=f.c[j]+f.a[j]*a+f.u[j]*b; o[1]-=agiz(e,s); return o } if(e.tip==='halka'){ const q=s/e.L1,a=e.R*sin(q),l=e.c*q+u; o[0]=e.x+e.f[0]*a+e.A[0]*l; o[1]=e.y+e.R*(1-cos(q)); o[2]=e.z+e.f[1]*a+e.A[1]*l } else { const q=u/e.R,l=e.R*sin(q); o[0]=e.x+e.f[0]*s+e.A[0]*l; o[1]=e.y+e.R*(1-cos(q))-.42*max(0,min(1,(max(-s,s-e.L)-.3)/2.3)); o[2]=e.z+e.f[1]*s+e.A[1]*l } return o } // boru çimden .42 yüksek: ağzın önünde kısa eşik rampası
export function N(e,s,u,o){ if(e.tip==='tup'){ const q=u/e.R,f=tupYer(e,s); for(let j=0;j<3;j++) o[j]=f.u[j]*cos(q)-f.a[j]*sin(q); return o } const B=e.tip==='halka'?e.f:e.A, q=e.tip==='halka'?s/e.L1:u/e.R, k=-sin(q); o[0]=B[0]*k; o[1]=cos(q); o[2]=B[1]*k; return o }
// hızlandırıcılar: her parkurun girişinden önce
export const TERSHIZ=TERS.map(e=>{ const g=12.5; return e.kat?null:[e.x-e.t[0]*g,e.z-e.t[1]*g,(e.bas+360)%360,19] }).filter(Boolean)
const V=()=>[0,0,0], ic=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], p0=V(),pa=V(),pb=V(),n0=V(),n1=V(),ps=V(),pu=V(),nn=V()
const duz=(d,n)=>{ const k=ic(d,n); for(let i=0;i<3;i++) d[i]-=n[i]*k; const l=hypot(...d)||1; for(let i=0;i<3;i++) d[i]/=l }
// yönü eski normalden yenisine taşır; izdüşüm değil döndürme, yoksa hata birikip kenara iter
const tasi=(d,a,b)=>{ const k=ic(d,b)/max(.05,1+ic(a,b)); for(let i=0;i<3;i++) d[i]-=(a[i]+b[i])*k; duz(d,b) }
export function tersKur({D,IN,YC,VM,VB,kis,bitti,dustu}){
 // Girişten geçti mi: önceki ve şimdiki konum giriş çizgisinin iki yanında, yön tutuyor, yükseklik uyuyor
 function gir(){ const x0=D.tersX,z0=D.tersZ; D.tersX=D.x; D.tersZ=D.z; if(D.hk||D.ray||D.dus||x0==null||abs(D.x-x0)+abs(D.z-z0)>3||!D.yer&&D.vy>0) return false; const v=hypot(D.vx,D.vz); if(v<2) return false
  for(const e of TERS) for(const k of [0,1]){ P(e,k?e.s1:e.s0,0,p0); const g=k?-1:1, U=e.uc[k], bo=e.tip!=='halka', a0=((x0-p0[0])*U.f[0]+(z0-p0[2])*U.f[1])*g, a1=((D.x-p0[0])*U.f[0]+(D.z-p0[2])*U.f[1])*g; if(a0>=0||a1<0) continue
   const l=(D.x-p0[0])*U.A[0]+(D.z-p0[2])*U.A[1], y=bo?U.y+e.R-Math.sqrt(max(0,e.R*e.R-l*l)):U.y; if(e.tip!=='tup'&&v<4||abs(l)>(e.tip==='tup'?4:e.w)||D.y-y>.5||y-D.y>2.6||(D.vx*U.t[0]+D.vz*U.t[1])*g<v*(e.tip==='tup'?.5:.72)) continue
   const u=bo?e.R*asin(kis(l/e.R,-1,1)):l; D.hk={e,s:(k?e.s1:e.s0)+g*.01,u,v:min(v,VB+3),d:[sin(D.yaw),0,cos(D.yaw)],g,t:0,en:0,bos:0}; N(e,D.hk.s,u,n1); tasi(D.hk.d,[0,1,0],n1); D.yer=true; D.vy=0; D.itt=0; D.tek=0; D.hav=0; D.isl=D.tut=D.sal=null; D.roll=D.shv=0; P(e,D.hk.s,u,p0); D.bas-=p0[1]-D.y; D.y=p0[1]; D.egG=D.gR=0; return true }
  return false }
 function birak(hal){ const q=D.hk, d=q.d; D.hk=null; D.tersX=null; const yatay=hypot(d[0],d[2]); if(yatay>.05) D.yaw=atan2(d[0],d[2]); D.vx=d[0]*q.v; D.vz=d[2]*q.v; D.vy=d[1]*q.v; if(hal!=='duz'){ N(q.e,q.s,q.u,n1); const a=n1[1]<.5?2.6:.5; D.x+=n1[0]*a; D.y+=n1[1]*a; D.z+=n1[2]*a; if(n1[1]<-.3) D.vy=min(D.vy,-2) } if(hal==='duz'){ D.yer=true; D.vy=0 } else { D.yer=false; D.hav=0; D.gk=1 } bitti(q,hal) }
 function adim(dt){ const q=D.hk,e=q.e; q.t+=dt; N(e,q.s,q.u,n0); duz(q.d,n0); const d=q.d
  { const a=-1.1*D.sx*kis(2.45-abs(q.v)*.04,1.5,2.45)*kis(abs(q.v)/3+.4,0,1)*dt, c=cos(a),s=sin(a), x=n0[1]*d[2]-n0[2]*d[1],y=n0[2]*d[0]-n0[0]*d[2],z=n0[0]*d[1]-n0[1]*d[0]; d[0]=d[0]*c+x*s; d[1]=d[1]*c+y*s; d[2]=d[2]*c+z*s }
  const bo=e.tip!=='halka', tup=e.tip==='tup'; if(bo){ const k=YC*.8*dt/max(6,q.v), c=-1+n0[1]*n0[1]; const gx=n0[0]*n0[1],gz=n0[2]*n0[1]; d[0]+=gx*k; d[1]+=c*k; d[2]+=gz*k; duz(d,n0) } // boruda ağırlık yönü aşağı büker: yarım boru gibi salınır
  if(tup&&abs(D.sx)<.2){ const f=tupYer(e,q.s), k=ic(d,f.a)*(1-Math.exp(-2.6*dt)); for(let i=0;i<3;i++) d[i]-=f.a[i]*k; duz(d,n0) } // yön tuşu boşken yana salınım söner
  q.v-=(YC*d[1]*(d[1]>0?IN.g>0||IN.hiz?.58:.92:1)+q.v*.052)*dt; if(IN.hiz&&IN.g>=0&&q.v<VB) q.v+=17*dt; else if(IN.g>0&&q.v<VM&&d[1]<.3) q.v+=7*dt; if(d[1]>.02&&IN.g>0&&q.v<(tup?13:e.tip==='halka'?15.5:0)) q.v+=(YC*d[1]+9)*dt; /* gaz basılıyken tüp ve halka yukarı da çıkılır, bırakınca geri kayar */ if(IN.g<0) q.v=max(0,q.v-12*dt); q.v=min(q.v,VB+6)
  if(q.v<=.2){ for(let i=0;i<3;i++) d[i]*=-1; q.v=.3 } // tırmanamadı: geri kayar
  const h=.02; P(e,q.s+h,q.u,pa); P(e,q.s-h,q.u,pb); for(let i=0;i<3;i++) ps[i]=(pa[i]-pb[i])/2/h; P(e,q.s,q.u+h,pa); P(e,q.s,q.u-h,pb); for(let i=0;i<3;i++) pu[i]=(pa[i]-pb[i])/2/h
  const E=ic(ps,ps),F=ic(ps,pu),G=ic(pu,pu),w=E*G-F*F,a=ic(d,ps),b=ic(d,pu), l=q.v*dt; q.s+=(a*G-b*F)/w*l; q.u+=(b*E-a*F)/w*l
  N(e,q.s,q.u,n1); const bas=q.v*((n0[0]-n1[0])*d[0]+(n0[1]-n1[1])*d[1]+(n0[2]-n1[2])*d[2])/dt+YC*n1[1]; tasi(d,n0,n1)
  P(e,q.s,q.u,p0); D.x=p0[0]; D.y=p0[1]; D.z=p0[2]; q.en=max(q.en,1-n1[1]); q.bos=bas<0?q.bos+dt:0
  const yon=bo?atan2(d[0],d[2]):atan2(e.t[0]*q.g,e.t[1]*q.g); if(bo){ let fr=yon-D.yaw; D.yaw+=atan2(sin(fr),cos(fr)) } D.vx=sin(D.yaw)*q.v; D.vz=cos(D.yaw)*q.v; D.yer=true; D.egG=D.gR=0
  if(IN.birak&&!(tup&&q.s>0&&q.s<e.L)){ for(let i=0;i<3;i++) d[i]=d[i]*q.v+n1[i]*12.7; q.v=1; return birak(n1[1]>.3?'zip':'kop') }
  if(q.s<e.s0||q.s>e.s1) return birak(n1[1]>.86?'duz':'uc'); if(e.tip==='halka'&&abs(q.u)>e.w+.35) return birak(n1[1]>.3?'uc':'kop'); if(!tup&&q.bos>(bo?.1:.05)) return birak('kop') }
 // Duruş: ileri = gidiş, yukarı = yüzey normali
 function eksen(X,Y,Z){ const q=D.hk; N(q.e,q.s,q.u,nn); Y.set(...nn); Z.set(...q.d); X.crossVectors(Y,Z).normalize(); Z.crossVectors(X,Y) }
 // Kamera: halkanın arkasından ve açık yanından bakar, ekran hiç ters dönmez; boruda kaykayın arkasından gelir
 // Tüp ve boru: kamera eksende durur, kaykay nerede olursa olsun ona bakar; geri dönünce yandan dolaşarak yumuşakça arkaya geçer
 const TK={q:null,a:0,h:0,y:1}, yer=(e,s)=>{ if(e.tip==='tup'){ const f=tupYer(e,s); return {p:[0,1,2].map(j=>f.c[j]+f.u[j]*e.R),t:[...f.t],a:[...f.a]} } return {p:[e.x+e.f[0]*s,e.y+e.R,e.z+e.f[1]*s],t:[e.f[0],0,e.f[1]],a:[e.f[1],0,-e.f[0]]} }
 function kamera(K,B,dt=1/60){ const q=D.hk||son, e=q.e,g=q.g; if(e.tip==='tup'||e.tip==='boru'){ const o=yer(e,q.s), r=[D.x-o.p[0],D.y-o.p[1],D.z-o.p[2]], yon=ic(q.d,o.t), yan=ic(r,o.a), ilk=TK.q!==q
   if(ilk||abs(yon)>.35){ const h=yon<0?Math.PI:0; if(h!==TK.h||ilk) TK.y=yan>0?-1:1; TK.h=h } if(ilk){ TK.q=q; TK.a=TK.h } TK.a+=(TK.h-TK.a)*(1-Math.exp(-4.5*dt))
   const c=cos(TK.a), n=sin(TK.a)*TK.y*3, k=yer(e,q.s-c*5.4), b=yer(e,q.s+c*3); K.set(...[0,1,2].map(j=>k.p[j]+k.a[j]*n+r[j]*.1)); B.set(...[0,1,2].map(j=>b.p[j]+r[j]*.62)); return }
  // halka: takip kamerası gibi arkadan başlar, kaykay yükselirken açık yana 7 birim kayar, hep kaykaya bakar
  const o=max(0,min(1,(q.g>0?q.s:e.L-q.s)/e.L)), k=o*(1/e.tur>=1?1:e.tur), ac=min(1,k/.22), sm=ac*ac*(3-2*ac), l=e.c*q.s/e.L1, a=-5.6+3.8*sm, y=-(.6+6.6*sm), yk=e.y+2.9+(e.R-2)*sm; K.set(e.x+(e.f[0]*a+e.A[0]*y)*q.g+e.A[0]*l,yk,e.z+(e.f[1]*a+e.A[1]*y)*q.g+e.A[1]*l); const m=.62+.3*(1-sm); B.set(e.x+e.A[0]*l,e.y+e.R*.95,e.z+e.A[1]*l); B.x+=(D.x-B.x)*m; B.y+=(D.y+1-B.y)*m; B.z+=(D.z-B.z)*m }
 let son=null; return {gir:()=>{ const r=gir(); if(r) son=D.hk; return r},adim,eksen,kamera,var:()=>!!son,TERS} }
