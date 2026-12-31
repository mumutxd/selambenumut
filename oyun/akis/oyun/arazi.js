// Yeni evin yüzeyi: zemin ve çukur. Eğri yüzeyler (park, küvet, kavisli duvarlar...) KIVRIM listesinde; ustu() onları da kutular gibi sınar
import {PARK,parkY} from '../hesap.js'
const {min,max,abs,hypot,sqrt}=Math
export const W={ad:'oda',y:0}, M=70, HX=310, HZ=170, TAVAN=78
const S=u=>{ u=max(0,min(1,u)); return u*u*(3-2*u) }
const yuvar=(x,z,cx,cz,w,d,R)=>{ const a=abs(x-cx)-w/2+R, b=abs(z-cz)-d/2+R; return hypot(max(a,0),max(b,0))+min(max(a,b),0)-R }
export const cukurS=(x,z)=>yuvar(x,z,-20,70,180,120,40)
export const H=(x,z)=>{ const d=cukurS(x,z); return d>=0?0:d<-20?-11.7:-12*S(-d/20) }
export const egim=(x,z,o)=>{ const e=.06; o.gx=(H(x+e,z)-H(x-e,z))/(2*e); o.gz=(H(x,z+e)-H(x,z-e))/(2*e); return o }
export const kenar=(x,z)=>max(abs(x-M)-HX,abs(z)-HZ)
export const ODALAR=[{ad:'Salon',o:[-20,0]},{ad:'Mutfak',o:[-60,-80]},{ad:'Hol',o:[86,0]},{ad:'Banyo',o:[240,-100]},{ad:'Genç odası',o:[250,20]}]
export const odaBul=(x,z)=>x<60?(z<-66&&x>-156?1:0):z<-42&&x>112||x>112&&z<-42?3:x<112?2:4
const kutuS=(x0,x1,z0,z1)=>(x,z)=>max(x0-x,x-x1,z0-z,z-z1)
const kavis=(e,w,a,b,r,q)=>{ const al=w-q*r, [x0,x1,z0,z1]=e==='x'?[min(al,w),max(al,w),a,b]:[a,b,min(al,w),max(al,w)]; return {n:'kavisli duvar',x0,x1,z0,z1,s:kutuS(x0,x1,z0,z1),y:(x,z)=>{ const u=max(0,min(r,((e==='x'?x:z)-al)*q)), k=.95*r; return u<k?r-sqrt(r*r-u*u):r-sqrt(r*r-k*k)+(u-k)*3 }} }
const P=PARK
export const KIVRIM=[
 kavis('z',170,-206,104,18,1),kavis('x',-240,-34,30,16,-1),kavis('x',62,-90,-40,13,-1),kavis('x',110,-112,-42,13,1),
 {n:'maket park',x0:P.x-P.w/2,x1:P.x+P.w/2,z0:P.z-P.d/2,z1:P.z+P.d/2,s:kutuS(P.x-P.w/2,P.x+P.w/2,P.z-P.d/2,P.z+P.d/2),y:(x,z)=>parkY(max(P.x-P.w/2,min(P.x+P.w/2,x)),max(P.z-P.d/2,min(P.z+P.d/2,z)))},
 {n:'küvet',x0:124,x1:220,z0:-163,z1:-113,s:(x,z)=>yuvar(x,z,172,-138,96,50,20),y:(x,z)=>17-13*S((-yuvar(x,z,172,-138,96,50,20)-2.4)/14)},
 {n:'evye',x0:-84,x1:-56,z0:-167.5,z1:-146.5,s:kutuS(-84,-56,-167.5,-146.5),y:(x,z)=>{ const w=min(1,max(0,(abs(z+157)-4.5)/5)); return 22.06-6.1*(1-max(S((abs(x+70)-3)/11),w*w)) }},
 {n:'şemsiye',x0:62,x1:106,z0:-166,z1:-122,s:(x,z)=>hypot(x-84,z+144)-22,y:(x,z)=>.75+9.6*(min(22,hypot(x-84,z+144))/22)**1.7}]
