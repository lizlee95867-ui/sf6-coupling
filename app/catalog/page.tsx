import type { Metadata } from "next";
import { CatalogSidebar } from "@/components/catalog/catalog-sidebar";
import { CatalogBrowser } from "@/components/catalog/catalog-browser";
import { filterCatalogProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Product Catalog",
  description:
    "Browse 79 DILO-compatible SF6 self-sealing couplings, OEM switchgear adapters, CGA 590 / DIN 477 cylinder connections, ball valves, and adapter kits.",
};

type SearchParams = Promise<{
  q?: string;
  category?: string;
  brand?: string;
  dn?: string;
  hasCad?: string;
}>;

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const hasCad = sp.hasCad === "1" || sp.hasCad === "true";

  const products = filterCatalogProducts({
    q: sp.q,
    category: sp.category,
    brand: sp.brand,
    dn: sp.dn,
    hasCad,
  });

  return (
    <div className="mx-auto flex min-h-[calc(100vh-110px)] max-w-[1600px] bg-white">
      <CatalogSidebar
        activeCategory={sp.category}
        activeBrand={sp.brand}
        activeDn={sp.dn}
      />
      <CatalogBrowser
        products={products}
        filters={{
          q: sp.q,
          category: sp.category,
          brand: sp.brand,
          dn: sp.dn,
          hasCad,
        }}
      />
    </div>
  );
}
