import type { Metadata } from "next";
import { AboutContent } from "./about-content";
import { siteConfig } from "@/site.config";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_ORG_ID, buildBreadcrumbList } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: `About ${siteConfig.brand.legalName} | SF6 Equipment Manufacturer`,
  description: "Discover Relations' SF6 gas equipment manufacturing capabilities, engineering team, global service footprint, company milestones, honors and qualifications.",
  alternates: { canonical: `${siteConfig.site_domain}/about` },
  openGraph: {
    title: `About ${siteConfig.brand.legalName}`,
    description: "Technology-driven SF6 gas handling, analysis, leak detection and regeneration solutions delivered worldwide.",
    images: [{ url: "/pics/about/sf6-equipment-manufacturer-factory.webp", width: 1920, height: 550 }],
  },
};

export default function AboutPage() {
  return <main className="bg-white">
    <JsonLd
      id="about-schema"
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "AboutPage",
            "@id": `${siteConfig.site_domain}/about#webpage`,
            name: `About ${siteConfig.brand.legalName}`,
            url: `${siteConfig.site_domain}/about`,
            mainEntity: { "@id": SITE_ORG_ID },
          },
          buildBreadcrumbList([
            { name: "Home", path: "/" },
            { name: "Company", path: "/about" },
          ]),
        ],
      }}
    />
    <AboutContent />
  </main>;
}
