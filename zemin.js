// Açılışın zemini: baskı noktalarından esnek bir zar. main.js çağırır; w, h, harf, cx, boyM oradan gelir.
// Çukur mürekkeple koyulaşır (harflerin arkasında değil, yoksa UMUT okunmaz), tepe açık renkle parlar. Basılı tutunca zar gerilir, bırakınca dalga yayılır.
const zemin=(()=>{
  let n=0,m=0,g=24,gy=21,z,v,W=0,H=0,fx=0,fy=0,son=-9e9,basili=false,ger=0
  const KAT=9,renk=Array.from({length:KAT},(_,i)=>{const q=Math.min(1,i/(KAT-1)*1.35),a=[205,214,0],b=[49,6,51];return`rgb(${a.map((k,j)=>Math.round(k+(b[j]-k)*q))})`})
  const kur=()=>{W=w;H=h;g=Math.max(15,Math.sqrt(w*h/2900));gy=g*.866;n=Math.ceil(w/g)+3;m=Math.ceil(h/gy)+2;z=new Float32Array(n*m);v=new Float32Array(n*m)}
  const px0=(i,j)=>(i-1+(j&1)*.5)*g
  const it=(x,y,r,f)=>{ // r yarıçapındaki noktalara f(o, ağırlık)
    const j0=Math.max(0,Math.floor((y-r*2)/gy)),j1=Math.min(m-1,Math.ceil((y+r*2)/gy)),i0=Math.max(0,Math.floor((x-r*2)/g)),i1=Math.min(n-1,Math.ceil((x+r*2)/g)+2)
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const d=((px0(i,j)-x)**2+(j*gy-y)**2)/(r*r);if(d<4)f(j*n+i,Math.exp(-d*1.9))}
  }
  const R=()=>Math.min(w,h)*.095
  return{
    oyna(x,y,dx,dy){if(!z)kur();fx=x;fy=y;son=performance.now();const s=Math.min(1,Math.hypot(dx,dy)/60);it(x-dx*.5,y-dy*.5,R(),(o,k)=>{v[o]-=k*s*5})},
    bas(x,y){if(!z)kur();fx=x;fy=y;son=performance.now();basili=true;ger=0},
    birak(){if(!basili)return;basili=false;const q=.5+Math.min(1,ger/.6);it(fx,fy,R()*1.5,(o,k)=>{v[o]+=k*34*q});harf.v+=h*.5*q*clamp(fy/h)},
    carp(c){if(!z)kur();it(cx,ustY+cukur,boyM*.42,(o,k)=>{v[o]-=k*30*c})},
    ciz(c,t,dt){
      if(!z||W!==w||H!==h)kur()
      const N=3,q=Math.min(dt,33)/1000/N,yas=(performance.now()-son)/1000,el=basili?1:clamp((1.6-yas)/.8);if(basili)ger+=dt/1000
      for(let k=0;k<N;k++){
        if(el>0){const der=basili?-1.05-Math.min(.75,ger*1.3):-.62,r=R()*(basili?1.15+Math.min(.5,ger*.8):.85);it(fx,fy,r,(o,a)=>{v[o]+=(der-z[o])*a*el*520*q})}
        for(let j=0;j<m;j++){const u=Math.max(0,j-1)*n,d=Math.min(m-1,j+1)*n,s=j*n;for(let i=0;i<n;i++){const o=s+i;v[o]+=(((z[s+(i?i-1:0)]+z[s+(i<n-1?i+1:i)]+z[u+i]+z[d+i])*.25-z[o])*900-z[o]*22-v[o]*1.9)*q}}
        for(let o=0;o<z.length;o++)z[o]+=v[o]*q
      }
      const kat=Array.from({length:KAT},()=>[]),parlak=[]
      for(let j=0;j<m;j++)for(let i=0;i<n;i++){
        const o=j*n+i,b=z[o],s=j*n,ex=(z[s+Math.min(n-1,i+1)]-z[s+Math.max(0,i-1)])*g*1.1,ey=(z[Math.min(m-1,j+1)*n+i]-z[Math.max(0,j-1)*n+i])*g*1.1
        const x=px0(i,j)+clamp(ex,-g*.42,g*.42),y=j*gy+clamp(ey,-g*.42,g*.42)
        if(b>.035)parlak.push(x,y,g*Math.min(.46,.1+b*.75))
        else{const k=Math.min(1,Math.max(0,-b-.02)*1.45)*clamp((tepe(x)-y)/(g*2.5)+.35);kat[Math.min(KAT-1,Math.round(k*(KAT-1)))].push(x,y,g*(.085+Math.pow(k,.8)*.385))}
      }
      const bas=(l,f)=>{if(!l.length)return;c.fillStyle=f;c.beginPath();for(let i=0;i<l.length;i+=3){c.moveTo(l[i]+l[i+2],l[i+1]);c.arc(l[i],l[i+1],l[i+2],0,7)}c.fill()}
      kat.forEach((l,i)=>bas(l,renk[i]));bas(parlak,'#fffbd9')
    }}
})()
