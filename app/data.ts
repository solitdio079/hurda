export const origin='https://kastamonuhurdacı.com';
export const phone='0542 558 06 51';
export const tel='tel:+905425580651';
export const whatsapp='https://wa.me/905425580651';
export const services=[
{slug:'bakir-hurda',name:'Bakır Hurda Alımı',short:'Bakır',image:'copper.jpg',desc:'Bakır tel, boru, lama ve soyma bakırlarınızı değerlendirelim.',body:'Soyma bakır ile karışık bakır aynı şekilde değerlendirilmez. Malzemenin saflığı, üzerindeki kaplama ve diğer metaller fiyatı etkiler. Bakır boru, tel ve lamalarınızı mümkünse ayrı gruplarda hazırlayın.',prep:'Yakın plan bir fotoğraf ve yaklaşık ağırlık, ilk değerlendirme için yardımcı olur. İzolasyonlu kablolarınızı bakırdan ayrı bildirin.'},
{slug:'kablo-hurda',name:'Kablo Hurda Alımı',short:'Kablo',image:'cable.jpg',desc:'Elektrik, tesisat ve motor kabloları için yerinde değerlendirme.',body:'Kablo hurdasında iletkenin bakır ya da alüminyum olması, izolasyon oranı ve kablonun kalınlığı değerlendirmeyi belirler. Kullanım dışı tesisat ve elektrik kablolarınız için alım planını birlikte oluşturalım.',prep:'Kabloları türlerine göre ayırın. İzolasyonu yakmayın; kabloların mevcut haliyle fotoğraflarını paylaşın.'},
{slug:'demir-hurda',name:'Demir Hurda Alımı',short:'Demir',image:'iron.jpg',desc:'Profil, sac ve kullanım dışı demir parçalarına yeniden değer.',body:'Demir profil, sac, inşaat demiri ve kullanılmayan metal parçaları için adresten alım planlanır. Miktar, parçaların boyutu ve yükleme alanı taşıma organizasyonunda önemlidir.',prep:'Bulunduğu katı, araç erişimini ve büyük parçaların ölçülerini görüşme sırasında paylaşın.'},
{slug:'aluminyum-hurda',name:'Alüminyum Hurda Alımı',short:'Alüminyum',image:'aluminum.jpg',desc:'Profil, levha ve jant hurdalarınız için açık teklif.',body:'Alüminyum profil, levha ve jantlar türüne göre incelenir. Plastik, demir veya farklı metallerle birleşik parçalar ayrıca değerlendirilir. Malzemenin temizliği ve ayrıştırılması fiyatı etkileyebilir.',prep:'Profil, levha ve jantları ayrı gösteren fotoğraflar gönderin. Karışık malzeme içerip içermediğini belirtin.'},
{slug:'sari-hurda',name:'Sarı Hurda Alımı',short:'Sarı / Pirinç',image:'aluminum.jpg',desc:'Musluk, vana ve pirinç bağlantı parçalarının alımı.',body:'Pirinç, yaygın adıyla sarı hurda; musluk, vana ve tesisat bağlantılarında bulunur. Alaşım türü ve başka malzemelerle karışıklık durumu yerinde incelenerek teklif hazırlanır.',prep:'Bağlantı parçalarının genel fotoğrafını paylaşın. Plastik veya çelik bileşenler varsa önceden bilgi verin.'},
{slug:'toplu-hurda',name:'Toplu Hurda Alımı',short:'Toplu alım',image:'loading.jpg',desc:'İş yeri, atölye ve depo hurdaları için planlı alım.',body:'Atölye, depo ve iş yerlerindeki toplu metal hurdalarının alımında yükleme ve taşıma planı önceden belirlenir. Metal türleri ve tahmini miktarlar paylaşıldığında uygun araç ve alım zamanı görüşülebilir.',prep:'Alan fotoğraflarını, araç giriş koşullarını ve malzemelerin tahmini miktarını hazırlayın.'}
];
export const districts=['Kastamonu Merkez','Taşköprü','Tosya','Daday','Devrekani','Araç','İhsangazi','Hanönü','Seydiler','Ağlı','İnebolu','Cide','Abana','Bozkurt','Çatalzeytin','Azdavay','Doğanyurt','Küre','Pınarbaşı','Şenpazar'];
export function metaFor(title:string,description:string,path=''){return [{title},{name:'description',content:description},{tagName:'link',rel:'canonical',href:origin+path},{property:'og:title',content:title},{property:'og:description',content:description},{property:'og:url',content:origin+path},{property:'og:type',content:'website'},{property:'og:image',content:origin+'/images/hero.jpg'},{name:'twitter:card',content:'summary_large_image'}]}

/** Responsive WebP variants of the original stock photos. */
export function metalImageSrcSet(image: string) {
  const stem = image.replace(/\.jpg$/, "");
  return [480, 760, 1000]
    .map((width) => `/images/${stem}-${width}.webp ${width}w`)
    .join(", ");
}
export function metalImage(image: string, width = 760) {
  return `/images/${image.replace(/\.jpg$/, "")}-${width}.webp`;
}
