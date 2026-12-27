// Rafa karakter eklemek için buraya bir kayıt ekle. Raf dolunca yanına yenisi kendiliğinden gelir.
// kimlik: adres çubuğunda görünen kısa ad   dosya: model/ içindeki .glb adı
// don: modeli öne çevirmek için derece      renk: kutunun zemini
// Üçgen sayısı, kaplama boyutu ve renk paleti modelden okunur, elle yazılmaz.
// metal: yüzey haritası dosyası, verilirse model metal gibi yansır   kontur: çizgi kalınlığı (ince uçlu modelde küçült)
// araclar ve yil boş bırakılırsa görünmez. ornek:true olan metinler temsilîdir.
export const KARAKTERLER = [
  { kimlik:'uzayli', dosya:'uzayli', ad:'Tüketici', don:0, renk:'#ff8a3c', metal:'uzayli-yuzey.webp', kontur:.007, araclar:'Blender',
    kim:'Yıldızları söndüren uzaylı avcı',
    hikaye:'Geldiği dünyada yiyecek hiçbir şey kalmamıştı, çünkü hepsini o yemişti. Şimdi yıldızdan yıldıza gider, bir gezegenin en güçlü canlısını bulur ve yalnız onu avlar. Yediği her avın kemiği sırtında yeni bir diken olur. Sırtında yer azaldı. Son iniş izi Dünya’nın yakınında görüldü.',
    kisilik:'Sabırlı, sessiz, hiç doymayan',
    fikir:'Yüzü yok, çünkü avına bakmaz, onu duyar. Yere uzanan bıçak kollar ve öne düşen omuzlar durduğu yerde bile atlayacakmış gibi gösterir. Sırttaki dikenler av sayısıdır. Koyu metal kabuğun kenarlarındaki altın, yediği yıldızlardan kalan ışık.' },
  { kimlik:'kraken', dosya:'boss-kraken', ad:'Kraken', don:0, renk:'#83deff', ornek:true,
    kim:'Zincirini koparan liman bekçisi',
    hikaye:'Limanı korusun diye onu iskeleye zincirlediler. Yıllar geçti, gemiler başka limana taşındı, kimse gelip zinciri çözmedi. Bir gece iskeleyi de peşine takıp açığa yüzdü.',
    kisilik:'İnatçı, kinci, yalnız',
    fikir:'Kollar dışa kıvrılıp yüzü ortada bırakıyor, göz hemen bakışa gidiyor. Üstündeki zincir ve yosun, hikâyesini sözsüz anlatıyor.' },
  { kimlik:'mercan', dosya:'boss-mercan', ad:'Mercan yengeci', don:0, renk:'#f4ff36', ornek:true,
    kim:'Sırtında bahçe taşıyan huysuz',
    hikaye:'Uzun bir uykuya daldı, uyandığında sırtında koca bir mercan bahçesi vardı. Önce silkeleyip atmak istedi. Şimdi o bahçeye dokunan herkesi kıskacıyla karşılıyor.',
    kisilik:'Huysuz, korumacı, içten içe yumuşak',
    fikir:'Altta ağır taş gövde, üstte ince ve renkli dallar var. Sertlik ile kırılganlık aynı siluette duruyor.' },
  { kimlik:'buz', dosya:'boss-buz', ad:'Buz canavarı', don:42, renk:'#ff987e', ornek:true,
    kim:'Buzuldan kopan aç avcı',
    hikaye:'Bir buzulun içinde donup kaldı. Onu çıkarmaya gelen gemi halatlarını doladı ve çekti. Buz çatladı, gemi battı, halatlar hâlâ üzerinde.',
    kisilik:'Sabırsız, aç, ürkütücü',
    fikir:'Sırttaki dikenler kırık buz gibi yükseliyor ve kuyruktan ağza doğru yön veriyor. Açık ağız, siluetin en okunur yeri.' },
  { kimlik:'volkan', dosya:'boss-kaplumbaga', ad:'Volkan canavarı', don:22, renk:'#bd9dff', ornek:true,
    kim:'Haritada ada sanılan yaşlı gezgin',
    hikaye:'Denizciler onu ada sanıp haritaya çizdi. Ertesi yıl aynı yere döndüklerinde ada yoktu. Yüz yılda bir nefes alır, o gün gökyüzü kül rengi olur.',
    kisilik:'Ağırbaşlı, dalgın, çok eski',
    fikir:'Kabuk yerine yanardağ var, üçgen siluet uzaktan ada gibi okunuyor. Lav çatlakları koyu gövdede tek sıcak renk.' },
  { kimlik:'ejder', dosya:'boss-yilan', ad:'Deniz ejderi', don:62, renk:'#ff9fd6', ornek:true,
    kim:'Akıntıları çizen kıvrak haberci',
    hikaye:'Fırtınadan bir gün önce suyun üstünde görünür. Balıkçılar bunu uğursuzluk sayar. Oysa o yalnızca herkesi eve göndermeye çalışıyordur.',
    kisilik:'Zarif, meraklı, yanlış anlaşılmış',
    fikir:'Gövde tek bir S çizgisi üstüne kurulu. Yüzgeçler bu akışı bölmeden ritim katıyor.' },
]
