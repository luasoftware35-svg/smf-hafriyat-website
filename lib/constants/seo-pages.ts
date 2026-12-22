/** Hedef anahtar kelime landing sayfaları */
import { contactCopy } from "@/lib/contact/phones";

const phones = contactCopy();

export type SeoLandingPage = {
  slug: string;
  path: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  intro: string;
  paragraphs: readonly string[];
  highlights: readonly string[];
  relatedServices: readonly { label: string; href: string }[];
  keywords: readonly string[];
  imageKey: "kazi" | "insaat";
};

export const seoLandingPages: SeoLandingPage[] = [
  {
    slug: "denizli-kazi",
    path: "/denizli-kazi",
    title: "Denizli kazı, temel kazısı ve derin kazı",
    metaTitle: "Denizli Kazı | Temel ve Derin Kazı Hizmeti",
    metaDescription:
      "Denizli kazı hizmeti: temel kazısı, derin kazı, kanal ve altyapı hattı. SMF Hafriyat 1998'den beri kendi filosuyla çalışır; keşif sonrası yazılı metraj ve teklif verir.",
    eyebrow: "Denizli Kazı",
    intro:
      "Denizli kazı ihtiyaçlarınız için SMF Hafriyat; konut temel kazısından fabrika derin kazısına, kanalizasyon hattından sanayi tesviyesine kadar operatörlü ekskavatör filosu ile hizmet verir.",
    paragraphs: [
      "Denizli kazı işinde metraj, derinlik, zemin ve makine seçimi keşifte netleşir. Ekskavatör, mini kepçe ve loder 13 araçlık kendi filodan seçilir; damper nakliyesi aynı ekipte planlanır.",
      "Merkezefendi, Pamukkale ve Honaz OSB başta olmak üzere Denizli'de; talep halinde Ege Bölgesi'nde sözleşme, İSG planı ve belgeli moloz nakliyesi ile çalışılır.",
      `Acil saha müdahalesi ve aynı gün keşif için ${phones.urgentLine} bize ulaşabilirsiniz.`,
    ],
    highlights: [
      "Temel ve derin kazı",
      "Kanal ve altyapı kazısı",
      "Operatörlü ekskavatör filosu",
      "Keşif sonrası net metraj",
      "Belgeli teslim",
    ],
    relatedServices: [
      { label: "Hafriyat İşleri", href: "/hizmetler/hafriyat-isleri" },
      { label: "Derin Kazı", href: "/hizmetler/derin-kazi" },
      { label: "Altyapı Çalışmaları", href: "/hizmetler/altyapi-calismalari" },
      { label: "Kanal Çalışmaları", href: "/hizmetler/kanal-calismalari" },
    ],
    keywords: ["denizli kazı", "denizli ekskavatör kazı", "denizli temel kazısı", "denizli derin kazı"],
    imageKey: "kazi",
  },
  {
    slug: "denizli-insaat-hafriyat",
    path: "/denizli-insaat-hafriyat",
    title: "Denizli inşaat hafriyatı ve müteahhit kazısı",
    metaTitle: "Denizli İnşaat Hafriyat | Müteahhit Kazı",
    metaDescription:
      "Denizli inşaat hafriyatı: konut, ticari ve sanayi projelerinde temel kazısı, yıkım ve enkaz kaldırma. SMF Hafriyat müteahhitlere keşif sonrası yazılı teklif verir.",
    eyebrow: "Denizli İnşaat",
    intro:
      "Denizli inşaat sektöründe müteahhitler, yapı firmaları ve yatırımcılar için hafriyat, temel kazısı, yıkım ve enkaz kaldırma hizmetlerini tek çatı altında sunuyoruz.",
    paragraphs: [
      "İnşaatın başında dekapaj, temel kazısı, dolgu ve tesviye proje takvimine göre planlanır. Metraj tutanağı ve yazılı teklif keşif sonrasında verilir.",
      "Konut, fabrika ve OSB işlerinde yıkım, hafriyat ve moloz nakliyesi aynı saha ekibiyle yürür. Merkez ofis Merkezefendi'dedir; Denizli ilçeleri ve Ege sevkiyatı buradan koordine edilir.",
      "150'den fazla müteahhite hizmet verdik. Ruhsat, İSG ve teslim tutanağı süreçlerinde 28 yıllık saha tecrübesi ve 13 araçlık kendi filomuzla yanınızdayız. Teklif için parsel konumu, kazı derinliği ve iş türünü iletişim formundan veya 0258 377 80 80 hattından iletebilirsiniz.",
    ],
    highlights: [
      "Müteahhit temel kazısı",
      "Konut ve ticari hafriyat",
      "Yıkım ve enkaz kaldırma",
      "Resmi sözleşme",
      "Proje takvimine uyum",
    ],
    relatedServices: [
      { label: "Hafriyat İşleri", href: "/hizmetler/hafriyat-isleri" },
      { label: "Yıkım Çalışmaları", href: "/hizmetler/yikim-calismalari" },
      { label: "Moloz Nakliyesi", href: "/hizmetler/moloz-nakliyesi" },
      { label: "Derin Kazı", href: "/hizmetler/derin-kazi" },
    ],
    keywords: ["denizli inşaat", "denizli inşaat hafriyat", "denizli müteahhit kazı", "denizli inşaat firması hafriyat"],
    imageKey: "insaat",
  },
];

export function getSeoLandingPage(slug: string): SeoLandingPage | undefined {
  return seoLandingPages.find((p) => p.slug === slug);
}
