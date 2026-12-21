import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ProductCatalog } from "./product-catalog";
import { siteConfig } from "@/site.config";
import productData from "@/data/product-singles.json";
import type { ProductSingle } from "./product-single-types";
import { JsonLd } from "@/components/seo/json-ld";
import {
  SITE_WEBSITE_ID,
  absoluteUrl,
  buildBreadcrumbList,
} from "@/lib/structured-data";

const allProducts = productData as ProductSingle[];

export const metadata: Metadata = {
  title: "SF6 Gas Products, Analyzers & Handling Systems",
  description:
    "Browse SF6 gas recovery units, analyzers, treatment systems, leak detectors, room monitors, mobile workstations, filling kits and universal adapters.",
  keywords: [
    "SF6 gas products",
    "SF6 gas recovery",
    "SF6 gas analyzer",
    "SF6 treatment system",
    "SF6 leak detector",
    "SF6 service cart",
    "SF6 filling kit",
  ],
  alternates: { canonical: `${siteConfig.site_domain}/products` },
  openGraph: {
    title: `SF6 Gas Products | ${siteConfig.site_name}`,
    description:
      "Professional SF6 gas recovery, analysis, treatment, monitoring and handling equipment.",
    url: `${siteConfig.site_domain}/products`,
    type: "website",
  },
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-[#f4f7fa]">
      <JsonLd
        id="products-schema"
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": `${siteConfig.site_domain}/products#webpage`,
              name: "SF6 Gas Products & Solutions",
              url: `${siteConfig.site_domain}/products`,
              isPartOf: { "@id": SITE_WEBSITE_ID },
              description:
                "SF6 gas recovery, analysis, treatment, leak detection, monitoring, workstations and filling equipment.",
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: allProducts.length,
                itemListElement: allProducts.map((product, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name: `${product.model} ${product.name}`,
                  url: absoluteUrl(`/products/${product.slug}`),
                })),
              },
            },
            buildBreadcrumbList([
              { name: "Home", path: "/" },
              { name: "Products", path: "/products" },
            ]),
          ],
        }}
      />
      <nav aria-label="Breadcrumb" className="border-b border-slate-200 bg-[#f0f4f8]">
        <ol className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2.5 text-xs text-slate-600 sm:px-8 sm:text-sm">
          <li>
            <Link href="/" className="hover:text-[#003a79]">
              Home
            </Link>
          </li>
          <li>/</li>
          <li className="font-semibold text-[#003a79]">Products</li>
        </ol>
      </nav>
      <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 text-sm text-slate-500">Loading products...</div>}>
        <ProductCatalog />
      </Suspense>
    </div>
  );
}
