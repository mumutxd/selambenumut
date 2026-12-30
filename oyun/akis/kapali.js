// Ev haritasında şimdilik kapalı bölümler: kar dağı, gizli odalar, iş kutuları. oyun.js aynı adları bekler; geri açılınca gerçek modülden alınır.
import * as T from 'three'
const bos=()=>{}, yok=()=>null
export const dagG=new T.Group(), dagK=[], dagR=[], dagAdim=bos, isler=[], kutuAdim=bos, rafKur=bos, kaydet=bos
export const GIZLI=[], AKV={pinar:[]}, icinde=yok, gizliAdim=bos, gizliSifirla=bos
export {katlar,katYardim} from './kat.js'
export {fanlar,halkalar,halkaGec,siradaki,birak,halkaSifirla,parkurSifirla,ucusAdim,yildizAl,yildizSay,yildizlar,YN,altin,altinTut,PARKUR} from './ucus.js'
export const cukurS=()=>99, BOY=0, orta=()=>0, gen=()=>0, KIC=[]
