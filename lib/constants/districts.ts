/** İlçe / bölge SEO landing sayfaları */
export type DistrictPage = {
  slug: string;
  name: string;
  region: string;
  districts: string;
  shortDescription: string;
  intro: string;
  paragraphs: readonly string[];
  services: readonly string[];
  keywords: readonly string[];
  quoteNote: string;
};

export const districtPages: DistrictPage[] = [
  {
    slug: "merkezefendi",
    name: "Merkezefendi",
    region: "Denizli",
    districts: "Yeni Mahalle, Kınıklı, Servergazi, Adalet",
    shortDescription:
      "Merkezefendi hafriyat ve kazı hizmeti — SMF Hafriyat merkez ofisi Menderes Bulvarı'nda; aynı gün keşif ve operatörlü ekskavatör filosu.",
    intro:
      "Merkezefendi, SMF Hafriyat ofisinin bulunduğu ilçedir. Yeni Mahalle, Kınıklı, Servergazi ve Adalet çevresinde temel kazısı, yıkım ve enkaz kaldırma işleri buradan koordine edilir.",
    paragraphs: [
      "Bu ilçede konut temel kazısı, ticari parsel hafriyatı, kontrollü yıkım ve moloz kaldırma yapılır. İş, 13 araçlık kendi filo ve operatör kadrosuyla, taşeron kullanmadan yürütülür.",
      "Ofis Yeni Mah. Menderes Bulvarı No:7/A D:3 adresindedir. Merkezefendi içi keşif, müsaitliğe göre aynı gün planlanabilir. Metraj, sözleşme ve teslim tutanağı yazılı tutulur.",
    ],
    services: ["Hafriyat işleri", "Temel kazısı", "Kontrollü yıkım", "Moloz nakliyesi", "Derin kazı"],
    keywords: ["merkezefendi hafriyat", "merkezefendi kazı", "denizli merkezefendi hafriyat", "denizli hafriyat"],
    quoteNote:
      "Merkezefendi keşfi için mahalle, parsel ve iş türünü yazın. Form, 0258 377 80 80 veya WhatsApp yeterlidir.",
  },
  {
    slug: "pamukkale",
    name: "Pamukkale",
    region: "Denizli",
    districts: "Pamukkale, Gözler, Karahayıt, Akköy",
    shortDescription:
      "Pamukkale hafriyat ve kazı — konut temel kazısı, kanalizasyon hattı ve altyapı kazı projelerinde SMF Hafriyat.",
    intro:
      "Pamukkale'de konut, turizm tesisi ve altyapı parsellerinde kazı, hafriyat ve kanal işleri yapılır. Ekip Denizli merkezden sevk edilir.",
    paragraphs: [
      "Kanalizasyon, yağmur suyu ve isale hattı kazısında dar alan için mini ekskavatör, geniş saha için paletli kepçe planlanır. Konut temel kazısı ve tesviye aynı süreçte yürüyebilir.",
      "Gözler, Karahayıt ve Akköy taleplerinde saha adresi keşif gününü belirler. Yazılı metraj ve sözleşme olmadan işe başlanmaz.",
    ],
    services: ["Altyapı kazısı", "Kanal çalışmaları", "Konut temel kazısı", "Hafriyat işleri"],
    keywords: ["pamukkale hafriyat", "pamukkale kazı", "denizli pamukkale hafriyat"],
    quoteNote:
      "Pamukkale teklifi için mahalle, hat uzunluğu veya kazı derinliğini paylaşın. Keşif formu veya telefon yeterlidir.",
  },
  {
    slug: "honaz",
    name: "Honaz",
    region: "Denizli",
    districts: "Honaz OSB, Kaklık, Honaz Merkez",
    shortDescription:
      "Honaz OSB ve sanayi sahalarında derin temel kazısı, fabrika hafriyatı ve tesviye — SMF Hafriyat Denizli.",
    intro:
      "Honaz; OSB, fabrika ve depo yatırımlarının yoğun olduğu ilçedir. Buradaki işler çoğunlukla derin temel kazısı, geniş saha hafriyatı ve sanayi tesviyesidir.",
    paragraphs: [
      "Fabrika temeli ve üretim tesisi parsellerinde kazı derinliği keşifte ve varsa zemin raporunda netleşir. Hyundai HX300LT3 gibi listedeki ağır ekskavatörler bu ölçekteki işlere ayrılabilir.",
      "OSB sahasında İSG, saha girişi ve moloz çıkışı yazılı planlanır. Teklif, metraj ve makine listesi keşif sonrasında iletilir.",
    ],
    services: ["Derin kazı", "Sanayi hafriyatı", "Dolgu ve tesviye", "Moloz nakliyesi"],
    keywords: ["honaz hafriyat", "honaz osb kazı", "denizli honaz hafriyat"],
    quoteNote:
      "Honaz OSB veya fabrika keşfi için ada/parsel, istenen derinlik ve saha giriş bilgisini iletin.",
  },
  {
    slug: "saraykoy",
    name: "Sarayköy",
    region: "Denizli",
    districts: "Sarayköy, Buldan, Babadağ",
    shortDescription:
      "Sarayköy ve çevresinde köprü altı kazı, dere ıslah hafriyatı ve kırsal altyapı kazı projeleri.",
    intro:
      "Sarayköy sayfası Buldan ve Babadağ hattını da kapsar. Bu bölgede altyapı kazısı, dere yatağı düzenleme ve kırsal hafriyat talepleri gelir.",
    paragraphs: [
      "Köprü altı kazı, yağmur suyu hattı ve parsel tesviyesi ekskavatör ve kazıcı-yükleyici ile yapılır. Makine, filo sayfasındaki 13 araçlık listeden işe göre seçilir.",
      "Belediye ve müteahhit işlerinde metraj bazlı teklif, sözleşme ve teslim tutanağı kullanılır. Mesafe, Denizli merkezden sevkiyat süresini etkiler.",
    ],
    services: ["Altyapı kazısı", "Dere ıslah hafriyatı", "Hafriyat işleri", "Toprak nakliyesi"],
    keywords: ["sarayköy hafriyat", "buldan hafriyat", "denizli sarayköy kazı"],
    quoteNote:
      "Sarayköy, Buldan veya Babadağ için saha adresi ve iş türünü yazın. Keşif, mesafe ve makine planına göre fiyatlanır.",
  },
  {
    slug: "acipayam",
    name: "Acıpayam",
    region: "Denizli",
    districts: "Acıpayam, Yeşilyuva, Çameli",
    shortDescription:
      "Acıpayam hafriyat ve kazı — yağmur suyu hattı, kırsal altyapı ve geniş parsel tesviye projeleri.",
    intro:
      "Acıpayam, Yeşilyuva ve Çameli hattında kırsal altyapı, yağmur suyu kazısı ve parsel tesviyesi yapılır. Sevkiyat Denizli merkezden planlanır.",
    paragraphs: [
      "Geniş parsel ve köy içi hat işlerinde keşifte zemin, ulaşım ve makinenin sahaya girişi kontrol edilir. Operatörlü ekskavatör ve mini kepçe ihtiyaca göre seçilir.",
      "Moloz veya hafriyat toprağının nereye gideceği teklifte belirtilir. Sözleşme ve tartım/teslim kaydı tutulur.",
    ],
    services: ["Altyapı kazısı", "Hafriyat işleri", "Dolgu ve tesviye", "Moloz nakliyesi"],
    keywords: ["acıpayam hafriyat", "acıpayam kazı", "denizli acıpayam hafriyat"],
    quoteNote:
      "Acıpayam keşfi için köy/mahalle, iş türü ve saha yolunu tarif edin. Form veya 0258 377 80 80 yeterlidir.",
  },
  {
    slug: "civril",
    name: "Çivril",
    region: "Denizli",
    districts: "Çivril, Tavas, Baklan, Beyağaç",
    shortDescription:
      "Çivril ve Tavas hattında geniş parsel dolgu, kepçe tesviye ve kırsal hafriyat kazı projeleri.",
    intro:
      "Çivril sayfası Tavas, Baklan ve Beyağaç taleplerini de toplar. Bu hatta geniş parsel tesviyesi, dolgu ve temel kazısı öne çıkar.",
    paragraphs: [
      "Tarım veya sanayi parsellerinde önce keşif yapılır; dolgu malzemesi, kazı hacmi ve tesviye kotu ölçülür. İş, kendi filo ile planlanır.",
      "Uzak ilçe olduğu için sevkiyat günü ve makine sayısı teklifte açık yazılır. Yazılı metraj olmadan saha başlatılmaz.",
    ],
    services: ["Hafriyat işleri", "Dolgu ve tesviye", "Altyapı kazısı", "Toprak nakliyesi"],
    keywords: ["çivril hafriyat", "tavas hafriyat", "denizli çivril kazı"],
    quoteNote:
      "Çivril veya Tavas teklifi için parsel büyüklüğü, dolgu/kazı ihtiyacı ve adresi paylaşın.",
  },
  {
    slug: "aydin",
    name: "Aydın",
    region: "Aydın",
    districts: "Efeler, Nazilli, Söke, Kuşadası",
    shortDescription:
      "Aydın ve çevresinde sanayi yıkımı, enkaz kaldırma ve moloz nakliye projeleri — SMF Hafriyat.",
    intro:
      "Aydın, SMF Hafriyat'ın Denizli dışındaki hizmet illerinden biridir. Efeler, Nazilli, Söke ve Kuşadası'nda yıkım, enkaz kaldırma, temel kazısı ve moloz nakliyesi planlanır.",
    paragraphs: [
      "Firma merkezi Denizli Merkezefendi'dedir. Aydın işlerinde keşif sonrası filo sevkiyatı, konaklama/süre ve moloz güzergâhı ayrıca hesaplanır.",
      "Sanayi yıkımı ve şantiye hafriyatında yazılı sözleşme, tartım fişi ve teslim kaydı kullanılır. Operasyon Denizli Merkezefendi ofisinden yönetilir.",
    ],
    services: ["Yıkım çalışmaları", "Hafriyat işleri", "Moloz nakliyesi", "Derin kazı"],
    keywords: ["aydın hafriyat", "aydın kazı", "efeler hafriyat", "nazilli hafriyat"],
    quoteNote:
      "Aydın teklifi için ilçe, iş türü ve saha adresini iletin. Keşif ve sevkiyat planı Denizli ofisten yapılır.",
  },
  {
    slug: "mugla",
    name: "Muğla",
    region: "Muğla",
    districts: "Menteşe, Fethiye, Milas, Bodrum",
    shortDescription:
      "Muğla ve turizm bölgelerinde villa temel kazısı, hafriyat ve enkaz kaldırma — SMF Hafriyat.",
    intro:
      "Muğla işleri Menteşe, Fethiye, Milas ve Bodrum taleplerini kapsar. Villa temel kazısı, hafriyat ve enkaz kaldırma, Denizli merkezli filo ile planlanır.",
    paragraphs: [
      "Dar villa parsellerinde mini ekskavatör, geniş sahada paletli kepçe düşünülür. Turizm bölgelerinde çalışma saati ve saha girişi keşifte konuşulur.",
      "Muğla için ayrı bir ofis adresi yoktur. Teklif; mesafe, süre ve makine planına göre Denizli ofisten yazılı verilir.",
    ],
    services: ["Temel kazısı", "Hafriyat işleri", "Yıkım çalışmaları", "Moloz nakliyesi"],
    keywords: ["muğla hafriyat", "bodrum kazı", "fethiye hafriyat", "milas hafriyat"],
    quoteNote:
      "Muğla keşfi için ilçe, villa/şantiye adresi ve kazı derinliğini paylaşın. Sevkiyat Denizli'den planlanır.",
  },
];

export function getDistrictBySlug(slug: string): DistrictPage | undefined {
  return districtPages.find((d) => d.slug === slug);
}

/** Ege bandı pill → ilçe sayfası eşlemesi */
export const districtLinkMap: Record<string, string> = {
  Merkezefendi: "/hizmet-bolgeleri/merkezefendi",
  Pamukkale: "/hizmet-bolgeleri/pamukkale",
  Honaz: "/hizmet-bolgeleri/honaz",
  Sarayköy: "/hizmet-bolgeleri/saraykoy",
  Buldan: "/hizmet-bolgeleri/saraykoy",
  Babadağ: "/hizmet-bolgeleri/saraykoy",
  Acıpayam: "/hizmet-bolgeleri/acipayam",
  Çivril: "/hizmet-bolgeleri/civril",
  Tavas: "/hizmet-bolgeleri/civril",
  Baklan: "/hizmet-bolgeleri/civril",
  Beyağaç: "/hizmet-bolgeleri/civril",
  Efeler: "/hizmet-bolgeleri/aydin",
  Nazilli: "/hizmet-bolgeleri/aydin",
  Söke: "/hizmet-bolgeleri/aydin",
  Kuşadası: "/hizmet-bolgeleri/aydin",
  Menteşe: "/hizmet-bolgeleri/mugla",
  Fethiye: "/hizmet-bolgeleri/mugla",
  Milas: "/hizmet-bolgeleri/mugla",
  Bodrum: "/hizmet-bolgeleri/mugla",
  Denizli: "/hizmet-bolgeleri",
};
