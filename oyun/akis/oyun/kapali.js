// Yeni evde henüz olmayan bölümler (kar dağı, gizli odalar, halkalar, yıldızlar): oyun.js aynı adları bekler
import * as T from 'three'
const bos=()=>{}, yok=()=>null
export const dagG=new T.Group(), dagK=[], dagR=[], dagAdim=bos, isler=[], kutuAdim=bos, rafKur=bos, kaydet=bos
export const GIZLI=[], AKV={pinar:[]}, icinde=yok, gizliAdim=bos, gizliSifirla=bos, katlar=[], katYardim=bos
export const fanlar=[], halkalar=[], halkaGec=yok, siradaki=yok, birak=bos, halkaSifirla=bos, parkurSifirla=bos, ucusAdim=bos, yildizAl=yok, yildizSay=()=>0, yildizlar=[], YN=0, altin={x:0,y:0,z:0,yok:1}, altinTut=()=>false, PARKUR=[]
export const cukurS=()=>99, BOY=0, orta=()=>0, gen=()=>0, KIC=[]
