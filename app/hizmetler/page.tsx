import { PageHero } from "@/components/ui/PageHero";
import { ServicesPageSection } from "@/components/sections/ServicesPageSection";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { BreadcrumbJsonLd, ServicesItemListJsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo/metadata";
import { pageSeo } from "@/lib/seo/pages";
import { brand } from "@/lib/constants/brand";
import { siteImages } from "@/lib/constants/images";

export const metadata = createPageMetadata({
  title: pageSeo.services.title,
  description: pageSeo.services.description,
  path: "/hizmetler",
  image: siteImages.hero,
  keywords: ["denizli hafriyat hizmetleri", "denizli kazı", "denizli yıkım", "denizli hafriyat"],
});

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Ana Sayfa", path: "/" }, { name: "Hizmetler", path: "/hizmetler" }]} />
      <ServicesItemListJsonLd />
      <PageHero
        eyebrow="Hizmetler"
        title={brand.pages.services.title}
        description={brand.pages.services.description}
        image={siteImages.hero}
        imageAlt="Ekskavatör kepçe ile hafriyat kazısı — SMF Hafriyat"
      />
      <ServicesPageSection />
      <ProcessTimeline />
      <CtaBanner />
    </>
  );
}
