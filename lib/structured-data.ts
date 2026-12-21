import { siteConfig } from "@/site.config";
import type { ProductSingle } from "@/app/products/product-single-types";

export const SITE_ORG_ID = `${siteConfig.site_domain}/#organization`;
export const SITE_WEBSITE_ID = `${siteConfig.site_domain}/#website`;

export type BreadcrumbEntry = {
  name: string;
  path: string;
};

export function absoluteUrl(path: string): string {
  if (!path || path === "/") return siteConfig.site_domain;
  if (/^https?:\/\//i.test(path)) return path;
  return `${siteConfig.site_domain}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildBreadcrumbList(items: BreadcrumbEntry[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: absoluteUrl(entry.path),
    })),
  };
}

export function buildGlobalGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": SITE_ORG_ID,
        name: siteConfig.brand.legalName,
        alternateName: siteConfig.site_name,
        url: siteConfig.site_domain,
        logo: {
          "@type": "ImageObject",
          url: siteConfig.brand.logoUrl,
          width: 228,
          height: 180,
        },
        description: siteConfig.footer.summary,
        foundingDate: "1997",
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.phone,
        areaServed: "Worldwide",
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: siteConfig.contact.phone,
            email: siteConfig.contact.email,
            contactType: "sales",
            areaServed: "Worldwide",
            availableLanguage: ["English", "Chinese"],
          },
          {
            "@type": "ContactPoint",
            telephone: siteConfig.contact.phone,
            email: siteConfig.contact.email,
            contactType: "technical support",
            areaServed: "Worldwide",
            availableLanguage: ["English", "Chinese"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": SITE_WEBSITE_ID,
        url: siteConfig.site_domain,
        name: siteConfig.site_name,
        description: siteConfig.site_description,
        inLanguage: "en",
        publisher: { "@id": SITE_ORG_ID },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${siteConfig.site_domain}/products?search={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function getCategoryPath(category: string): string {
  if (category === "SF6 Recovery") return "/products/sf6-recovery";
  if (category === "SF6 Treatment") return "/products/sf6-treatment";
  const slug = category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `/products?category=${slug}`;
}

export function buildProductGraph(product: ProductSingle) {
  const url = absoluteUrl(`/products/${product.slug}`);
  const categoryPath = getCategoryPath(product.category);

  const additionalProperty = product.specifications
    .filter((pair) => pair.length >= 2 && pair[0] && pair[1])
    .map(([value, name]) => ({
      "@type": "PropertyValue",
      name,
      value,
    }));

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Product",
      "@id": `${url}#product`,
      name: `${product.model} ${product.name}`,
      model: product.model,
      sku: product.model,
      mpn: product.model,
      category: product.category,
      description: product.description,
      image: product.images.map((img) => absoluteUrl(img)),
      url,
      brand: {
        "@type": "Brand",
        name: siteConfig.site_name,
      },
      manufacturer: { "@id": SITE_ORG_ID },
      ...(additionalProperty.length > 0 ? { additionalProperty } : {}),
      offers: {
        "@type": "Offer",
        url,
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        priceCurrency: "USD",
        seller: { "@id": SITE_ORG_ID },
      },
    },
    buildBreadcrumbList([
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: product.category, path: categoryPath },
      { name: `${product.model} ${product.name}`, path: `/products/${product.slug}` },
    ]),
  ];

  if (product.faq && product.faq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: product.faq.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function buildArticleGraph(params: {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  wordCount?: number;
  authorName?: string;
  category?: { id: number; name: string };
  tags?: string[];
  imageUrl?: string;
}) {
  const url = absoluteUrl(`/posts/${params.slug}`);
  const breadcrumbs: BreadcrumbEntry[] = [
    { name: "Home", path: "/" },
    { name: "Knowledge", path: "/posts" },
  ];
  if (params.category) {
    breadcrumbs.push({
      name: params.category.name,
      path: `/posts?category=${params.category.id}`,
    });
  }
  breadcrumbs.push({ name: params.title, path: `/posts/${params.slug}` });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: params.title,
        description: params.description,
        datePublished: params.datePublished,
        dateModified: params.dateModified,
        inLanguage: "en",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": url,
        },
        url,
        isPartOf: { "@id": SITE_WEBSITE_ID },
        ...(params.wordCount ? { wordCount: params.wordCount } : {}),
        ...(params.category ? { articleSection: params.category.name } : {}),
        ...(params.tags && params.tags.length > 0
          ? { keywords: params.tags.join(", ") }
          : {}),
        author: params.authorName
          ? {
              "@type": "Person",
              name: params.authorName,
            }
          : { "@id": SITE_ORG_ID },
        publisher: { "@id": SITE_ORG_ID },
        image: params.imageUrl
          ? [params.imageUrl]
          : [absoluteUrl("/opengraph-image.jpeg")],
      },
      buildBreadcrumbList(breadcrumbs),
    ],
  };
}
