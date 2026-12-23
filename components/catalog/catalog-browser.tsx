"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LayoutGrid, Table as TableIcon, Plus, FileText, X } from "lucide-react";
import type { CatalogProduct } from "@/lib/catalog";
import { getCategoryLabel } from "@/lib/catalog";
import { useQuoteCart } from "@/components/catalog/quote-cart-context";

type CatalogBrowserProps = {
  products: CatalogProduct[];
  filters: {
    q?: string;
    category?: string;
    brand?: string;
    dn?: string;
    hasCad?: boolean;
  };
};

export function CatalogBrowser({ products, filters }: CatalogBrowserProps) {
  const [view, setView] = useState<"grid" | "table">("grid");
  const { addItem } = useQuoteCart();

  const activeFilters: { label: string; clearHref: string }[] = [];
  if (filters.category) {
    activeFilters.push({
      label: `Category: ${getCategoryLabel(filters.category)}`,
      clearHref: "/catalog",
    });
  }
  if (filters.brand) {
    activeFilters.push({
      label: `OEM: ${filters.brand}`,
      clearHref: "/catalog",
    });
  }
  if (filters.dn) {
    activeFilters.push({
      label: `Size: ${filters.dn}`,
      clearHref: "/catalog",
    });
  }
  if (filters.hasCad) {
    activeFilters.push({
      label: "Has Engineering / CAD Drawing",
      clearHref: "/catalog",
    });
  }
  if (filters.q) {
    activeFilters.push({
      label: `Search: "${filters.q}"`,
      clearHref: "/catalog",
    });
  }

  return (
    <div className="min-w-0 flex-1 px-5 py-5 lg:px-7 lg:py-6">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3.5">
        <div>
          <div className="flex items-center gap-2 text-[11.5px] text-gray-500">
            <Link href="/" className="text-[#006837] hover:underline">
              Home
            </Link>
            <span>/</span>
            <span>Catalog</span>
            {filters.category && (
              <>
                <span>/</span>
                <span className="font-medium text-gray-700">
                  {getCategoryLabel(filters.category)}
                </span>
              </>
            )}
          </div>
          <h1 className="mt-1 text-[18px] font-bold tracking-tight text-[#006837]">
            {filters.category
              ? getCategoryLabel(filters.category)
              : filters.brand
                ? `${filters.brand} Compatible Components`
                : filters.dn
                  ? `${filters.dn} SF6 Components`
                  : filters.hasCad
                    ? "Parts with Engineering & Dimension Drawings"
                    : filters.q
                      ? `Search Results for "${filters.q}"`
                      : "All SF6 Couplings, Adapters & Fittings"}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[12px] font-medium text-gray-600">
            {products.length} {products.length === 1 ? "part" : "parts"} found
          </span>
          <div className="inline-flex rounded border border-gray-300 bg-white p-0.5">
            <button
              type="button"
              onClick={() => setView("grid")}
              className={`inline-flex items-center gap-1 rounded-sm px-2.5 py-1 text-[11.5px] font-semibold transition ${
                view === "grid"
                  ? "bg-[#006837] text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => setView("table")}
              className={`inline-flex items-center gap-1 rounded-sm px-2.5 py-1 text-[11.5px] font-semibold transition ${
                view === "table"
                  ? "bg-[#006837] text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <TableIcon className="h-3.5 w-3.5" />
              Spec Table
            </button>
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeFilters.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {activeFilters.map((f) => (
            <Link
              key={f.label}
              href={f.clearHref}
              className="inline-flex items-center gap-1 rounded bg-[#eef6f1] px-2.5 py-1 text-[11.5px] font-medium text-[#006837] hover:bg-[#dcf0e4]"
            >
              <span>{f.label}</span>
              <X className="h-3 w-3" />
            </Link>
          ))}
          <Link
            href="/catalog"
            className="text-[11.5px] font-medium text-gray-500 hover:text-[#006837] hover:underline"
          >
            Clear all
          </Link>
        </div>
      )}

      {/* Results */}
      {products.length === 0 ? (
        <div className="mt-8 rounded border border-gray-200 bg-[#f8f9fa] p-10 text-center">
          <p className="text-sm font-semibold text-gray-800">
            No matching parts found in our standard catalog.
          </p>
          <p className="mt-1 text-xs text-gray-600">
            Need a custom thread or switchgear port adapter? Upload a photo with
            caliper dimensions for technical matching.
          </p>
          <div className="mt-4 flex justify-center gap-3">
            <Link
              href="/catalog"
              className="rounded border border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
            >
              View All 79 Parts
            </Link>
            <Link
              href="/match-by-photo"
              className="rounded bg-[#006837] px-4 py-2 text-xs font-semibold text-white hover:bg-[#00522b]"
            >
              Upload Photo to Match
            </Link>
          </div>
        </div>
      ) : view === "grid" ? (
        <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
          {products.map((product) => (
            <div
              key={product.slug}
              className="group flex flex-col rounded-[2px] border border-gray-200 bg-white transition hover:border-[#006837] hover:shadow-sm"
            >
              <Link
                href={`/products/${product.slug}`}
                data-image-name={`${product.name} (${product.modelNo})`}
                className="relative flex h-[130px] items-center justify-center border-b border-gray-100 bg-white p-2.5"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.primaryImage}
                  alt={`${product.modelNo} ${product.name}`}
                  data-image-name={`${product.name} (${product.modelNo})`}
                  loading="lazy"
                  className="max-h-[100px] max-w-[85%] object-contain transition duration-200 group-hover:scale-105"
                />
                {product.hasCad && (
                  <span
                    title="Engineering Dimension Drawing Available"
                    className="absolute right-2 top-2 inline-flex items-center gap-0.5 rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-semibold text-gray-600"
                  >
                    <FileText className="h-2.5 w-2.5 text-[#006837]" />
                    CAD
                  </span>
                )}
              </Link>
              <div className="flex flex-1 flex-col p-3">
                <div className="flex items-center justify-between gap-1">
                  <Link
                    href={`/products/${product.slug}`}
                    className="font-mono text-[12px] font-bold text-[#006837] hover:underline"
                  >
                    {product.modelNo}
                  </Link>
                  <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-semibold text-gray-700">
                    {product.dnSize}
                  </span>
                </div>
                <Link
                  href={`/products/${product.slug}`}
                  className="mt-1 line-clamp-2 text-[12px] leading-snug text-gray-800 hover:text-[#006837]"
                >
                  {product.name}
                </Link>
                <div className="mt-2 flex flex-wrap gap-x-2 gap-y-0.5 text-[11px] text-gray-500">
                  <span>{product.material}</span>
                  <span>·</span>
                  <span>{product.pressure}</span>
                  {product.thread && (
                    <>
                      <span>·</span>
                      <span className="font-mono">{product.thread}</span>
                    </>
                  )}
                </div>
                <div className="mt-auto pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        slug: product.slug,
                        modelNo: product.modelNo,
                        name: product.name,
                        dnSize: product.dnSize,
                        image: product.primaryImage,
                      })
                    }
                    className="inline-flex w-full items-center justify-center gap-1 rounded-[2px] border border-[#006837] bg-white px-2.5 py-1.5 text-[11.5px] font-semibold text-[#006837] transition hover:bg-[#006837] hover:text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add to Quote
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto rounded-[2px] border border-gray-200">
          <table className="w-full border-collapse text-left text-[12px]">
            <thead>
              <tr className="border-b border-gray-200 bg-[#f4f5f6] text-[12px] font-bold text-gray-700">
                <th className="px-3 py-2.5">Image</th>
                <th className="px-3 py-2.5">Part #</th>
                <th className="px-3 py-2.5">Description</th>
                <th className="px-3 py-2.5">DN Size</th>
                <th className="px-3 py-2.5">Material</th>
                <th className="px-3 py-2.5">Pressure</th>
                <th className="px-3 py-2.5">Thread</th>
                <th className="px-3 py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {products.map((product) => (
                <tr key={product.slug} className="hover:bg-[#f9fbfa]">
                  <td className="px-3 py-2">
                    <Link href={`/products/${product.slug}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.primaryImage}
                        alt={product.modelNo}
                        data-image-name={`${product.name} (${product.modelNo})`}
                        className="h-10 w-10 rounded border border-gray-200 bg-white object-contain p-0.5"
                      />
                    </Link>
                  </td>
                  <td className="px-3 py-2 font-mono font-bold text-[#006837]">
                    <Link
                      href={`/products/${product.slug}`}
                      className="hover:underline"
                    >
                      {product.modelNo}
                    </Link>
                  </td>
                  <td className="max-w-xs px-3 py-2 text-gray-800">
                    <Link
                      href={`/products/${product.slug}`}
                      className="hover:text-[#006837] hover:underline"
                    >
                      {product.name}
                    </Link>
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 font-medium text-gray-700">
                    {product.dnSize}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 text-gray-600">
                    {product.material}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 text-gray-600">
                    {product.pressure}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 font-mono text-gray-600">
                    {product.thread || "—"}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          slug: product.slug,
                          modelNo: product.modelNo,
                          name: product.name,
                          dnSize: product.dnSize,
                          image: product.primaryImage,
                        })
                      }
                      className="inline-flex items-center gap-1 rounded bg-[#006837] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#00522b]"
                    >
                      <Plus className="h-3 w-3" />
                      Quote
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
