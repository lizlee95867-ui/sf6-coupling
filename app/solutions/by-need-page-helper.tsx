import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_ORG_ID, buildBreadcrumbList } from "@/lib/structured-data";
import { getByNeedSolution, type ByNeedSlug } from "./by-need-data";
import { ByNeedSolutionView } from "./by-need-solution-view";

export function buildByNeedMetadata(slug: ByNeedSlug): Metadata {
  const solution = getByNeedSolution(slug);
  const pageUrl = `${siteConfig.site_domain}/solutions/${solution.slug}`;
  const ogImage = solution.integratedSolution.image || solution.bannerImage;

  return {
    title: solution.seo.title,
    description: solution.seo.description,
    keywords: [...solution.seo.keywords, siteConfig.brand.legalName],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "website",
      url: pageUrl,
      title: `${solution.seo.title} | ${siteConfig.site_name}`,
      description: solution.seo.description,
      images: [
        {
          url: ogImage,
          width: solution.integratedSolution.imageWidth || 1920,
          height: solution.integratedSolution.imageHeight || 663,
          alt: solution.heroTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${solution.heroTitle} | ${siteConfig.site_name}`,
      description: solution.heroDescription,
      images: [ogImage],
    },
  };
}

export function ByNeedSolutionPage({ slug }: { slug: ByNeedSlug }) {
  const solution = getByNeedSolution(slug);
  const pageUrl = `${siteConfig.site_domain}/solutions/${solution.slug}`;
  const primaryImage = solution.integratedSolution.image || solution.bannerImage;

  return (
    <>
      <JsonLd
        id={`solution-schema-${solution.slug}`}
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `${pageUrl}#service`,
              name: solution.heroTitle,
              description: solution.heroDescription,
              url: pageUrl,
              image: `${siteConfig.site_domain}${primaryImage}`,
              provider: { "@id": SITE_ORG_ID },
              areaServed: "Worldwide",
              serviceType: solution.applySection.items.map((item) => item.title),
            },
            buildBreadcrumbList([
              { name: "Home", path: "/" },
              { name: "Solutions", path: "/solutions" },
              { name: solution.heroTitle, path: `/solutions/${solution.slug}` },
            ]),
            ...(solution.faqs.length > 0
              ? [
                  {
                    "@type": "FAQPage",
                    "@id": `${pageUrl}#faq`,
                    mainEntity: solution.faqs.map((faq) => ({
                      "@type": "Question",
                      name: faq.question,
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: faq.answer,
                      },
                    })),
                  },
                ]
              : []),
          ],
        }}
      />
      <ByNeedSolutionView solution={solution} />
    </>
  );
}
