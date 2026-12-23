"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ShoppingCart, Menu, X } from "lucide-react";
import { useQuoteCart } from "@/components/catalog/quote-cart-context";
import { CATEGORY_LIST, DN_SIZE_LIST } from "@/lib/catalog";

export function Nav() {
  const router = useRouter();
  const { totalCount, setIsOpen } = useQuoteCart();
  const [query, setQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/catalog?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/catalog");
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 lg:flex-nowrap lg:px-5">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded border border-gray-200 p-1.5 text-gray-700 hover:bg-gray-100 lg:hidden"
            aria-label="Toggle catalog menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
          <Link href="/" className="flex items-center gap-2.5 leading-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="SF6 Couplings Logo"
              data-no-hover-name="true"
              className="h-8 w-auto shrink-0 object-contain"
            />
            <div>
              <span className="block text-[20px] font-black tracking-tight text-gray-900">
                SF6 Couplings
              </span>
              <span className="mt-0.5 block text-[11px] font-medium text-gray-500">
                SF6 Gas Handling &amp; GIS Fittings
              </span>
            </div>
          </Link>
        </div>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="order-3 flex w-full items-stretch lg:order-2 lg:mx-6 lg:max-w-[560px] lg:flex-1"
        >
          <input
            id="header-catalog-search"
            name="q"
            type="search"
            aria-label="Search catalog"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by part #, thread (M16×2, G1/2), DN8/DN20, or OEM brand"
            className="w-full rounded-l border border-r-0 border-gray-300 bg-white px-3 py-1.5 text-[13px] text-gray-900 placeholder:text-gray-400 focus:border-[#006837] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-r bg-[#006837] px-4 py-1.5 text-[13px] font-semibold text-white transition hover:bg-[#00522b]"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search</span>
          </button>
        </form>

        {/* Utility Links + Quote Cart */}
        <nav className="order-2 flex items-center gap-4 lg:order-3 lg:gap-5">
          <Link
            href="/know-how"
            className="hidden text-[13px] font-medium text-gray-700 transition hover:text-[#006837] sm:inline"
          >
            Know-How
          </Link>
          <Link
            href="/match-by-photo"
            className="hidden text-[13px] font-medium text-gray-700 transition hover:text-[#006837] sm:inline"
          >
            Match by Photo
          </Link>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-1.5 rounded bg-[#006837] px-3.5 py-1.5 text-[13px] font-semibold text-white transition hover:bg-[#00522b]"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            <span>Quote Cart ({totalCount})</span>
          </button>
        </nav>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-gray-200 bg-[#f5f6f7] px-4 py-4 lg:hidden">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-[12px] font-bold tracking-tight text-gray-800">
                Product Categories
              </p>
              <ul className="space-y-1.5">
                {CATEGORY_LIST.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/catalog?category=${cat.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-[13px] text-[#006837] hover:underline"
                    >
                      {cat.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-2 text-[12px] font-bold tracking-tight text-gray-800">
                By Nominal Size
              </p>
              <ul className="space-y-1.5">
                {DN_SIZE_LIST.map((d) => (
                  <li key={d.slug}>
                    <Link
                      href={`/catalog?dn=${encodeURIComponent(d.slug)}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-[13px] text-[#006837] hover:underline"
                    >
                      {d.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
