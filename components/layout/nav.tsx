"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ChevronRight, Globe2, Menu, Search, X } from "lucide-react";
import Logo from "@/public/logo.png";
import { siteConfig } from "@/site.config";
import productData from "@/data/product-singles.json";
import type { ProductSingle } from "@/app/products/product-single-types";
import { solutionGroups } from "@/app/solutions/solutions-data";

const products = productData as ProductSingle[];
const categoryOrder = [
  "SF6 Recovery",
  "SF6 Analysis",
  "SF6 Treatment",
  "SF6 Leakage & Monitoring",
  "SF6 Vacuuming",
  "SF6 Filling",
  "Kitting & Valves",
];
const categoryLandingRoutes: Partial<Record<string, string>> = {
  "SF6 Recovery": "/products/sf6-recovery",
  "SF6 Treatment": "/products/sf6-treatment",
};
const categories = categoryOrder.map((name) => {
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return {
    id,
    name,
    href: categoryLandingRoutes[name],
    links: products
      .filter((product) => product.category === name)
      .map((product) => ({
        model: product.model,
        label: product.name,
        href: `/products/${product.slug}`,
      })),
  };
});

const productHref = (item: { href: string }) => item.href;

const navLinks = [
  ["Support & Service", "/support-service"],
  ["Company", "/about"],
  ["Knowledge", "/posts"],
];

type OpenMenu = "products" | "solutions" | null;

export function Nav({
  className = "",
  id,
}: {
  className?: string;
  children?: React.ReactNode;
  id?: string;
}) {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileL1, setMobileL1] = useState<"products" | "solutions" | null>(null);
  const [mobileL2, setMobileL2] = useState<string | null>(null);
  const [activeProductCategory, setActiveProductCategory] = useState(0);
  const [activeSolutionGroup, setActiveSolutionGroup] = useState(0);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  const toggleMenu = (menu: Exclude<OpenMenu, null>) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileL1(null);
    setMobileL2(null);
  };

  const toggleMobileL1 = (section: "products" | "solutions") => {
    setMobileL1((prev) => {
      const next = prev === section ? null : section;
      setMobileL2(null);
      return next;
    });
  };

  const toggleMobileL2 = (key: string) => {
    setMobileL2((prev) => (prev === key ? null : key));
  };

  return (
    <header
      ref={headerRef}
      id={id}
      onMouseLeave={() => setOpenMenu(null)}
      className={`sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-xs backdrop-blur-md ${className}`}
    >
      <div className="mx-auto hidden max-w-[1600px] items-center justify-end gap-6 px-6 pt-3 text-xs font-bold tracking-wide text-slate-700 md:flex">
        <Link href="/posts" className="transition-colors hover:text-[#003a79]">
          Blog
        </Link>
        <span className="flex items-center gap-1.5">
          <Globe2 size={15} className="text-[#003a79]" />
          Worldwide | EN <ChevronDown size={13} />
        </span>
      </div>
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-3 md:px-6">
        <div className="flex max-w-2xl flex-1 items-center gap-6 lg:gap-8">
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src={Logo}
              alt={`${siteConfig.site_name} logo`}
              data-no-hover-name="true"
              width={228}
              height={180}
              loading="eager"
              preload
              className="aspect-[228/180] h-11 w-[56px] object-contain sm:h-13 sm:w-[66px]"
            />
          </Link>
          <form action="/products" className="relative hidden w-full max-w-lg lg:block">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              name="search"
              type="search"
              autoComplete="off"
              aria-label="Search products"
              placeholder="Search SF6 products, models, or solutions..."
              className="w-full rounded-full border border-slate-300 py-2.5 pl-11 pr-4 text-sm font-medium text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#003a79] focus:ring-1 focus:ring-[#003a79]"
            />
          </form>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/products"
            className="rounded-full border border-[#003a79] px-6 py-2 text-sm font-bold text-[#003a79] transition-colors hover:bg-slate-50"
          >
            Product Center
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-[#003a79] px-6 py-2 text-sm font-bold text-white transition-colors hover:bg-[#002554]"
          >
            Contact Us
          </Link>
        </div>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-[#071b3d] md:hidden"
          onClick={() => {
            if (mobileOpen) {
              closeMobileMenu();
            } else {
              setMobileOpen(true);
            }
          }}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Desktop Navigation */}
      <div className="mx-auto hidden max-w-[1600px] px-6 pb-3 pt-1 md:block">
        <nav
          aria-label="Main navigation"
          className="flex items-center gap-8 text-[15px] font-bold tracking-tight leading-none text-[#071b3d]"
        >
          {/* Products: click text navigates directly to /products (All Products), hover or click chevron opens mega-menu */}
          <div
            className="flex items-center"
            onMouseEnter={() => setOpenMenu("products")}
          >
            <Link
              href="/products"
              onClick={() => setOpenMenu(null)}
              className={`flex h-9 items-center border-b-2 pr-1 font-bold leading-none transition-colors ${
                openMenu === "products"
                  ? "border-[#003a79] text-[#003a79]"
                  : "border-transparent hover:border-[#003a79] hover:text-[#003a79]"
              }`}
            >
              Products
            </Link>
            <button
              type="button"
              onClick={() => toggleMenu("products")}
              aria-label="Toggle Products menu"
              aria-expanded={openMenu === "products"}
              className="flex h-9 items-center px-0.5 text-slate-500 transition-colors hover:text-[#003a79]"
            >
              <ChevronDown
                size={15}
                className={`shrink-0 transition-transform ${
                  openMenu === "products" ? "rotate-180 text-[#003a79]" : ""
                }`}
              />
            </button>
          </div>

          {/* Solutions: click text navigates directly to /solutions, hover or click chevron opens mega-menu */}
          <div
            className="flex items-center"
            onMouseEnter={() => setOpenMenu("solutions")}
          >
            <Link
              href="/solutions"
              onClick={() => setOpenMenu(null)}
              className={`flex h-9 items-center border-b-2 pr-1 font-bold leading-none transition-colors ${
                openMenu === "solutions"
                  ? "border-[#003a79] text-[#003a79]"
                  : "border-transparent hover:border-[#003a79] hover:text-[#003a79]"
              }`}
            >
              Solutions
            </Link>
            <button
              type="button"
              onClick={() => toggleMenu("solutions")}
              aria-label="Toggle Solutions menu"
              aria-expanded={openMenu === "solutions"}
              className="flex h-9 items-center px-0.5 text-slate-500 transition-colors hover:text-[#003a79]"
            >
              <ChevronDown
                size={15}
                className={`shrink-0 transition-transform ${
                  openMenu === "solutions" ? "rotate-180 text-[#003a79]" : ""
                }`}
              />
            </button>
          </div>

          {navLinks.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              onMouseEnter={() => setOpenMenu(null)}
              onClick={() => setOpenMenu(null)}
              className="flex h-9 items-center border-b-2 border-transparent font-bold leading-none transition-colors hover:border-[#003a79] hover:text-[#003a79]"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Desktop Products Mega Menu */}
      {openMenu === "products" && (
        <div className="absolute left-0 top-full w-full border-t border-slate-200 bg-white shadow-2xl">
          <div className="mx-auto flex max-h-[72vh] max-w-[1600px] gap-8 overflow-y-auto px-6 py-8">
            <aside className="w-80 shrink-0 border-r border-slate-200 pr-6">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#0b1b3d]">Products</h2>
                <Link
                  href="/products"
                  onClick={() => setOpenMenu(null)}
                  className="text-xs font-bold text-[#003a79] hover:text-[#00a6df]"
                >
                  All ({products.length}) →
                </Link>
              </div>
              <div className="space-y-1">
                {categories.map((category, index) =>
                  category.href ? (
                    <Link
                      key={category.name}
                      href={category.href}
                      onMouseEnter={() => setActiveProductCategory(index)}
                      onClick={() => setOpenMenu(null)}
                      className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left text-sm font-bold transition-colors ${
                        activeProductCategory === index
                          ? "border-sky-400 bg-sky-50 text-[#003a79]"
                          : "border-transparent text-slate-800 hover:bg-slate-50"
                      }`}
                    >
                      {category.name}
                      <ChevronRight size={16} />
                    </Link>
                  ) : (
                    <button
                      key={category.name}
                      type="button"
                      onMouseEnter={() => setActiveProductCategory(index)}
                      onClick={() => setActiveProductCategory(index)}
                      className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left text-sm font-bold transition-colors ${
                        activeProductCategory === index
                          ? "border-sky-400 bg-sky-50 text-[#003a79]"
                          : "border-transparent text-slate-800 hover:bg-slate-50"
                      }`}
                    >
                      {category.name}
                      <ChevronRight size={16} />
                    </button>
                  )
                )}
              </div>
            </aside>
            <div className="flex-1">
              <div className="mb-5 flex items-end justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[.16em] text-[#00a6df]">
                    Product Category
                  </p>
                  <h3 className="mt-1 text-2xl font-bold text-[#0b1b3d]">
                    {categories[activeProductCategory].href ? (
                      <Link
                        href={categories[activeProductCategory].href}
                        onClick={() => setOpenMenu(null)}
                        className="transition hover:text-[#003a79] hover:underline"
                      >
                        {categories[activeProductCategory].name}
                      </Link>
                    ) : (
                      categories[activeProductCategory].name
                    )}
                  </h3>
                </div>
                <Link
                  href={
                    categories[activeProductCategory].href ??
                    `/products?category=${categories[activeProductCategory].id}`
                  }
                  onClick={() => setOpenMenu(null)}
                  className="text-sm font-bold text-[#003a79] hover:text-[#00a6df]"
                >
                  {categories[activeProductCategory].links.length}{" "}
                  {categories[activeProductCategory].links.length === 1
                    ? "Product"
                    : "Products"}{" "}
                  →
                </Link>
              </div>
              {categories[activeProductCategory].links.length > 0 ? (
                <div className="grid grid-cols-2 gap-4">
                  {categories[activeProductCategory].links.map((item) => (
                    <Link
                      href={productHref(item)}
                      key={`${item.model}-${item.label}`}
                      onClick={() => setOpenMenu(null)}
                      className="group flex min-h-24 items-center justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-[#003a79] hover:shadow-sm"
                    >
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-[#00a6df]">
                          {item.model}
                        </p>
                        <p className="mt-1.5 font-bold leading-snug text-[#0b1b3d] group-hover:text-[#003a79]">
                          {item.label}
                        </p>
                      </div>
                      <ChevronRight className="ml-4 shrink-0 text-slate-400 group-hover:text-[#003a79]" />
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-6">
                  <p className="text-sm font-bold text-[#0b1b3d]">
                    {categories[activeProductCategory].name} equipment coming soon
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-slate-600">
                    Need dedicated {categories[activeProductCategory].name.toLowerCase()} solutions? Contact our engineers for specifications and custom configurations.
                  </p>
                  <Link
                    href="/contact"
                    onClick={() => setOpenMenu(null)}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#003a79] hover:text-[#00a6df]"
                  >
                    Contact Engineering Team
                    <ChevronRight size={14} />
                  </Link>
                </div>
              )}
              <Link
                href="/products"
                onClick={() => setOpenMenu(null)}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#003a79] hover:text-[#00a6df]"
              >
                View All Products
                <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Solutions Mega Menu */}
      {openMenu === "solutions" && (
        <div className="absolute left-0 top-full w-full border-t border-slate-200 bg-white shadow-2xl">
          <div className="mx-auto flex max-h-[72vh] max-w-[1600px] gap-8 overflow-y-auto px-6 py-8">
            <aside className="w-80 shrink-0 border-r border-slate-200 pr-6">
              <h2 className="mb-5 text-xl font-bold text-[#0b1b3d]">Solutions</h2>
              <div className="space-y-1">
                {solutionGroups.map((group, index) => (
                  <button
                    key={group.key}
                    type="button"
                    onMouseEnter={() => setActiveSolutionGroup(index)}
                    onClick={() => setActiveSolutionGroup(index)}
                    className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left text-sm font-bold transition-colors ${
                      activeSolutionGroup === index
                        ? "border-sky-400 bg-sky-50 text-[#003a79]"
                        : "border-transparent text-slate-800 hover:bg-slate-50"
                    }`}
                  >
                    {group.name}
                    <ChevronRight size={16} />
                  </button>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-[#f4f7fa] p-4 text-xs leading-5 text-slate-600">
                <p className="font-bold text-[#071b3d]">Need Application Guidance?</p>
                <p className="mt-1">
                  Compare integrated SF6 solutions for underground GIS, offshore wind, cold-climate grids, and smart cylinder storage.
                </p>
                <Link
                  href="/solutions"
                  onClick={() => setOpenMenu(null)}
                  className="mt-3 inline-flex items-center gap-1 font-bold text-[#003a79] hover:text-[#00a6df]"
                >
                  Explore All Solutions
                  <ChevronRight size={14} />
                </Link>
              </div>
            </aside>
            <div className="flex-1">
              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[.16em] text-[#00a6df]">
                    {solutionGroups[activeSolutionGroup].eyebrow}
                  </p>
                  <h3 className="mt-1 text-2xl font-bold text-[#0b1b3d]">
                    {solutionGroups[activeSolutionGroup].name}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                    {solutionGroups[activeSolutionGroup].description}
                  </p>
                </div>
                <span className="shrink-0 text-sm font-semibold text-slate-500">
                  {solutionGroups[activeSolutionGroup].items.length} Solutions
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {solutionGroups[activeSolutionGroup].items.map((item) => (
                  <Link
                    href={item.href}
                    key={item.title}
                    onClick={() => setOpenMenu(null)}
                    className="group flex min-h-28 items-center justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-[#003a79] hover:shadow-sm"
                  >
                    <div className="pr-3">
                      <div className="flex items-center gap-2">
                        <p className="font-bold leading-snug text-[#0b1b3d] group-hover:text-[#003a79]">
                          {item.title}
                        </p>
                        {item.badge && (
                          <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#003a79]">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-xs leading-5 text-slate-600">
                        {item.subtitle}
                      </p>
                    </div>
                    <ChevronRight className="ml-2 shrink-0 text-slate-400 group-hover:text-[#003a79]" />
                  </Link>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-6">
                <Link
                  href="/solutions"
                  onClick={() => setOpenMenu(null)}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#003a79] hover:text-[#00a6df]"
                >
                  View All Solutions
                  <ChevronRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Collapsible 3-Level Drawer (Level 1 -> Level 2 -> Level 3) */}
      {mobileOpen && (
        <div className="max-h-[78vh] overflow-y-auto border-t bg-white p-5 md:hidden">
          <form action="/products" onSubmit={closeMobileMenu} className="relative mb-4">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              name="search"
              type="search"
              autoComplete="off"
              aria-label="Search products"
              placeholder="Search SF6 products or solutions..."
              className="w-full rounded-full border border-slate-300 py-3 pl-11 pr-4 text-sm font-medium outline-none focus:border-[#003a79]"
            />
          </form>

          <nav aria-label="Mobile navigation" className="divide-y divide-slate-100">
            {/* Level 1: Products */}
            <div className="py-1">
              <div className="flex items-center justify-between">
                <Link
                  href="/products"
                  onClick={closeMobileMenu}
                  className="flex-1 rounded-lg px-3 py-3 text-base font-bold text-[#071b3d] hover:text-[#003a79]"
                >
                  Products
                </Link>
                <button
                  type="button"
                  onClick={() => toggleMobileL1("products")}
                  aria-label="Expand Products categories"
                  aria-expanded={mobileL1 === "products"}
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-50 hover:text-[#003a79]"
                >
                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-200 ${
                      mobileL1 === "products" ? "rotate-180 text-[#003a79]" : ""
                    }`}
                  />
                </button>
              </div>

              {/* Level 2: Product Categories */}
              {mobileL1 === "products" && (
                <div className="mb-2 ml-3 space-y-1 border-l-2 border-sky-100 pl-3">
                  <Link
                    href="/products"
                    onClick={closeMobileMenu}
                    className="flex items-center justify-between rounded-lg bg-sky-50/70 px-3 py-2.5 text-sm font-bold text-[#003a79]"
                  >
                    <span>View All Products ({products.length})</span>
                    <ChevronRight size={15} />
                  </Link>

                  {categories.map((category) => {
                    const l2Key = `prod-${category.id}`;
                    const isL2Open = mobileL2 === l2Key;
                    return (
                      <div key={category.id}>
                        {category.href ? (
                          <div
                            className={`flex w-full items-center justify-between rounded-lg transition ${
                              isL2Open
                                ? "bg-slate-100 text-[#003a79]"
                                : "text-slate-800 hover:bg-slate-50"
                            }`}
                          >
                            <Link
                              href={category.href}
                              onClick={closeMobileMenu}
                              className="flex-1 px-3 py-2.5 text-left text-sm font-bold hover:text-[#003a79]"
                            >
                              {category.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => toggleMobileL2(l2Key)}
                              aria-label={`Expand ${category.name} products`}
                              aria-expanded={isL2Open}
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:text-[#003a79]"
                            >
                              <ChevronDown
                                size={16}
                                className={`shrink-0 transition-transform duration-200 ${
                                  isL2Open ? "rotate-180 text-[#003a79]" : "text-slate-400"
                                }`}
                              />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => toggleMobileL2(l2Key)}
                            aria-expanded={isL2Open}
                            className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-bold transition ${
                              isL2Open
                                ? "bg-slate-100 text-[#003a79]"
                                : "text-slate-800 hover:bg-slate-50"
                            }`}
                          >
                            <span>{category.name}</span>
                            <ChevronDown
                              size={16}
                              className={`shrink-0 transition-transform duration-200 ${
                                isL2Open ? "rotate-180 text-[#003a79]" : "text-slate-400"
                              }`}
                            />
                          </button>
                        )}

                        {/* Level 3: Individual Products */}
                        {isL2Open && (
                          <div className="my-1 ml-3 space-y-0.5 border-l border-slate-200 pl-3">
                            {category.links.length > 0 ? (
                              category.links.map((item) => (
                                <Link
                                  key={`${item.model}-${item.label}`}
                                  href={productHref(item)}
                                  onClick={closeMobileMenu}
                                  className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#003a79]"
                                >
                                  <span className="pr-2 leading-5">
                                    <strong className="mr-1.5 font-bold text-[#00a6df]">
                                      {item.model}
                                    </strong>
                                    {item.label}
                                  </span>
                                  <ChevronRight size={14} className="shrink-0 text-slate-400" />
                                </Link>
                              ))
                            ) : (
                              <Link
                                href="/contact"
                                onClick={closeMobileMenu}
                                className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-50 hover:text-[#003a79]"
                              >
                                <span>Coming soon · Contact Us</span>
                                <ChevronRight size={14} className="shrink-0 text-slate-400" />
                              </Link>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Level 1: Solutions */}
            <div className="py-1">
              <div className="flex items-center justify-between">
                <Link
                  href="/solutions"
                  onClick={closeMobileMenu}
                  className="flex-1 rounded-lg px-3 py-3 text-base font-bold text-[#071b3d] hover:text-[#003a79]"
                >
                  Solutions
                </Link>
                <button
                  type="button"
                  onClick={() => toggleMobileL1("solutions")}
                  aria-label="Expand Solutions categories"
                  aria-expanded={mobileL1 === "solutions"}
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-50 hover:text-[#003a79]"
                >
                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-200 ${
                      mobileL1 === "solutions" ? "rotate-180 text-[#003a79]" : ""
                    }`}
                  />
                </button>
              </div>

              {/* Level 2: Solution Groups */}
              {mobileL1 === "solutions" && (
                <div className="mb-2 ml-3 space-y-1 border-l-2 border-sky-100 pl-3">
                  <Link
                    href="/solutions"
                    onClick={closeMobileMenu}
                    className="flex items-center justify-between rounded-lg bg-sky-50/70 px-3 py-2.5 text-sm font-bold text-[#003a79]"
                  >
                    <span>View All Solutions</span>
                    <ChevronRight size={15} />
                  </Link>

                  {solutionGroups.map((group) => {
                    const l2Key = `sol-${group.key}`;
                    const isL2Open = mobileL2 === l2Key;
                    return (
                      <div key={group.key}>
                        <button
                          type="button"
                          onClick={() => toggleMobileL2(l2Key)}
                          aria-expanded={isL2Open}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-bold transition ${
                            isL2Open
                              ? "bg-slate-100 text-[#003a79]"
                              : "text-slate-800 hover:bg-slate-50"
                          }`}
                        >
                          <span>{group.name}</span>
                          <ChevronDown
                            size={16}
                            className={`shrink-0 transition-transform duration-200 ${
                              isL2Open ? "rotate-180 text-[#003a79]" : "text-slate-400"
                            }`}
                          />
                        </button>

                        {/* Level 3: Individual Solutions */}
                        {isL2Open && (
                          <div className="my-1 ml-3 space-y-0.5 border-l border-slate-200 pl-3">
                            {group.items.map((item) => (
                              <Link
                                key={item.title}
                                href={item.href}
                                onClick={closeMobileMenu}
                                className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#003a79]"
                              >
                                <span className="pr-2">{item.title}</span>
                                <ChevronRight size={14} className="shrink-0 text-slate-400" />
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Remaining Level 1 Links */}
            {navLinks.map(([label, href]) => (
              <div key={label} className="py-1">
                <Link
                  href={href}
                  onClick={closeMobileMenu}
                  className="flex items-center justify-between rounded-lg px-3 py-3 text-base font-bold text-[#071b3d] hover:text-[#003a79]"
                >
                  {label}
                  <ChevronRight size={17} className="text-slate-400" />
                </Link>
              </div>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-200 pt-4">
            <Link
              href="/products"
              onClick={closeMobileMenu}
              className="rounded-full border border-[#003a79] py-2.5 text-center text-sm font-bold text-[#003a79]"
            >
              Product Center
            </Link>
            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className="rounded-full bg-[#003a79] py-2.5 text-center text-sm font-bold text-white"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
