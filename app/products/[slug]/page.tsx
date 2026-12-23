import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CatalogSidebar } from "@/components/catalog/catalog-sidebar";
import { ProductDetailClient } from "@/components/catalog/product-detail-client";
import { catalogProducts, getProductBySlug } from "@/lib/catalog";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return catalogProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Part Not Found" };
  }
  return {
    title: `${product.modelNo} — ${product.name}`,
    description: `${product.modelNo} (${product.dnSize}, ${product.material}, ${product.pressure}) — ${product.name}. ${product.description.slice(0, 140)}`,
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const related = catalogProducts
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 6);

  return (
    <div className="mx-auto flex min-h-[calc(100vh-110px)] max-w-[1600px] bg-white">
      <CatalogSidebar activeCategory={product.category} activeDn={product.dnSize} />
      <ProductDetailClient product={product} related={related} />
    </div>
  );
}
