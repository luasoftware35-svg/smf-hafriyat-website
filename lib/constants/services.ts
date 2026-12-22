export type Service = {
  slug: string;
  title: string;
  icon: string;
  shortDescription: string;
  fullDescription: string;
  detailParagraphs: readonly string[];
  trustPoints: readonly string[];
  features: string[];
  orderIndex: number;
};

export const services: Service[] = [
  {
    slug: "hafriyat-isleri",
    title: "Hafriyat İşleri",
    icon: "Shovel",
    shortDescription:
      "Ekskavatör ve kepçe ile temel kazısı, dekapaj, dolgu ve büyük metrajlı hafriyat işlerinize Denizli'de hızlı çözüm.",
    fullDescription:
      "Denizli ve Ege Bölgesi'nde 1998'den bu yana kendi ekskavatör filomuz ve operatör kadromuzla hafriyat, dekapaj ve temel kazısı hizmeti sunuyoruz.",
    detailParagraphs: [
      "Hafriyat işleri; parseldeki toprağın kazılması, dolgu, tesviye ve sahanın inşaata hazır hale getirilmesidir. SMF Hafriyat bu işi Denizli Merkezefendi merkezli 13 araçlık kendi filosuyla, taşeron kullanmadan yürütür.",
      "Hizmet Merkezefendi, Pamukkale, Honaz ve diğer Denizli ilçelerinde; talep halinde Aydın ve Muğla dahil Ege Bölgesi'nde planlanır. Konut, ticari yapı, sanayi ve kamu parsellerinde temel kazısı ile saha tesviyesi yapılır.",
      "Teklif için parsel konumu, yaklaşık kazı derinliği ve iş türünü iletişim formundan, 0258 377 80 80 hattından veya WhatsApp üzerinden iletin. Keşifte hacim (m³) ve makine ihtiyacı ölçülür; yazılı metraj ve teklif paylaşılır.",
    ],
    trustPoints: [
      "1998'den bu yana Denizli ve Ege Bölgesi'nde faaliyet",
      "13 araçlık ekskavatör, loder ve mini kepçe filosu — taşeron yok",
      "Ruhsat ve mevzuata uygun, belgeli hafriyat süreci",
      "Keşif sonrası yazılı metraj (m³) ve net teklif",
      "150'den fazla müteahhite hizmet — 20–30 kişilik saha ekibi",
    ],
    features: ["Temel kazı ve dolgu", "Kepçe ile tesviye", "Ruhsat uyumlu hafriyat", "Hızlı saha koordinasyonu", "Gece çalışma imkânı"],
    orderIndex: 1,
  },
  {
    slug: "yikim-calismalari",
    title: "Yıkım Çalışmaları",
    icon: "Hammer",
    shortDescription:
      "Kontrollü bina yıkımı, enkaz ayrıştırma ve kepçe ile enkaz kaldırma — mühendis onaylı planla.",
    fullDescription:
      "Kontrollü yıkım, enkaz ayrıştırma ve saha temizliğini mühendis onaylı planla, kendi filomuzla tek sözleşme altında yönetiyoruz.",
    detailParagraphs: [
      "Yıkım çalışması; yapının kontrollü şekilde indirilmesi, enkazın ayrıştırılması ve sahanın temizlenmesidir. SMF Hafriyat yıkım öncesinde yapı durumunu değerlendirir, İSG planına bağlı operasyon yürütür.",
      "Denizli Merkezefendi, Pamukkale ve çevre ilçelerde konut ve ticari yapı yıkımı yapılır. Aydın ve Muğla gibi Ege illerinde de keşif sonrası filo sevkiyatı planlanabilir. Enkaz yükleme ve damper nakliyesi aynı ekip tarafından koordine edilir.",
      "Yıkım teklifi için yapı adresi, kat sayısı ve enkazın sahadan çıkıp çıkmayacağını bildirin. Form, telefon veya WhatsApp yeterlidir. Keşif sonrası yazılı teklif, sözleşme ve teslim tutanağı ile süreç kapanır.",
    ],
    trustPoints: [
      "Mühendis onaylı kontrollü yıkım planı",
      "Yıkım + enkaz kaldırma + nakliye tek elden",
      "İş güvenliği ve emniyet öncelikli saha yönetimi",
      "Belediye ruhsat ve bildirim süreçlerine uyum",
      "Belgeli moloz taşıma ve bertaraf koordinasyonu",
    ],
    features: ["Kontrollü yıkım planı", "Enkaz kaldırma ve ayrıştırma", "Kepçe ile saha temizliği", "Belediye ruhsat desteği", "Komşu yapı güvenliği"],
    orderIndex: 2,
  },
  {
    slug: "altyapi-calismalari",
    title: "Altyapı Çalışmaları",
    icon: "HardHat",
    shortDescription:
      "Kanalizasyon, yağmursuyu ve isale hatları için ekskavatör ile kanal kazısı ve geri dolgu.",
    fullDescription:
      "Belediye ve özel sektör altyapı projelerinde kanal, kollektör ve isale hattı kazısı için deneyimli hafriyat ekibimiz sahada.",
    detailParagraphs: [
      "Altyapı çalışması; kanalizasyon, yağmursuyu, isale ve şebeke bağlantı hatları için kazı, yatak hazırlığı ve geri dolgudur. Mini ekskavatör ve kepçe, hat güzergâhına göre seçilir.",
      "Denizli merkez ilçeleri ile Pamukkale ve Honaz hattında belediye ve özel sektör altyapı kazısı yapılır. Dar sokak ve mevcut hatlara yakın işlerde kompakt makineler kullanılır. Ege Bölgesi sevkiyatı keşif sonrası planlanır.",
      "Teklif için hat uzunluğu, güzergâh ve varsa proje çizimini paylaşın. İletişim formu, 0258 377 80 80 veya WhatsApp üzerinden keşif talep edilebilir. Metraj ve süre yazılı teklifte yer alır.",
    ],
    trustPoints: [
      "Belediye ve özel sektör referans deneyimi",
      "Mini kepçe ile dar alan kanal kazısı kapasitesi",
      "Proje mühendisliği ile koordineli saha yönetimi",
      "Günlük ilerleme ve as-built raporlama",
      "Geri dolgu ve sıkıştırma standartlarına uyum",
    ],
    features: ["Kanal ve boru hattı kazısı", "Kepçe ile kumlama yatağı", "Şebeke bağlantı kazıları", "As-built raporlama", "Geri dolgu ve tesviye"],
    orderIndex: 3,
  },
  {
    slug: "is-makinesi-kiralama",
    title: "İş Makinesi Kiralama",
    icon: "Truck",
    shortDescription: "Ekskavatör, loder, damper ve mini ekskavatör — operatörlü hafriyat makinesi kiralama.",
    fullDescription:
      "Bakımlı, sigortalı ve operatörlü ekskavatör filomuzla günlük veya aylık esnek kiralama — acil sevkiyat imkânı.",
    detailParagraphs: [
      "İş makinesi kiralama; ekskavatör, kazıcı-yükleyici, mini ekskavatör veya silindirin operatörlü olarak sahaya verilmesidir. Filo listesinde Case, Volvo, Hyundai, Kobelco, JCB, Hidromek ve Youtop makineler yer alır.",
      "Kiralama Denizli merkezli planlanır; Merkezefendi ve çevre ilçelere sevkiyat yapılır. Aydın ve Muğla taleplerinde mesafe ve süre keşifte netleştirilir. Operatörlü çalışma esastır; süre günlük, haftalık veya aylık olabilir.",
      "Teklif için ihtiyaç duyulan makine tipi, iş süresi ve saha adresini iletin. Form, telefon veya WhatsApp ile keşif ve müsaitlik sorulabilir. Sözleşme ve fatura ile kiralama başlar.",
    ],
    trustPoints: [
      "Operatörlü kiralama — kendi operatör kadromuz",
      "Bakımlı, sigortalı ekskavatör ve loder filosu",
      "Denizli merkezli hızlı sevkiyat ağı",
      "Esnek süre ve faturalı sözleşme",
      "Acil proje desteği — müsaitliğe göre aynı gün plan",
    ],
    features: ["Operatörlü ekskavatör kiralama", "Günlük / aylık esnek süre", "Bakımlı kepçe filosu", "Acil sevkiyat", "Mini ekskavatör — dar alan"],
    orderIndex: 4,
  },
  {
    slug: "derin-kazi",
    title: "Derin Kazı",
    icon: "ArrowDown",
    shortDescription: "Derin temelli enkaz kaldırma, bodrum ve otopark kazıları — iksa destekli derin hafriyat.",
    fullDescription:
      "Bodrum, otopark ve endüstriyel tesislerde geoteknik raporlara uygun, iksa destekli derin hafriyat hizmeti.",
    detailParagraphs: [
      "Derin kazı; bodrum kat, otopark, fabrika temeli ve benzeri işlerde zemin kotunun altına inen hafriyattır. Derinlik, iksa ve drenaj ihtiyacı keşifte ve varsa geoteknik raporda netleşir.",
      "Denizli OSB, Honaz ve merkez ilçelerdeki sanayi ile konut parsellerinde derin kazı planlanır. Komşu yapı ve mevcut altyapı hatları saha planında dikkate alınır. Filo, 13 araçlık kendi makine parkından işe göre seçilir.",
      "Teklif için parsel adresi, istenen kazı derinliği ve varsa zemin etüdünü paylaşın. İletişim formu veya 0258 377 80 80 hattı yeterlidir. Yazılı metraj, makine planı ve süre teklifte belirtilir.",
    ],
    trustPoints: [
      "Geoteknik raporlara uygun kazı planlaması",
      "İksa destekli derin hafriyat deneyimi",
      "Komşu yapı ve altyapı güvenliği önceliği",
      "Günlük saha denetimi ve ilerleme raporu",
      "Endüstriyel ve konut projelerinde saha çalışması",
    ],
    features: ["Derin temel kazısı", "Enkaz kaldırma ve iksa", "Drenaj sistemleri", "Geoteknik uyum", "OSB ve fabrika projeleri"],
    orderIndex: 5,
  },
  {
    slug: "moloz-nakliyesi",
    title: "Moloz Nakliyesi",
    icon: "Package",
    shortDescription: "Yıkım ve hafriyat molozunun kepçe ile yüklenmesi, damper ile lisanslı taşınması.",
    fullDescription:
      "Moloz yükleme, damper nakliyesi ve lisanslı bertaraf süreçlerini mevzuata uygun, belgeli şekilde yönetiyoruz.",
    detailParagraphs: [
      "Moloz nakliyesi; yıkım veya hafriyat sonrası çıkan malzemenin yüklenmesi, taşınması ve bertaraf noktasına sevkidir. Yükleme kepçe ile, taşıma damper ile yapılır.",
      "Hizmet Denizli genelinde, özellikle Merkezefendi ve Pamukkale şantiyelerinde planlanır. Çevre il ve ilçelere nakliye mesafesi keşifte hesaplanır. Tartım fişi, irsaliye ve sözleşme ile süreç belgelenir.",
      "Teklif için moloz türü, yaklaşık miktar, yükleme adresi ve döküm/bertaraf noktası bilgisini iletin. Form, telefon veya WhatsApp kullanılabilir. Sefer planı yazılı teklifte yer alır.",
    ],
    trustPoints: [
      "Lisanslı bertaraf tesislerine yasal taşıma",
      "Tartım fişi ve irsaliye ile belgeli süreç",
      "Moloz ayrıştırma ve sınıflandırma",
      "Günlük sefer ve tonaj raporlaması",
      "Yıkım + nakliye tek sözleşme avantajı",
    ],
    features: ["Kepçe ile moloz yükleme", "Damper nakliyesi", "Belgeli taşıma", "Anlık sevkiyat planı", "Moloz ayrıştırma"],
    orderIndex: 6,
  },
  {
    slug: "kum-cakil-temini",
    title: "Kum-Çakıl Temini",
    icon: "Mountain",
    shortDescription: "Hafriyat dolgu ve tesviye için kum, çakıl ve mıcır tedariki — saha teslimatı.",
    fullDescription:
      "Kalibre edilmiş dolgu malzemelerini ocaktan temin edip ekskavatör ve damper ile doğrudan sahanıza sevk ediyoruz.",
    detailParagraphs: [
      "Kum-çakıl temini; hafriyat dolgusu, tesviye ve zemin hazırlığı için kum, çakıl ve mıcırın sahaya getirilmesidir. Malzeme, işin ihtiyacına göre ocaktan tedarik edilir.",
      "Teslimat Denizli ve çevre ilçelerdeki şantiyelere yapılır. Dolgu ile hafriyat aynı ekip tarafından koordine edilebilir. Miktar, tane boyu ve teslim adresi teklifi belirler.",
      "Teklif için malzeme cinsi, yaklaşık metreküp ve saha adresini yazın. İletişim formu, telefon veya WhatsApp ile sipariş ve keşif talebi alınır. Teslim tutanağı ile saha kapanışı yapılır.",
    ],
    trustPoints: [
      "Kalibre edilmiş kum, çakıl ve mıcır tedariki",
      "Ocaktan sahaya doğrudan damper sevkiyatı",
      "Kalite belgesi ve teslim tutanağı",
      "Dolgu + hafriyat operasyonu tek elden",
      "Toplu siparişte proje bazlı fiyat",
    ],
    features: ["Dolgu kumu ve mıcır", "Hafriyat sahasına teslimat", "Kalite belgesi", "Toplu sipariş indirimi", "Tesviye koordinasyonu"],
    orderIndex: 7,
  },
  {
    slug: "kanal-calismalari",
    title: "Kanal Çalışmaları",
    icon: "Waves",
    shortDescription: "Mini ekskavatör ile açık kanal kazısı, rögar ve yağmur suyu hattı çalışmaları.",
    fullDescription:
      "Yağmursuyu ve kanalizasyon hatlarında mini kepçe ile hassas kanal kazısı ve geri dolgu hizmeti.",
    detailParagraphs: [
      "Kanal çalışması; açık kanal kazısı, rögar ve baca açımı, boru döşeme desteği ve geri dolgudur. Dar sokak ve bahçe geçişlerinde mini ekskavatör kullanılır. Filoda Kobelco mini ekskavatörler yer alır.",
      "Denizli mahalle içi hatlar, site içi altyapı ve belediye yağmursuyu işlerinde kanal kazısı yapılır. Mevcut hatlara zarar vermeden, proje çizimine göre ilerlenir.",
      "Teklif için kanal uzunluğu, derinlik ve saha adresini paylaşın. Form, 0258 377 80 80 veya WhatsApp ile keşif istenebilir. Günlük metraj yazılı takip edilir.",
    ],
    trustPoints: [
      "Mini ekskavatör ile dar alan kanal kazısı",
      "Mevcut altyapı hatlarına zararsız çalışma",
      "Belediye projelerinde alt yüklenici deneyimi",
      "Rögar ve baca açımı uzmanlığı",
      "Günlük metraj ve saha raporlaması",
    ],
    features: ["Kepçe ile açık kanal kazısı", "Rögar ve baca kazısı", "Geri dolgu", "Belediye hafriyat projeleri", "Boru döşeme desteği"],
    orderIndex: 8,
  },
  {
    slug: "su-tankeri-nakliyesi",
    title: "Su Tankeri Nakliyesi",
    icon: "Droplets",
    shortDescription: "Hafriyat sahasında toz bastırma ve geçici su temini için tanker hizmeti.",
    fullDescription:
      "Hafriyat ve yıkım sahalarında toz bastırma, sulama ve geçici su temini için günlük tanker sevkiyatı.",
    detailParagraphs: [
      "Su tankeri hizmeti; kuru hafriyat ve yıkım sahasında toz bastırma, zemin nemlendirme ve geçici su teminidir. Kepçe çalışmasıyla aynı takvimde planlanabilir.",
      "Sevkiyat Denizli ve çevre ilçelerdeki şantiyelere yapılır. Yıkım sonrası enkaz alanı sulaması ve saha içi geçici su ihtiyacı için günlük plan çıkarılır.",
      "Teklif için saha adresi, ihtiyaç süresi ve günlük sefer beklentisini iletin. İletişim formu, telefon veya WhatsApp yeterlidir. Tanker planı yazılı olarak netleştirilir.",
    ],
    trustPoints: [
      "Hafriyat sahası toz bastırma uzmanlığı",
      "Günlük ve acil su tankeri sevkiyatı",
      "Denizli ve çevre ilçelere hızlı ulaşım",
      "Hafriyat operasyonu ile eşzamanlı tanker planlaması",
      "Çevreye duyarlı saha yönetimi",
    ],
    features: ["Hafriyat sahası toz bastırma", "Kazı sahası sulama", "Acil su temini", "Günlük sevkiyat", "Yıkım sahası nemlendirme"],
    orderIndex: 9,
  },
  {
    slug: "toprak-moloz-tasima",
    title: "Toprak-Moloz Taşıma",
    icon: "Container",
    shortDescription: "Ekskavatör kepçe ile yükleme, damper ile toprak ve moloz taşımacılığı.",
    fullDescription:
      "Toprak ve moloz taşımacılığında tonaj planlaması, günlük sefer raporu ve belgeli lojistik yönetimi.",
    detailParagraphs: [
      "Toprak ve moloz taşıma; kazıdan çıkan hafriyat toprağı ile yıkım enkazının sahadan alınmasıdır. Yükleme ekskavatörle, nakliye damperle yapılır. Toprak ve moloz ayrı yönlendirilir.",
      "Taşıma Denizli şantiyelerinden dolgu veya bertaraf noktalarına planlanır. Mesafe, tonaj ve günlük sefer sayısı keşifte hesaplanır. Gece taşıma, proje takvimine göre değerlendirilir.",
      "Teklif için yükleme adresi, varış noktası ve yaklaşık miktarı paylaşın. Form, telefon veya WhatsApp ile keşif talep edin. Sefer ve tonaj planı yazılı teklifte yer alır.",
    ],
    trustPoints: [
      "Proje bazlı tonaj ve sefer planlaması",
      "Günlük lojistik rapor ve şeffaf takip",
      "Damperli kamyon filosu — taşeron yok",
      "Gece taşıma imkânı",
      "Toprak-moloz ayrımı ve yasal bertaraf",
    ],
    features: ["Kepçe ile yükleme", "Damperli kamyon filosu", "Tonaj planlaması", "Gece hafriyat imkânı", "Günlük sefer raporu"],
    orderIndex: 10,
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
