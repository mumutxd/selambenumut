// Hareket noktaları: üstünde bir numara yapınca yıldızı senin olur
import * as T from 'three'; import {odaG} from './oda.js'
const nk=(ad,x,y,z,r=24)=>({ad,x,y,z,r})
export const NOKTA=[nk('Halı çukuru',-150,0,-132,58),nk('Raf',-160,50,-250,26),nk('Akvaryum',-26,45,-246,26),nk('Koltuk sırtı',-198,21,-63,24),nk('Dalga duvar',-296,16,-226,26),nk('Kitaplar',-14,14,-190,20),nk('Kedi',-262,18,-20,24),nk('Park havuzu',236,8,-100,56),nk('Büyük dalga',304,24,-80,26),nk('Spiral',284,30,-222,24),nk('Yatak',70,21,-168,26),nk('Bilgisayar masası',170,25,-243,26),nk('Pencere',202,16,4,26),nk('Ağaç yolu',224,40,168,34),nk('Havada yol',90,30,105,26),nk('Kıvrılan kanal',-10,4,206,30),nk('Süs havuzu',-215,4,164,56),nk('İp hattı',30,32,96,26)]
{ const s=new T.Shape(); for(let i=0;i<10;i++){ const a=i/10*Math.PI*2+Math.PI/2,r=i%2?.9:2; s.lineTo(Math.cos(a)*r,Math.sin(a)*r) } const g=new T.ExtrudeGeometry(s,{depth:.5,bevelSize:.12,bevelThickness:.12,bevelSegments:3}); g.translate(0,0,-.25); const m=new T.MeshStandardMaterial({color:'#ffc21f',roughness:.3,metalness:.25,emissive:'#d98500',emissiveIntensity:.55}); for(const q of NOKTA){ q.m=new T.Mesh(g,m); q.m.position.set(q.x,q.y,q.z); odaG.add(q.m) } }
export const HAT=[],HAT2=[]
export function parkAdim(t,al){ NOKTA.forEach((q,i)=>{ q.m.visible=false; q.m.rotation.y=t*1.6+i; q.m.position.y=q.y+Math.sin(t*2+i)*.4 }) }
