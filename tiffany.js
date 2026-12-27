const TIFFANY=(()=>{
const ink='#103C38',blue='#81D8D0',paper='#FAF8EF',gold='#CFB57D',root='assets/kimlik/tiffany'
const mark=`<circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="2"/><path d="M50 9Q5 54 50 91Q95 54 50 9Z" fill="none" stroke="currentColor" stroke-width="2"/><path fill="currentColor" d="M50 18Q53 48 83 50Q53 52 50 82Q47 52 17 50Q47 48 50 18"/>`
const seal=(x,y,r,c=ink)=>`<g transform="translate(${x-r} ${y-r}) scale(${r/50})" color="${c}">${mark}</g>`
const box=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
const txt=(s,y,size,c=ink,x=300,sp=0)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="middle" style="letter-spacing:${sp}px">${s}</text>`
const title=(y,c=ink)=>txt('TIFFANY &amp; CO.',y,46,c)+txt('×  THE LORD OF THE RINGS',y+40,19,c,300,3)
const collection=[
 [null,'Rivendell','Kimlik tasarımı','Yüzüğün çemberi, elf yaprağı ve bir yıldız.','Üç biçimi tek bir mühürde birleştirdim.'],
 ['yuzuk','The One Ring','Halka','Altının çevresinde kesintisiz bir iz.','Yapraklar, ışık döndükçe beliriyor.'],
 ['yildiz','Evenstar','Yıldız','Sekiz yaprak aynı merkezde kesişiyor.','Kutu mührü bu taşın çizgilerini taşıyor.'],
 ['goz','Sauron','Renk','Yakutun kırmızısını tek parçaya ayırdım.','Koyu rodyum gözün dış hattını çiziyor.'],
 ['agac','Gondor','Desen','Ak Ağaç’ın dalları bileği sarıyor.','Dallar arasındaki boşluk bir yaprak.'],
 ['orgu','Mithril','Örgü','Üç gümüş telin birbirinin altından geçişi','davetiyenin bordüründe tekrarlanıyor.'],
 ['yaprak','Galadriel','Simetri','Aynı yaprak iki yanda birbirini yansıtıyor.','Birlikte amblemin dış hattını çiziyor.'],
 [null,'Tiffany & Co.','Ambalaj','Turkuaz kutu ve yeşil kadife.','Gümüş mühür, kapağın tam merkezinde.']
]
const brandPages=[
 ['Renk paleti',['Orman','#103C38'],['Turkuaz','#81D8D0'],['Fildişi','#FAF8EF'],['Varak','#CFB57D']],
 ['Tipografi'],['Basılı kimlik']
]
const motif=(i,c)=>{
 const leaf='<path d="M0 -177 Q-158 0 0 177 Q158 0 0 -177Z"/>'
 const rosette=(n,shape)=>Array.from({length:n},(_,j)=>'<g transform="rotate('+360*j/n+')">'+shape+'</g>').join('')
 const art=[
 rosette(8,'<path d="M0 -204 Q-78 -108 0 -15 Q78 -108 0 -204ZM0 -197V-35"/>')+seal(0,0,57,c),
 '<ellipse ry="115" rx="205"/><ellipse ry="96" rx="191"/><path d="M-205 0v55a205 115 0 0 0 410 0V0M-184 25Q0 -66 184 25"/>'+Array.from({length:15},(_,j)=>{const a=(j+1)*Math.PI/16;return '<path transform="translate('+201*Math.cos(a)+' '+(26+113*Math.sin(a))+') scale('+Math.sin(a)+' 1)" d="M-11 6Q0 -20 11 -6Q0 20 -11 6Z"/>'}).join(''),
 rosette(8,'<path d="M0 -190 Q-63 -99 0 -28 Q63 -99 0 -190ZM0 -28V-190L-30 -100H30L0 -190"/>')+'<circle r="28"/>',
 '<path d="M0 -205Q-211 0 0 205Q211 0 0 -205ZM0 -176L-75 0 0 176 75 0ZM0 -176V176M-75 0H75"/>'+leaf,
 rosette(2,'<path d="M-190 0Q0 -220 190 0M-180 0Q0 -178 180 0"/>')+Array.from({length:5},(_,j)=>'<g transform="translate('+(j-2)*65+' 0) scale(.4 .46)">'+leaf+'</g>').join(''),
 rosette(3,leaf)+rosette(3,'<g transform="scale(.86)">'+leaf+'</g>'),
 '<g transform="translate(-96 0)">'+leaf+'</g><g transform="translate(96 0)">'+leaf+'</g>'+seal(0,0,45,c),
 '<rect x="-157" y="-157" width="314" height="314"/><rect x="-141" y="-141" width="282" height="282"/>'+seal(0,0,95,c)
 ]
 return '<g transform="translate(300 384) rotate('+(i===1?-22:0)+')" fill="none" stroke="'+c+'" stroke-width="2.2" stroke-linejoin="round">'+art[i]+'</g>'
}
function pages(){
 const sheets=collection.map(([id,name,key,a,b],i)=>{
  const dark=i===1?'#221a14':ink
  const border='<rect x="27" y="27" width="546" height="746" fill="none" stroke="'+gold+'"/>'
  const art=box(0,0,600,800,dark)+border+txt('RIVENDELL',109,23,gold,300,7)+motif(i,gold)+txt('FIG.   0'+(i+1),705,21,gold,300,4)
  const detail=i===3?['#103C38','#81D8D0','#FAF8EF','#9D2737'].map((c,k)=>box(112+k*94,241,94,72,c,'stroke="#cebe9a"')).join(''):seal(300,266,67,ink)
  const copy=box(0,0,600,800,paper)+txt(key.toLocaleUpperCase('tr'),100,24,ink,300,4)+detail+txt(name,431,name.length>10?65:79)+box(256,479,88,2,gold)+txt(a,558,26)+txt(b,599,26)+txt(i===0?'UMUT SEÇKİN   /   KONSEPT':'TIFFANY &amp; CO.   ×   ORTA DÜNYA',724,17,ink,300,2)
  return innerWidth<innerHeight?[copy]:[art,copy]
 })
 const extra=brandPages.map(([name,...palette],j)=>{
 const section=txt('KİMLİK  /  0'+(j+1),88,22,ink,300,4)+txt(name,196,64)
 const swatches=palette.map(([label,color],k)=>box(60,252+k*103,480,103,color)+txt(label,315+k*103,29,k?ink:paper,182)+txt(color,315+k*103,25,k?ink:paper,422)).join('')
 const specimen=txt('Aa',458,218)+txt('Baskerville',559,54)+txt('ORTA DÜNYA',655,29,ink,300,7)
 const invite=box(66,260,468,330,ink)+seal(300,378,72,gold)+txt('RIVENDELL',523,39,paper,300,6)+txt('Koleksiyon davetiyesi',671,28)
 const right=box(0,0,600,800,paper)+section+[swatches,specimen,invite][j]
 const left=box(0,0,600,800,ink)+motif([4,5,7][j],gold)+txt('RIVENDELL',107,24,gold,300,6)
 return innerWidth<innerHeight?[right]:[left,right]
 })
 sheets.splice(7,0,...extra)
 return innerWidth<innerHeight?sheets.flat():[sheets[0][0],...sheets.flat(),sheets.at(-1)[1]]
}
let module3d,serial=0
async function mount(host,id){
 const key=++serial
 host.setAttribute('aria-busy','true')
 try{
  module3d=await import('./mucevher.js')
  const model=await module3d.prepare(id)
  if(key!==serial||!host.isConnected)return
  const open=module3d.show(host,id,model)
  if(!id)open()
  host.removeAttribute('aria-busy')
 }catch(error){
  if(key!==serial)return
  console.warn(error);host.removeAttribute('aria-busy')
  host.innerHTML='<button type="button">3D modeli yeniden yükle</button>'
  host.firstChild.onclick=()=>{host.replaceChildren();mount(host,id)}
 }
}
return {
temizle(){serial++;module3d?.clear()},
vitrin(kap,book){
 clearTimeout(book.saat)
 kap.querySelector('.incele').remove()
 const stage=kap.querySelector('.sahne')
 stage.innerHTML='<div class="kasa"></div><div class="tf-hint">Sürükle ve döndür　·　Dokun ve büyüt</div>'
 kap.insertAdjacentHTML('afterbegin','<div class="tf-brand">TIFFANY &amp; CO.<span>×　THE LORD OF THE RINGS</span></div>')
 const host=stage.querySelector('.kasa')
 const nav=book.kat.querySelector('.alt')
 nav.querySelector('.birak').outerHTML='<output aria-live="polite"></output>'
 book.kat.hidden=false
 book.kat.setAttribute('role','region')
 book.kat.setAttribute('aria-label','Kimlik kataloğu')
 book.y=book.dar?0:1
 book.yerles(0,true)
},
ad:'Tiffany & Co. × The Lord of the Rings',r:blue,k:ink,a:paper,zemin:ink,renk:[ink,blue,paper,gold],sekil:mark,tema:'tiffany',klasor:root,urunler:[],baslik:u=>u.ad,
kitap:{ad:'Orta Dünya kimlik kitabı',etiket:'Kimlik kataloğu',g:[39,46,22],d:[21,151,58],sayfalar:pages,inline:true,
 onPage(book){
  const i=book.y-(book.dar?0:1),entry=i>=7?collection[7]:collection[i]
  const counter=book.kat.querySelector('output')
  if(!counter||!entry)return
  counter.textContent=String(i+1).padStart(2,'0')+'　/　'+(collection.length+brandPages.length)
  book.kap.dataset.item=entry[0]||'box'
  const host=book.kap.querySelector('.kasa')
  host.setAttribute('aria-label',entry[1]+' · 3D')
  if(host.dataset.target!==(entry[0]||'box')){host.dataset.target=entry[0]||'box';mount(host,entry[0])}
 }},
cephe(){
const arch=(x,w,h)=>`<path d="M${x} 636V${h+125}q0-80 ${w/2}-125q${w/2} 45 ${w/2} 125V636Z" fill="${ink}" stroke="${gold}" stroke-width="6"/>`
return kutu(456,640,`<path d="M9 636V195L49 134V73L98 126Q190 93 228 5Q266 93 358 126L407 73V134L447 195V636Z" fill="${paper}" stroke="${M}" stroke-width="7"/>${seal(228,114,49)}${box(2,180,452,107,blue)}<g transform="translate(0 46) scale(.76)">${title(239)}</g>${arch(31,98,329)+arch(151,154,303)+arch(327,98,329)}${seal(80,466,38,blue)+seal(376,466,38,blue)}<path d="M228 307V636M32 540H128M328 540H424" stroke="${gold}" stroke-width="4"/>${box(8,604,440,32,blue)+txt('KONSEPT',628,20,ink,228,5)}<path d="M0 180H456V287H0ZM0 637H456" fill="none" stroke="${M}" stroke-width="7"/>`)
},
dekor(){return ''}}
})()
