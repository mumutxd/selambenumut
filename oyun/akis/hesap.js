// hattı örnekler: noktalar arasında yumuşak eğri, zıplamada gerçek düşüş yayı
import {H} from './oyun/arazi.js'
const G=21
export function yol(R,adim=.6){ const P=R.p, n=P.length, K=R.kapali, top=K?n:n-1, al=i=>K?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))], out=[]
  const ds=[],m=[]; for(let i=0;i<top;i++){ const a=al(i),b=al(i+1); ds.push(Math.hypot(b[0]-a[0],b[2]-a[2])||.01); m.push((b[1]-a[1])/ds[i]) }
  const e=i=>{ const x=K?m[(i-1+top)%top]:m[i-1], y=K?m[i%top]:m[i], hx='ha'.includes(al(i-1)[3]||'-'), hy='ha'.includes(al(i)[3]||'-'); if(!K&&(i===0||i===top)) return 0; if(hx) return hy?0:y; if(hy) return x; return x*y<=0?0:2*x*y/(x+y) }
  for(let i=0;i<top;i++){ const a=al(i-1),b=al(i),c=al(i+1),d=al(i+2),t=b[3]||'s',h=ds[i]; if(t==='a'){ const q=Math.atan2(d[0]-c[0],d[2]-c[2]); for(let j=0;j<60;j++) out.push({x:b[0],y:b[1]+(c[1]-b[1])*j/60,z:b[2],t,i,q}); continue } const N=Math.max(4,Math.ceil(h/adim)); const ma=e(i),mb=e(i+1)
    const tg=(p,q,r,l0,l1)=>{ const L0=Math.hypot(q[0]-p[0],q[2]-p[2])||h,L1=Math.hypot(r[0]-q[0],r[2]-q[2])||h; return [((q[0]-p[0])/L0*L1+(r[0]-q[0])/L1*L0)/(L0+L1)*h,((q[2]-p[2])/L0*L1+(r[2]-q[2])/L1*L0)/(L0+L1)*h] }, A=a===b?[c[0]-b[0],c[2]-b[2]]:tg(a,b,c), B=d===c?[c[0]-b[0],c[2]-b[2]]:tg(b,c,d)
    for(let j=0;j<N;j++){ const u=j/N,u2=u*u,u3=u2*u,h0=2*u3-3*u2+1,h1=u3-2*u2+u,h2=-2*u3+3*u2,h3=u3-u2; let y=h0*b[1]+h1*ma*h+h2*c[1]+h3*mb*h
      if(t==='h'){ const v=18,T=h/v; y=b[1]+((c[1]-b[1])/T+G*T/2)*u*T-G/2*(u*T)**2 } if(t==='g') y=b[1]+(c[1]-b[1])*u
      out.push({x:h0*b[0]+h1*A[0]+h2*c[0]+h3*B[0],y,z:h0*b[2]+h1*A[1]+h2*c[2]+h3*B[1],t,i,m:b[4]}); if(t==='p'){ const o=out.at(-1); o.y=H(o.x,o.z) } } }
  const s=al(top); out.push({x:s[0],y:s[1],z:s[2],t:'s',i:top}); return out }
