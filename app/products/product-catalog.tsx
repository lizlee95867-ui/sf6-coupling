"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, ChevronRight, Download, Grid2X2, List, ShieldCheck, X } from "lucide-react";
import productData from "@/data/product-singles.json";
import type { ProductSingle } from "./product-single-types";

type Category = { id: string; label: string; heading: string; products: ProductSingle[] };

const rawProducts = productData as ProductSingle[];

export const PRODUCT_CATEGORY_ORDER = [
  "SF6 Recovery",
  "SF6 Analysis",
  "SF6 Treatment",
  "SF6 Leakage & Monitoring",
  "SF6 Vacuuming",
  "SF6 Filling",
  "Kitting & Valves",
] as const;

const orderedAllProducts: ProductSingle[] = PRODUCT_CATEGORY_ORDER.flatMap((categoryName) =>
  rawProducts.filter((product) => product.category === categoryName)
);

const categoryTabs: Category[] = [
  {
    id: "all",
    label: "All Products",
    heading: "All SF6 Products",
    products: orderedAllProducts,
  },
  ...PRODUCT_CATEGORY_ORDER.map((label) => ({
    id: label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    label,
    heading: label,
    products: rawProducts.filter((product) => product.category === label),
  })),
];

function ProductCard({
  product,
  listView,
  eager = false,
}: {
  product: ProductSingle;
  listView: boolean;
  eager?: boolean;
}) {
  const href = `/products/${product.slug}`;
  const firstView = product.imageLabels?.[0];
  const imageLabel = firstView
    ? `${product.model} ${product.name} - ${firstView}`
    : `${product.model} ${product.name}`;

  return (
    <article
      className={`group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-sky-300 hover:shadow-lg ${
        listView ? "md:grid md:grid-cols-[260px_1fr]" : ""
      }`}
    >
      <Link
        href={href}
        className={`relative block overflow-hidden bg-[#f6f8fa] ${
          listView ? "min-h-64" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={product.images[0]}
          alt={imageLabel}
          data-image-name={imageLabel}
          width={800}
          height={600}
          loading={eager ? "eager" : "lazy"}
          sizes={listView ? "260px" : "(min-width:1024px) 34vw, 100vw"}
          className="h-full w-full object-contain p-3 transition duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-col p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-[#003a79]">
              {product.model}
            </span>
            <span className="text-[11px] font-bold text-[#00a6df]">{product.category}</span>
          </div>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[.1em] text-slate-500">
            {product.tag}
          </p>
          <h3 className="mt-2 text-xl font-bold leading-snug text-[#003a79]">
            <Link href={href} className="hover:underline">
              {product.name}
            </Link>
          </h3>
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
            {product.description}
          </p>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-y border-slate-100 py-4">
          {product.keySpecifications.map(([value, label]) => (
            <div key={`${value}-${label}`}>
              <p className="text-sm font-bold text-[#0b1b3d]">{value}</p>
              <p className="mt-0.5 text-[11px] leading-4 text-slate-500">{label}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          {product.cataloguePdf ? (
            <a
              href={product.cataloguePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#003a79] transition hover:text-[#00a6df] hover:underline"
            >
              <Download size={14} /> Catalogue
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <Download size={14} /> Specifications
            </span>
          )}
          <Link
            href={href}
            className="inline-flex items-center gap-2 rounded-full bg-[#003a79] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#002554]"
          >
            Details <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}

const CATEGORY_LANDING_ROUTES: Partial<Record<string, string>> = {
  "sf6-recovery": "/products/sf6-recovery",
  "sf6-treatment": "/products/sf6-treatment",
};

export function ProductCatalog() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") || "all";
  const searchQuery = (searchParams.get("search") || "").trim();

  const activeId = categoryTabs.some((tab) => tab.id === categoryParam)
    ? categoryParam
    : "all";
  const [listView, setListView] = useState(false);

  useEffect(() => {
    const landingRoute = CATEGORY_LANDING_ROUTES[categoryParam];
    if (landingRoute && !searchQuery) {
      router.replace(landingRoute);
    }
  }, [categoryParam, searchQuery, router]);

  const selectCategory = (nextId: string) => {
    const landingRoute = CATEGORY_LANDING_ROUTES[nextId];
    if (landingRoute && !searchQuery) {
      router.push(landingRoute);
      return;
    }
    const params = new URLSearchParams(searchParams.toString());
    if (nextId === "all") {
      params.delete("category");
    } else {
      params.set("category", nextId);
    }
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const active = categoryTabs.find((category) => category.id === activeId) ?? categoryTabs[0];

  const filteredProducts = useMemo(() => {
    if (!searchQuery) return active.products;
    const q = searchQuery.toLowerCase();
    return active.products.filter((product) =>
      `${product.model} ${product.name} ${product.category} ${product.tag} ${product.description}`
        .toLowerCase()
        .includes(q)
    );
  }, [active.products, searchQuery]);

  return (
    <>
      <section className="border-b border-slate-200 bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#00a6df]">
            SF6 Product Portfolio
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-[#0b1b3d] sm:text-4xl">
            SF6 Gas Products &amp; Solutions
          </h1>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">
            Professional instruments and systems for SF6 gas recovery, analysis, treatment, leakage monitoring, handling and controlled filling.
          </p>
        </div>
      </section>

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-8 lg:grid-cols-12 lg:gap-7 lg:py-10">
        {/* Mobile Horizontal Category Filter */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:hidden" role="tablist" aria-label="Product Categories">
          {categoryTabs.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeId === category.id}
              onClick={() => selectCategory(category.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-bold transition ${
                activeId === category.id
                  ? "border-[#003a79] bg-[#003a79] text-white shadow-xs"
                  : "border-slate-300 bg-white text-slate-800"
              }`}
            >
              <span>{category.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  activeId === category.id ? "bg-white/20 text-cyan-200" : "bg-slate-100 text-slate-500"
                }`}
              >
                {category.products.length}
              </span>
            </button>
          ))}
        </div>

        <aside
          aria-label="Product Categories"
          className="hidden h-fit overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm lg:sticky lg:top-36 lg:col-span-4 lg:block"
        >
          <div className="border-b border-slate-200 p-5">
            <h2 className="text-xl font-bold text-[#0b1b3d]">Products</h2>
            <p className="mt-1 text-xs font-medium text-slate-500">
              {orderedAllProducts.length} products in {PRODUCT_CATEGORY_ORDER.length} categories
            </p>
          </div>
          <div role="tablist" className="p-2">
            {categoryTabs.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeId === category.id}
                onClick={() => selectCategory(category.id)}
                className={`flex w-full items-center justify-between gap-3 rounded-lg px-4 py-3.5 text-left text-sm font-bold transition ${
                  activeId === category.id
                    ? "bg-[#003a79] text-white"
                    : "text-slate-800 hover:bg-slate-50 hover:text-[#003a79]"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span>{category.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      activeId === category.id
                        ? "bg-white/20 text-cyan-200"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {category.products.length}
                  </span>
                </span>
                <ChevronRight size={17} className="shrink-0" />
              </button>
            ))}
          </div>
          <div className="m-4 rounded-lg bg-[#eef6fc] p-5">
            <ShieldCheck className="text-[#003a79]" size={24} />
            <h3 className="mt-3 font-bold text-[#0b1b3d]">EPA &amp; IEC 62271-4 Compliance</h3>
            <p className="mt-2 text-xs leading-5 text-slate-600">
              Equipment designed for international leak detection thresholds and zero-emission gas recycling practices.
            </p>
          </div>
        </aside>

        <section className="lg:col-span-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#0b1b3d] sm:text-3xl">{active.heading}</h2>
              <p className="mt-1 text-sm text-slate-500">
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "Product" : "Products"}
                {searchQuery ? ` matching "${searchQuery}"` : ""}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {searchQuery && (
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:border-[#003a79] hover:text-[#003a79]"
                >
                  Clear Search <X size={13} />
                </Link>
              )}
              <div className="hidden rounded-lg border border-slate-200 bg-white p-1 sm:flex">
                <button
                  type="button"
                  aria-label="Grid View"
                  onClick={() => setListView(false)}
                  className={`rounded-md p-2 ${
                    !listView ? "bg-[#003a79] text-white" : "text-slate-500"
                  }`}
                >
                  <Grid2X2 size={18} />
                </button>
                <button
                  type="button"
                  aria-label="List View"
                  onClick={() => setListView(true)}
                  className={`rounded-md p-2 ${
                    listView ? "bg-[#003a79] text-white" : "text-slate-500"
                  }`}
                >
                  <List size={18} />
                </button>
              </div>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div
              role="tabpanel"
              aria-label={active.label}
              className={listView ? "grid gap-5" : "grid gap-5 md:grid-cols-2"}
            >
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  listView={listView}
                  eager={index < 2}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <p className="text-base font-bold text-[#0b1b3d]">
                {searchQuery
                  ? "No matching products found"
                  : `${active.label} products coming soon`}
              </p>
              <p className="mt-2 text-sm text-slate-500">
                {searchQuery
                  ? "Try another keyword or browse all SF6 products."
                  : "Contact our engineering team for custom specifications or browse all available SF6 equipment."}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-[#003a79] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#002554]"
                >
                  View All Products <ArrowRight size={14} />
                </Link>
                {!searchQuery && (
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-[#003a79] px-5 py-2.5 text-xs font-bold text-[#003a79] hover:bg-sky-50"
                  >
                    Contact Us
                  </Link>
                )}
              </div>
            </div>
          )}
        </section>
      </main>

      <section className="mt-8 bg-[#0b1b3d] px-4 py-12 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-cyan-300">
              Application Engineering
            </p>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">
              Need Specialized Advice on SF6 Gas Handling Systems?
            </h2>
            <p className="mt-3 max-w-3xl leading-7 text-slate-300">
              Talk to our engineers about substation compliance, customized recovery flow rates, workstation configuration or retrofit adapters.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-white px-6 py-3 text-sm font-bold text-[#003a79]"
            >
              Request Quote
            </Link>
            <Link
              href="#footer-inquiry"
              className="rounded-full border border-white/40 px-6 py-3 text-sm font-bold text-white"
            >
              Find Sales Support
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
