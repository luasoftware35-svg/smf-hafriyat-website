import { PageHero } from "@/components/ui/PageHero";
import { FleetGrid } from "@/components/sections/FleetGrid";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { getFleetItems } from "@/lib/data/fleet";
import { createPageMetadata } from "@/lib/seo/metadata";
import { pageSeo } from "@/lib/seo/pages";
import { brand } from "@/lib/constants/brand";
import { siteImages } from "@/lib/constants/images";

export const metadata = createPageMetadata({
  title: pageSeo.fleet.title,
  description: pageSeo.fleet.description,
  path: "/filo",
  image: siteImages.fleetHero,
  keywords: ["denizli ekskavatör kiralama", "denizli hafriyat filo", "denizli kepçe"],
});

export default async function FleetPage() {
  const fleetItems = await getFleetItems();

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Ana Sayfa", path: "/" }, { name: "Filo", path: "/filo" }]} />
      <PageHero
        eyebrow="Filo & Ekipman"
        title={brand.pages.fleet.title}
        description={brand.pages.fleet.description}
        image={siteImages.fleetHero}
        imageAlt="Ekskavatör hafriyat filosu — SMF Hafriyat"
      />
      <FleetGrid items={fleetItems} />
      <CtaBanner />
    </>
  );
}
