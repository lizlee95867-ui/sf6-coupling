import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { JsonLd } from "@/components/seo/json-ld";
import {
  SITE_WEBSITE_ID,
  absoluteUrl,
  buildBreadcrumbList,
} from "@/lib/structured-data";
import { recoveryEquipmentCards, recoveryHero } from "./data";
import { Sf6RecoveryView } from "./sf6-recovery-view";

export const metadata: Metadata = {
  title: "SF6 Recovery & Purification Service Equipment",
  description:
    "Emission-free SF6 service carts for gas recovery, evacuation, filtration, drying, and refilling across modular, mini, portable, compact, MV/HV, and high-capacity GIS configurations.",
  keywords: [
    "SF6 recovery",
    "SF6 recovery unit",
    "SF6 service cart",
    "SF6 gas purification",
    "LR-A",
    "LR-M",
    "LR-P",
    "LR051",
    "LR151",
    "LR391",
  ],
  alternates: { canonical: `${siteConfig.site_domain}/products/sf6-recovery` },
  openGraph: {
    title: `SF6 Recovery & Purification | ${siteConfig.site_name}`,
    description: recoveryHero.paragraphs[0],
    url: `${siteConfig.site_domain}/products/sf6-recovery`,
    type: "website",
    images: [
      {
        url: `${siteConfig.site_domain}${recoveryHero.image}`,
        width: recoveryHero.imageWidth,
        height: recoveryHero.imageHeight,
        alt: recoveryHero.imageAlt,
      },
    ],
  },
};

export default function Sf6RecoveryPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteConfig.site_domain}/products/sf6-recovery#webpage`,
        name: "SF6 Recovery & Purification",
        url: `${siteConfig.site_domain}/products/sf6-recovery`,
        isPartOf: { "@id": SITE_WEBSITE_ID },
        description: recoveryHero.paragraphs[0],
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: recoveryEquipmentCards.length,
          itemListElement: recoveryEquipmentCards.map((item, index) => ({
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
        { name: "SF6 Recovery", path: "/products/sf6-recovery" },
      ]),
    ],
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <JsonLd id="sf6-recovery-schema" data={schema} />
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
          <li className="font-semibold text-[#003a79]">SF6 Recovery</li>
        </ol>
      </nav>
      <Sf6RecoveryView />
    </div>
  );
}
