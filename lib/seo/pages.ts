/** Sayfa bazlı title, description ve H1 — yalnızca sitedeki mevcut olgular. */

export const pageSeo = {
  home: {
    title: "Denizli Hafriyat ve Kazı | SMF Hafriyat",
    description:
      "Denizli hafriyat, kazı ve yıkım: SMF Hafriyat, Merkezefendi merkezli. Temel kazısı, derin kazı, enkaz kaldırma. 1998'den beri kendi filomuzla Denizli ve Ege.",
    h1: "Denizli hafriyat, kazı ve yıkım hizmetleri — SMF Hafriyat",
  },
  about: {
    title: "Hakkımızda | Denizli Hafriyat Firması SMF",
    description:
      "SMF Hafriyat, 1998'den beri Denizli Merkezefendi merkezli hafriyat firmasıdır. 2010'da SMF Yıkım Hafriyat Ltd. Şti. olarak tescil edildi. Kendi filo, taşeronsuz model.",
    h1: "Denizli hafriyat firması SMF Hafriyat",
  },
  services: {
    title: "Denizli Hafriyat Hizmetleri | Kazı ve Yıkım",
    description:
      "Denizli hafriyat hizmetleri: temel kazısı, yıkım, derin kazı, altyapı, moloz nakliyesi ve iş makinesi kiralama. Keşif sonrası yazılı metraj ve teklif.",
    h1: "Denizli hafriyat, kazı ve yıkım hizmetleri",
  },
  fleet: {
    title: "Denizli Hafriyat Filosu | 13 İş Makinesi",
    description:
      "SMF Hafriyat filosu: 13 iş makinesi. Case, Volvo, Hyundai, Kobelco, JCB, Hidromek ve Youtop ekskavatör, loder ve mini kepçe. Denizli merkezli operatörlü sevkiyat.",
    h1: "Denizli hafriyat filosu ve iş makineleri",
  },
  projects: {
    title: "Denizli Hafriyat Projeleri | SMF Hafriyat",
    description:
      "SMF Hafriyat proje örnekleri: Denizli OSB temel kazısı, Merkezefendi yıkım, Pamukkale kanal hattı ve sanayi dolgu-tesviye işleri.",
    h1: "Denizli hafriyat ve yıkım proje örnekleri",
  },
  areas: {
    title: "Denizli Hafriyat Hizmet Bölgeleri",
    description:
      "SMF Hafriyat; Merkezefendi, Pamukkale, Honaz ve Denizli ilçelerinde hafriyat yapar. Aydın ve Muğla dahil Ege Bölgesi'ne filo sevkiyatı planlanır.",
    h1: "Denizli ve Ege Bölgesi hafriyat hizmet bölgeleri",
  },
  contact: {
    title: "Denizli Hafriyat İletişim | Keşif ve Teklif",
    description:
      "SMF Hafriyat iletişim: Yeni Mah. Menderes Bulvarı No:7/A D:3, Merkezefendi, Denizli. Keşif için parsel konumu ve kazı derinliği yeterlidir. 0258 377 80 80.",
    h1: "Denizli hafriyat keşif ve teklif talebi",
  },
} as const;

export const servicePageSeo: Record<
  string,
  { title: string; description: string; h1: string }
> = {
  "hafriyat-isleri": {
    title: "Denizli Hafriyat İşleri | Temel Kazısı",
    description:
      "Denizli hafriyat işleri: temel kazısı, dekapaj, dolgu ve saha tesviyesi. Merkezefendi merkezli SMF Hafriyat; keşif sonrası yazılı metraj ve teklif.",
    h1: "Denizli hafriyat işleri ve temel kazısı",
  },
  "yikim-calismalari": {
    title: "Denizli Yıkım | Kontrollü Bina Yıkımı",
    description:
      "Denizli yıkım çalışmaları: kontrollü bina yıkımı, enkaz ayrıştırma ve saha temizliği. SMF Hafriyat keşif, ruhsat koordinasyonu ve yazılı teklif ile çalışır.",
    h1: "Denizli kontrollü yıkım ve enkaz kaldırma",
  },
  "altyapi-calismalari": {
    title: "Denizli Altyapı Kazısı | Kanal ve İsale",
    description:
      "Denizli altyapı çalışmaları: kanalizasyon, yağmursuyu ve isale hattı kazısı, geri dolgu. SMF Hafriyat keşif sonrası metraj ve teklif hazırlar.",
    h1: "Denizli altyapı ve kanal hattı kazısı",
  },
  "is-makinesi-kiralama": {
    title: "Denizli İş Makinesi Kiralama | Kepçe",
    description:
      "Denizli iş makinesi kiralama: operatörlü ekskavatör, loder ve mini kepçe. SMF Hafriyat filosundan günlük veya aylık kiralama için keşif ve teklif alın.",
    h1: "Denizli operatörlü iş makinesi kiralama",
  },
  "derin-kazi": {
    title: "Denizli Derin Kazı | Bodrum ve Temel",
    description:
      "Denizli derin kazı: bodrum, otopark ve fabrika temeli hafriyatı. SMF Hafriyat keşifte derinlik, zemin ve makine planını netleştirir; yazılı teklif verir.",
    h1: "Denizli derin kazı ve bodrum hafriyatı",
  },
  "moloz-nakliyesi": {
    title: "Denizli Moloz Nakliyesi | Belgeli Taşıma",
    description:
      "Denizli moloz nakliyesi: yıkım ve hafriyat molozunun yüklenmesi, damper ile taşınması. Tartım fişi ve irsaliye ile süreç; keşif sonrası teklif.",
    h1: "Denizli moloz nakliyesi ve enkaz taşıma",
  },
  "kum-cakil-temini": {
    title: "Denizli Kum Çakıl Temini | Dolgu Malzemesi",
    description:
      "Denizli kum, çakıl ve mıcır temini: hafriyat dolgusu ve tesviye için saha teslimatı. SMF Hafriyat miktar ve teslim noktasına göre yazılı teklif verir.",
    h1: "Denizli kum, çakıl ve mıcır temini",
  },
  "kanal-calismalari": {
    title: "Denizli Kanal Kazısı | Mini Ekskavatör",
    description:
      "Denizli kanal çalışmaları: açık kanal, rögar ve yağmur suyu hattı kazısı. Mini ekskavatör ile dar alan işleri; keşif sonrası metraj ve teklif.",
    h1: "Denizli kanal kazısı ve rögar çalışmaları",
  },
  "su-tankeri-nakliyesi": {
    title: "Denizli Su Tankeri | Şantiye Toz Bastırma",
    description:
      "Denizli su tankeri nakliyesi: hafriyat ve yıkım sahasında toz bastırma, sulama ve geçici su temini. Günlük sevkiyat için keşif ve teklif alın.",
    h1: "Denizli şantiye su tankeri ve toz bastırma",
  },
  "toprak-moloz-tasima": {
    title: "Denizli Toprak ve Moloz Taşıma",
    description:
      "Denizli toprak ve moloz taşıma: kepçe ile yükleme, damper ile nakliye. Tonaj ve sefer planı keşif sonrası yazılı teklifte belirtilir.",
    h1: "Denizli toprak ve moloz taşıma hizmeti",
  },
};

export const districtPageSeo: Record<
  string,
  { title: string; description: string; h1: string }
> = {
  merkezefendi: {
    title: "Merkezefendi Hafriyat ve Kazı | Denizli",
    description:
      "Merkezefendi hafriyat: SMF ofisi Yeni Mah. Menderes Bulvarı'ndadır. Temel kazısı, yıkım ve moloz kaldırma için aynı gün keşif ve yazılı teklif.",
    h1: "Merkezefendi hafriyat ve kazı hizmeti",
  },
  pamukkale: {
    title: "Pamukkale Hafriyat ve Kazı | Denizli",
    description:
      "Pamukkale hafriyat ve kazı: konut temel kazısı, kanalizasyon ve altyapı hattı. SMF Hafriyat Denizli merkezli filo ile keşif ve teklif planlar.",
    h1: "Pamukkale hafriyat, kazı ve altyapı işleri",
  },
  honaz: {
    title: "Honaz Hafriyat | OSB ve Sanayi Kazısı",
    description:
      "Honaz hafriyat: OSB ve sanayi sahalarında derin temel kazısı, fabrika hafriyatı ve tesviye. SMF Hafriyat keşif sonrası yazılı metraj ve teklif verir.",
    h1: "Honaz OSB hafriyat ve derin kazı",
  },
  saraykoy: {
    title: "Sarayköy Hafriyat | Buldan ve Babadağ",
    description:
      "Sarayköy, Buldan ve Babadağ hattında altyapı kazısı, dere ıslahı ve hafriyat. SMF Hafriyat Denizli merkezli filo ile keşif ve teklif sunar.",
    h1: "Sarayköy, Buldan ve Babadağ hafriyat işleri",
  },
  acipayam: {
    title: "Acıpayam Hafriyat ve Kazı | Denizli",
    description:
      "Acıpayam hafriyat: yağmur suyu hattı, kırsal altyapı ve parsel tesviyesi. SMF Hafriyat keşif, metraj ve yazılı teklif ile saha planı yapar.",
    h1: "Acıpayam hafriyat ve kırsal kazı işleri",
  },
  civril: {
    title: "Çivril ve Tavas Hafriyat | Denizli",
    description:
      "Çivril, Tavas, Baklan ve Beyağaç'ta geniş parsel dolgu, tesviye ve hafriyat. SMF Hafriyat keşif sonrası makine planı ve yazılı teklif hazırlar.",
    h1: "Çivril ve Tavas hafriyat, dolgu ve tesviye",
  },
  aydin: {
    title: "Aydın Hafriyat ve Yıkım | SMF Hafriyat",
    description:
      "Aydın hafriyat: Efeler, Nazilli, Söke ve Kuşadası'nda yıkım, enkaz kaldırma ve moloz nakliyesi. Denizli merkezli SMF Hafriyat keşif ve teklif planlar.",
    h1: "Aydın hafriyat, yıkım ve enkaz kaldırma",
  },
  mugla: {
    title: "Muğla Hafriyat ve Kazı | SMF Hafriyat",
    description:
      "Muğla hafriyat: Menteşe, Fethiye, Milas ve Bodrum'da temel kazısı, hafriyat ve enkaz kaldırma. Denizli merkezli SMF Hafriyat keşif ve teklif verir.",
    h1: "Muğla hafriyat, villa kazısı ve enkaz kaldırma",
  },
};

export function getServicePageSeo(slug: string, fallbackTitle: string, fallbackDescription: string) {
  return (
    servicePageSeo[slug] ?? {
      title: `${fallbackTitle} | Denizli`,
      description: fallbackDescription,
      h1: `${fallbackTitle} — Denizli`,
    }
  );
}

export function getDistrictPageSeo(slug: string, fallbackName: string, fallbackDescription: string) {
  return (
    districtPageSeo[slug] ?? {
      title: `${fallbackName} Hafriyat ve Kazı`,
      description: fallbackDescription,
      h1: `${fallbackName} hafriyat ve kazı hizmeti`,
    }
  );
}
