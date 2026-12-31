// Hareket noktaları: üstünde bir numara yapınca yıldızı senin olur
import * as T from 'three'; import {odaG} from './oda.js'
const nk=(ad,x,y,z,r=24)=>({ad,x,y,z,r})
export const NOKTA=[nk('Evye',-70,24,-157),nk('Mutfak adası',-44,29,-100),nk('Koltuk',-44,19,-46),nk('Çukur',30,-3,96,34),nk('Salon demiri',7,10,-12),nk('Küvet',172,14,-138),nk('Şemsiye',84,14,-144),nk('Çamaşır makinesi',290,32,-88),nk('Krater',254,15,114),nk('Tepeler',306,20,100),nk('Kanal',262,9,142),nk('Kedi',-103,20,-90),nk('Plak',-142,16,22),nk('Piyano',-160,24,82),nk('Yatak',172,25,40),nk('Kitaplık',-229,26,92)]
{ const s=new T.Shape(); for(let i=0;i<10;i++){ const a=i/10*Math.PI*2+Math.PI/2,r=i%2?.9:2; s.lineTo(Math.cos(a)*r,Math.sin(a)*r) } const g=new T.ExtrudeGeometry(s,{depth:.5,bevelSize:.12,bevelThickness:.12,bevelSegments:3}); g.translate(0,0,-.25); const m=new T.MeshStandardMaterial({color:'#ffc21f',roughness:.3,metalness:.25,emissive:'#d98500',emissiveIntensity:.55}); for(const q of NOKTA){ q.m=new T.Mesh(g,m); q.m.position.set(q.x,q.y,q.z); odaG.add(q.m) } }
export const HAT=[],HAT2=[]
export function parkAdim(t,al){ NOKTA.forEach((q,i)=>{ q.m.visible=!al?.has(q.ad); q.m.rotation.y=t*1.6+i; q.m.position.y=q.y+Math.sin(t*2+i)*.4 }) }
