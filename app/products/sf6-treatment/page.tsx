import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { JsonLd } from "@/components/seo/json-ld";
import {
  SITE_WEBSITE_ID,
  absoluteUrl,
  buildBreadcrumbList,
} from "@/lib/structured-data";
import { treatmentEquipmentCards, treatmentHero } from "./data";
import { Sf6TreatmentView } from "./sf6-treatment-view";

export const metadata: Metadata = {
  title: "SF6 Reuse & Deeply Gas Purification Equipment",
  description:
    "Specialized SF6 treatment equipment engineered for deep purification, centralized processing, 1000 kV UHV GIS gas handling, and mobile SF6 service workstations.",
  keywords: [
    "SF6 treatment",
    "SF6 reuse",
    "SF6 regeneration",
    "SF6 purification",
    "LT300J",
    "LT101J",
    "LT1000",
    "LT1001",
  ],
  alternates: { canonical: `${siteConfig.site_domain}/products/sf6-treatment` },
  openGraph: {
    title: `${treatmentHero.title} | ${siteConfig.site_name}`,
    description: treatmentHero.paragraphs[0],
    url: `${siteConfig.site_domain}/products/sf6-treatment`,
    type: "website",
    images: [
      {
        url: `${siteConfig.site_domain}${treatmentHero.image}`,
        width: treatmentHero.imageWidth,
        height: treatmentHero.imageHeight,
        alt: treatmentHero.imageAlt,
      },
    ],
  },
};

export default function Sf6TreatmentPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteConfig.site_domain}/products/sf6-treatment#webpage`,
        name: treatmentHero.title,
        url: `${siteConfig.site_domain}/products/sf6-treatment`,
        isPartOf: { "@id": SITE_WEBSITE_ID },
        description: treatmentHero.paragraphs[0],
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: treatmentEquipmentCards.length,
          itemListElement: treatmentEquipmentCards.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.title,
            url: absoluteUrl(item.href),
          })),
        },
      },
      buildBreadcrumbList([
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "SF6 Treatment", path: "/products/sf6-treatment" },
      ]),
    ],
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <JsonLd id="sf6-treatment-schema" data={schema} />
      <nav
        aria-label="Breadcrumb"
        className="border-b border-slate-200 bg-[#f0f4f8]"
      >
        <ol className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2.5 text-xs text-slate-600 sm:px-8 sm:text-sm">
          <li>
            <Link href="/" className="hover:text-[#003a79]">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link href="/products" className="hover:text-[#003a79]">
              Products
            </Link>
          </li>
          <li>/</li>
          <li className="font-semibold text-[#003a79]">SF6 Treatment</li>
        </ol>
      </nav>
      <Sf6TreatmentView />
    </div>
  );
}
