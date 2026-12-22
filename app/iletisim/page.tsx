import { ContactSection } from "@/components/sections/ContactSection";
import { PageHero } from "@/components/ui/PageHero";
import { BreadcrumbJsonLd, ContactPageJsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo/metadata";
import { pageSeo } from "@/lib/seo/pages";
import { brand } from "@/lib/constants/brand";
import { siteImages } from "@/lib/constants/images";

export const metadata = createPageMetadata({
  title: pageSeo.contact.title,
  description: pageSeo.contact.description,
  path: "/iletisim",
  image: siteImages.contact,
  keywords: ["denizli hafriyat iletişim", "denizli hafriyat telefon", "denizli keşif"],
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Ana Sayfa", path: "/" }, { name: "İletişim", path: "/iletisim" }]} />
      <ContactPageJsonLd />
      <PageHero
        eyebrow="İletişim"
        title={brand.pages.contact.title}
        description={brand.pages.contact.description}
        image={siteImages.contact}
        imageAlt="Kepçe ile enkaz kaldırma — SMF Hafriyat iletişim"
        variant="legal"
      />
      <ContactSection />
    </>
  );
}
