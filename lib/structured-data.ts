import { siteConfig } from "@/site.config";
import type { CatalogProduct } from "@/lib/catalog";
import { getCategoryLabel } from "@/lib/catalog";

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
        },
        description: siteConfig.footer.summary,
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
            urlTemplate: `${siteConfig.site_domain}/catalog?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function buildProductGraph(product: CatalogProduct) {
  const url = absoluteUrl(`/products/${product.slug}`);
  const categoryLabel = getCategoryLabel(product.category);
  const images = Array.from(
    new Set([product.primaryImage, ...product.galleryImages].filter(Boolean))
  ).map((img) => absoluteUrl(img));

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Product",
      "@id": `${url}#product`,
      name: `${product.modelNo} ${product.name}`,
      model: product.modelNo,
      sku: product.modelNo,
      mpn: product.modelNo,
      category: categoryLabel,
      description: product.description,
      image: images,
      url,
      brand: {
        "@type": "Brand",
        name: siteConfig.site_name,
      },
      manufacturer: { "@id": SITE_ORG_ID },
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
      { name: "Catalog", path: "/catalog" },
      { name: categoryLabel, path: `/catalog?category=${product.category}` },
      { name: `${product.modelNo} ${product.name}`, path: `/products/${product.slug}` },
    ]),
  ];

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
    { name: "Know-How", path: "/know-how" },
    { name: params.title, path: `/posts/${params.slug}` },
  ];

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
