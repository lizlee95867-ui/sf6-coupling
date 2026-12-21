import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_WEBSITE_ID, buildBreadcrumbList } from "@/lib/structured-data";
import { specializedApplications, specializedBanner } from "./data";
import { SpecializedApplicationsView } from "./specialized-applications-view";

const canonicalUrl = `${siteConfig.site_domain}/solutions/specialized-applications`;

export const metadata: Metadata = {
  title: "Specialized Applications | SF6 Beyond Power T&D Industry",
  description:
    "Explore specialized SF6 gas applications beyond power transmission and distribution—including semiconductor etching, magnesium processing, particle accelerators, acoustic glass, ophthalmology and laboratory research.",
  alternates: { canonical: canonicalUrl },
  openGraph: {
    type: "website",
    title: `${specializedBanner.title} | ${siteConfig.site_name}`,
    description: specializedBanner.description,
    url: canonicalUrl,
    images: [
      {
        url: specializedBanner.image,
        width: specializedBanner.imageWidth,
        height: specializedBanner.imageHeight,
        alt: specializedBanner.imageAlt,
      },
    ],
  },
};

export default function SpecializedApplicationsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        name: specializedBanner.title,
        description: specializedBanner.description,
        url: canonicalUrl,
        isPartOf: { "@id": SITE_WEBSITE_ID },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: specializedApplications
            .filter((item) => !item.isInquiryCta)
            .map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.rightTitle,
              description: item.rightDescription,
            })),
        },
      },
      buildBreadcrumbList([
        { name: "Home", path: "/" },
        { name: "Solutions", path: "/solutions" },
        { name: specializedBanner.navTitle, path: "/solutions/specialized-applications" },
      ]),
    ],
  };

  return (
    <main>
      <JsonLd id="specialized-applications-schema" data={schema} />
      <SpecializedApplicationsView />
    </main>
  );
}
