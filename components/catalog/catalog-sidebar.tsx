import React from "react";
import Link from "next/link";
import { CATEGORY_LIST, DN_SIZE_LIST } from "@/lib/catalog";

type CatalogSidebarProps = {
  activeCategory?: string;
  activeBrand?: string;
  activeDn?: string;
};

export function CatalogSidebar({
  activeCategory,
  activeDn,
}: CatalogSidebarProps) {
  return (
    <aside className="hidden w-[220px] shrink-0 border-r border-gray-200 bg-[#f4f5f6] px-4 py-5 lg:block">
      <div className="space-y-5">
        {/* Product Categories */}
        <div>
          <h2 className="mb-2 text-[12px] font-bold tracking-tight text-gray-900">
            Product Categories
          </h2>
          <ul className="space-y-1.5">
            {CATEGORY_LIST.map((cat) => {
              const isActive = activeCategory === cat.slug;
              return (
                <li key={cat.slug}>
                  <Link
                    href={`/catalog?category=${cat.slug}`}
                    className={`block text-[12.5px] leading-snug transition hover:underline ${
                      isActive
                        ? "font-bold text-[#004d28] underline"
                        : "font-medium text-[#006837]"
                    }`}
                  >
                    {cat.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/catalog"
                className="block pt-1 text-[12px] font-semibold text-gray-600 hover:text-[#006837] hover:underline"
              >
                All Products (79) →
              </Link>
            </li>
          </ul>
        </div>

        <hr className="border-gray-200" />

        {/* By Nominal Size */}
        <div>
          <h2 className="mb-2 text-[12px] font-bold tracking-tight text-gray-900">
            By Nominal Size
          </h2>
          <ul className="space-y-1.5">
            {DN_SIZE_LIST.map((dn) => {
              const isActive = activeDn?.toLowerCase() === dn.slug.toLowerCase();
              return (
                <li key={dn.slug}>
                  <Link
                    href={`/catalog?dn=${encodeURIComponent(dn.slug)}`}
                    className={`block text-[12.5px] leading-snug transition hover:underline ${
                      isActive
                        ? "font-bold text-[#004d28] underline"
                        : "font-medium text-[#006837]"
                    }`}
                  >
                    {dn.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </aside>
  );
}
