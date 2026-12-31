// rotayı örnekler ve oyunun fiziğiyle (yerçekimi 21, üst hız 29, zıplama 8.4–13) sınar
const G=21,VB=29
// maket park: krater, tepeler, kıvrılan kanal, havuz ve karşılıklı iki kavisli duvar tek yüzeyde
export const PARK={x:292,z:118,w:164,d:92,h:8}, TAMBUR=6.5
const S=u=>{ u=Math.max(0,Math.min(1,u)); return u*u*(3-2*u) }, C=[-38,-4]
export const kanalZ=x=>26+8*Math.sin(x*.06)
export function parkB(X,Z){ const x=X-PARK.x,z=Z-PARK.z, r=Math.hypot(x-C[0],z-C[1])
  let ring=r<13?-5+13*S((r-4)/9):8*S((26-r)/12); const ac=Math.abs(Math.atan2(x-C[0],z-C[1])), g=S((1.45-ac)/.6)*S((r-3)/5); ring+=(-5*S((29-r)/6)-ring)*g
  const tepe=8*S(1-Math.hypot(x-6,z+20)/16)+6*S(1-Math.hypot(x-34,z+12)/14)
  const kanal=Math.max(7*S((13-Math.abs(z-kanalZ(x)))/9)*S((44-x)/12),7*S((22-Math.hypot(x-46,z-18))/13))
  const R=34,qx=Math.abs(x)-82+R,qz=Math.abs(z)-46+R,d=-(Math.hypot(Math.max(qx,0),Math.max(qz,0))+Math.min(Math.max(qx,qz),0)-R)
  const m=18*S((x-30)/26)*S((z+40)/20)+13*S((-x-34)/24)*S((-z-2)/18), duvar=m*Math.max(0,Math.min(1,(17-d)/17))**1.7
  return {y:Math.max(.9,PARK.h+ring+tepe-Math.max(0,kanal+Math.min(0,ring))+duvar),duvar,tepe:tepe+Math.max(0,ring),kanal:Math.max(kanal,-ring)} }
export const parkY=(x,z)=>parkB(x,z).y
export function yol(R,adim=.6){ const P=R.p, n=P.length, K=R.kapali, top=K?n:n-1, al=i=>K?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))], out=[]
  const ds=[],m=[]; for(let i=0;i<top;i++){ const a=al(i),b=al(i+1); ds.push(Math.hypot(b[0]-a[0],b[2]-a[2])||.01); m.push((b[1]-a[1])/ds[i]) }
  const e=i=>{ const x=K?m[(i-1+top)%top]:m[i-1], y=K?m[i%top]:m[i], hx='ha'.includes(al(i-1)[3]||'-'), hy='ha'.includes(al(i)[3]||'-'); if(!K&&(i===0||i===top)) return 0; if(hx) return hy?0:y; if(hy) return x; return x*y<=0?0:2*x*y/(x+y) }
  for(let i=0;i<top;i++){ const a=al(i-1),b=al(i),c=al(i+1),d=al(i+2),t=b[3]||'s',h=ds[i]; if(t==='a'){ const q=Math.atan2(d[0]-c[0],d[2]-c[2]); for(let j=0;j<60;j++) out.push({x:b[0],y:b[1]+(c[1]-b[1])*j/60,z:b[2],t,i,q}); continue } const N=Math.max(4,Math.ceil(h/adim)); const ma=e(i),mb=e(i+1)
    const tg=(p,q,r,l0,l1)=>{ const L0=Math.hypot(q[0]-p[0],q[2]-p[2])||h,L1=Math.hypot(r[0]-q[0],r[2]-q[2])||h; return [((q[0]-p[0])/L0*L1+(r[0]-q[0])/L1*L0)/(L0+L1)*h,((q[2]-p[2])/L0*L1+(r[2]-q[2])/L1*L0)/(L0+L1)*h] }, A=a===b?[c[0]-b[0],c[2]-b[2]]:tg(a,b,c), B=d===c?[c[0]-b[0],c[2]-b[2]]:tg(b,c,d)
    for(let j=0;j<N;j++){ const u=j/N,u2=u*u,u3=u2*u,h0=2*u3-3*u2+1,h1=u3-2*u2+u,h2=-2*u3+3*u2,h3=u3-u2; let y=h0*b[1]+h1*ma*h+h2*c[1]+h3*mb*h
      if(t==='h'){ const v=18,T=h/v; y=b[1]+((c[1]-b[1])/T+G*T/2)*u*T-G/2*(u*T)**2 } if(t==='g') y=b[1]+(c[1]-b[1])*u
      if(t==='d'){ const f=u*Math.PI*2,q=Math.atan2(c[0]-b[0],c[2]-b[2]),s=TAMBUR*Math.sin(f); out.push({x:b[0]+(c[0]-b[0])*u+Math.cos(q)*s,y:b[1]+(c[1]-b[1])*u+TAMBUR*(1-Math.cos(f)),z:b[2]+(c[2]-b[2])*u-Math.sin(q)*s,t,i,f,q}); continue }
      out.push({x:h0*b[0]+h1*A[0]+h2*c[0]+h3*B[0],y,z:h0*b[2]+h1*A[1]+h2*c[2]+h3*B[1],t,i,m:b[4]}); if(t==='p'){ const o=out.at(-1); o.y=parkY(o.x,o.z) } } }
  const s=al(top); out.push({x:s[0],y:s[1],z:s[2],t:'s',i:top}); return out }
export function sina(R,kutular){ const Y=yol(R), r={sure:0,boy:0,enHiz:0,enAzHiz:99,egim:0,donus:99,hava:[],carpma:[],yavas:[]}; let v=12
  for(let j=1;j<Y.length;j++){ const a=Y[j-1],b=Y[j],d=Math.hypot(b.x-a.x,b.z-a.z),dy=b.y-a.y,l=Math.hypot(d,dy); r.boy+=l; if(a.t==='a'){ r.sure+=l/18; r.asansor=1; v=8; continue }
    if(a.t!=='h'){ if(a.t!=='d') { const q=Math.abs(Math.atan2(dy,d))*57.3; if(q>r.egim){ r.egim=q; r.egimY=[a.x|0,a.z|0] } } let e=v*v-2*G*dy-.012*v*v*l; const dt=l/Math.max(v,3); v=Math.sqrt(Math.max(e,9)); if(v<18) v=Math.min(18,v+9*dt); v=Math.min(v,VB); if(e<30) r.yavas.push([a.x|0,a.y|0,a.z|0])
      if(a.t==='d'){ const s=Y.find(q=>q.t==='d'),L=Y.filter(q=>q.t==='d'),k=4*Math.PI**2*TAMBUR/(4*Math.PI**2*TAMBUR**2+Math.hypot(L.at(-1).x-s.x,L.at(-1).z-s.z)**2); if(Math.abs(a.f-Math.PI)<.2) r.tur={tepeHiz:+v.toFixed(1),gerek:+Math.sqrt(G/k).toFixed(1)} }
      if(j>1&&Y[j-2].t!=='h'&&a.t!=='d'&&Y[j-2].t!=='d'){ const q=Y[j-2]; let g=Math.atan2(b.x-a.x,b.z-a.z)-Math.atan2(a.x-q.x,a.z-q.z); g=Math.abs(Math.atan2(Math.sin(g),Math.cos(g))); if(g>1e-4&&d/g<r.donus){ r.donus=d/g; r.donusY=[a.x|0,a.z|0] } } }
    else if(Y[j-2]?.t!=='h'||Y[j-2].i!==a.i){ let k=j; while(k<Y.length&&Y[k].t==='h'&&Y[k].i===a.i) k++; const c=Y[k],D=Math.hypot(c.x-a.x,c.z-a.z),T=D/v; r.hava.push({bosluk:+D.toFixed(1),dus:+(a.y-c.y).toFixed(1),hiz:+v.toFixed(1),vy:+((c.y-a.y)/T+G*T/2).toFixed(1)}) }
    r.sure+=l/v; r.enHiz=Math.max(r.enHiz,v); r.enAzHiz=Math.min(r.enAzHiz,v)
    for(const k of kutular) if(b.x>k[0]-.9&&b.x<k[1]+.9&&b.z>k[4]-.9&&b.z<k[5]+.9&&b.y+3.4>k[2]&&b.y+.7<k[3]){ const s=k[6]+' @'+[b.x|0,b.y|0,b.z|0]; if(!r.carpma.some(c=>c.startsWith(k[6]))) r.carpma.push(s) } }
  for(const k of ['sure','boy','enHiz','enAzHiz','egim','donus']) r[k]=+r[k].toFixed(1); return r }
