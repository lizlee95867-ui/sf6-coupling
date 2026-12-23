"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingCart, Ruler, FileText } from "lucide-react";
import type { CatalogProduct } from "@/lib/catalog";
import { getCategoryLabel } from "@/lib/catalog";
import { useQuoteCart } from "@/components/catalog/quote-cart-context";

export function ProductDetailClient({
  product,
  related,
}: {
  product: CatalogProduct;
  related: CatalogProduct[];
}) {
  const { addItem } = useQuoteCart();
  const [activeTab, setActiveTab] = useState<"photo" | "drawing">("photo");
  const [activeImage, setActiveImage] = useState(product.primaryImage);
  const [qty, setQty] = useState(1);

  return (
    <div className="min-w-0 flex-1 px-5 py-5 lg:px-7 lg:py-6">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-1.5 text-[12px] text-gray-500">
        <Link href="/" className="text-[#006837] hover:underline">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/catalog?category=${product.category}`}
          className="text-[#006837] hover:underline"
        >
          {getCategoryLabel(product.category)}
        </Link>
        <span>/</span>
        <span className="font-mono font-semibold text-gray-800">
          {product.modelNo}
        </span>
      </nav>

      {/* Main Split */}
      <div className="mt-4 grid gap-6 lg:grid-cols-12">
        {/* Left: Product Photo + Engineering Dimension Drawing */}
        <div className="lg:col-span-4">
          <div className="mb-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setActiveTab("photo");
                setActiveImage(product.primaryImage);
              }}
              className={`rounded-[2px] border px-3 py-1 text-[12px] font-semibold transition ${
                activeTab === "photo"
                  ? "border-[#006837] bg-[#006837] text-white"
                  : "border-gray-300 bg-white text-gray-700 hover:border-[#006837]"
              }`}
            >
              Product Photo
            </button>
            {product.dimensionImage && (
              <button
                type="button"
                onClick={() => {
                  setActiveTab("drawing");
                  setActiveImage(product.dimensionImage);
                }}
                className={`inline-flex items-center gap-1.5 rounded-[2px] border px-3 py-1 text-[12px] font-semibold transition ${
                  activeTab === "drawing"
                    ? "border-[#006837] bg-[#006837] text-white"
                    : "border-gray-300 bg-white text-gray-700 hover:border-[#006837]"
                }`}
              >
                <Ruler className="h-3.5 w-3.5" />
                Dimension Drawing (CAD)
              </button>
            )}
          </div>

          <div
            data-image-name={`${product.name} (${product.modelNo})`}
            className="flex h-[260px] max-w-[340px] items-center justify-center overflow-hidden rounded-[2px] border border-gray-200 bg-white p-4 sm:h-[290px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeImage}
              alt={`${product.modelNo} ${product.name}`}
              data-image-name={
                activeTab === "drawing"
                  ? `${product.name} (${product.modelNo}) — Dimension Drawing`
                  : `${product.name} (${product.modelNo})`
              }
              className="max-h-[220px] max-w-[88%] object-contain"
            />
          </div>

          {/* Thumbnails */}
          {(product.galleryImages.length > 1 || product.dimensionImage) && (
            <div className="mt-3 flex flex-wrap gap-2">
              {product.galleryImages.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => {
                    setActiveTab("photo");
                    setActiveImage(img);
                  }}
                  className={`h-14 w-14 overflow-hidden rounded-[2px] border bg-white p-1 ${
                    activeImage === img
                      ? "border-[#006837] ring-1 ring-[#006837]"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt={`${product.modelNo} view ${i + 1}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
              {product.dimensionImage && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("drawing");
                    setActiveImage(product.dimensionImage);
                  }}
                  className={`relative h-14 w-14 overflow-hidden rounded-[2px] border bg-white p-1 ${
                    activeImage === product.dimensionImage
                      ? "border-[#006837] ring-1 ring-[#006837]"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                  title="Engineering Dimension Drawing"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.dimensionImage}
                    alt={`${product.modelNo} dimensions`}
                    className="h-full w-full object-contain"
                  />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right: Specs + Order/Quote Box */}
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#eef6f1] px-2 py-0.5 font-mono text-[12px] font-bold text-[#006837]">
              Part # {product.modelNo}
            </span>
            <span className="rounded bg-gray-100 px-2 py-0.5 text-[11.5px] font-semibold text-gray-700">
              {product.dnSize}
            </span>
            <span className="rounded bg-gray-100 px-2 py-0.5 text-[11.5px] font-semibold text-gray-700">
              {product.pressure}
            </span>
            <span className="rounded bg-gray-100 px-2 py-0.5 text-[11.5px] font-semibold text-gray-700">
              {product.material}
            </span>
          </div>

          <h1 className="mt-2 text-[22px] font-bold leading-snug text-gray-900">
            {product.name}
          </h1>
          <p className="mt-0.5 text-[13px] font-medium text-gray-500">
            {product.title}
          </p>

          {/* Quote Action Box */}
          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-[2px] border border-gray-200 bg-[#f7f8f9] p-4">
            <div>
              <label
                htmlFor="product-qty"
                className="block text-[11.5px] font-bold text-gray-600"
              >
                Qty
              </label>
              <input
                id="product-qty"
                name="quantity"
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                className="mt-1 w-20 rounded-[2px] border border-gray-300 bg-white px-2.5 py-1.5 text-center text-[13px] font-semibold"
              />
            </div>
            <div className="flex-1 pt-4 sm:pt-4">
              <button
                type="button"
                onClick={() =>
                  addItem(
                    {
                      slug: product.slug,
                      modelNo: product.modelNo,
                      name: product.name,
                      dnSize: product.dnSize,
                      image: product.primaryImage,
                    },
                    qty
                  )
                }
                className="inline-flex items-center gap-2 rounded-[3px] bg-[#006837] px-5 py-2 text-[13px] font-semibold text-white transition hover:bg-[#00522b]"
              >
                <ShoppingCart className="h-4 w-4" />
                Add to Quote Cart
              </button>
            </div>
          </div>

          {/* Description */}
          {product.description && (
            <div className="mt-5">
              <h2 className="text-[13px] font-bold text-gray-800">
                Engineering Overview
              </h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-gray-700">
                {product.description}
              </p>
            </div>
          )}

          {/* Technical Specifications Table */}
          <div className="mt-5">
            <h2 className="mb-2 flex items-center gap-1.5 text-[13px] font-bold text-gray-800">
              <FileText className="h-3.5 w-3.5 text-[#006837]" />
              Technical Specifications
            </h2>
            <div className="overflow-hidden rounded-[2px] border border-gray-200">
              <table className="w-full border-collapse text-[12.5px]">
                <tbody className="divide-y divide-gray-200">
                  <tr className="bg-[#f9fafb]">
                    <td className="w-1/2 px-3 py-2 font-semibold text-gray-700">
                      Model / Part Number
                    </td>
                    <td className="px-3 py-2 font-mono font-semibold text-gray-900">
                      {product.modelNo}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold text-gray-700">
                      Nominal Size
                    </td>
                    <td className="px-3 py-2 text-gray-900">{product.dnSize}</td>
                  </tr>
                  <tr className="bg-[#f9fafb]">
                    <td className="px-3 py-2 font-semibold text-gray-700">
                      Material
                    </td>
                    <td className="px-3 py-2 text-gray-900">
                      {product.material}
                    </td>
                  </tr>
                  {product.specs.map((spec, idx) => (
                    <tr
                      key={`${spec.label}-${idx}`}
                      className={idx % 2 === 1 ? "bg-[#f9fafb]" : "bg-white"}
                    >
                      <td className="px-3 py-2 font-semibold text-gray-700">
                        {spec.label}
                      </td>
                      <td className="px-3 py-2 text-gray-900">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-10 border-t border-gray-200 pt-6">
          <h2 className="mb-3 text-[14px] font-bold text-[#006837]">
            Related {getCategoryLabel(product.category)}
          </h2>
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="group flex flex-col"
              >
                <div
                  data-image-name={`${item.name} (${item.modelNo})`}
                  className="flex h-[112px] items-center justify-center rounded-[2px] border border-gray-200 bg-white p-2 transition group-hover:border-[#006837]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.primaryImage}
                    alt={item.modelNo}
                    data-image-name={`${item.name} (${item.modelNo})`}
                    className="max-h-[86px] max-w-[85%] object-contain"
                  />
                </div>
                <span className="mt-1.5 font-mono text-[11.5px] font-bold text-[#006837] group-hover:underline">
                  {item.modelNo}
                </span>
                <span className="line-clamp-2 text-[11.5px] text-gray-700">
                  {item.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
