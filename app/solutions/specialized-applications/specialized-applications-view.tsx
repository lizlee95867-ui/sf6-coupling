"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Flame,
  FlaskConical,
  Gauge,
  Leaf,
  Maximize2,
  ShieldAlert,
  ShieldCheck,
  X,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import { byNeedSolutions } from "../by-need-data";
import {
  gasManagementStrategies,
  safetyConsiderations,
  specializedApplications,
  specializedBanner,
  type ManagementStrategyItem,
  type SafetyConsiderationItem,
} from "./data";

function StrategyIcon({ iconKey }: { iconKey: ManagementStrategyItem["iconKey"] }) {
  switch (iconKey) {
    case "consumption":
      return <Cpu size={22} />;
    case "open-process":
      return <Flame size={22} />;
    case "closed-system":
      return <ShieldCheck size={22} />;
    case "small-volume":
      return <FlaskConical size={22} />;
  }
}

function SafetyIcon({ iconKey }: { iconKey: SafetyConsiderationItem["iconKey"] }) {
  switch (iconKey) {
    case "safety":
      return <ShieldAlert size={24} />;
    case "emission":
      return <Leaf size={24} />;
    case "quality":
      return <Gauge size={24} />;
  }
}

export function SpecializedApplicationsView() {
  const [activeId, setActiveId] = useState(specializedApplications[0].id);
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
    width: number;
    height: number;
  } | null>(null);

  const activeItem =
    specializedApplications.find((item) => item.id === activeId) ||
    specializedApplications[0];

  return (
    <div className="bg-white text-slate-800">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-slate-200 bg-[#f0f4f8]"
      >
        <div className="mx-auto flex max-w-[1600px] items-center gap-2 overflow-x-auto whitespace-nowrap px-5 py-3 text-xs text-slate-600 sm:px-8 lg:px-10">
          <Link href="/" className="hover:text-[#003a79]">
            Home
          </Link>
          <span>/</span>
          <Link href="/solutions" className="hover:text-[#003a79]">
            Solutions
          </Link>
          <span>/</span>
          <Link href="/solutions#applications" className="hover:text-[#003a79]">
            Applications
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#003a79]">
            {specializedBanner.navTitle}
          </span>
        </div>
      </nav>

      {/* 1. Hero Banner (single unified responsive image: uncropped stacked on mobile, full-bleed on desktop) */}
      <section className="relative overflow-hidden bg-[#061c3f] text-white">
        <div className="relative aspect-[1920/661] w-full bg-[#061c3f] sm:absolute sm:inset-0 sm:aspect-auto sm:h-full">
          <Image
            src={specializedBanner.image}
            alt={specializedBanner.imageAlt}
            data-image-name={specializedBanner.title}
            width={specializedBanner.imageWidth}
            height={specializedBanner.imageHeight}
            loading="eager"
            preload
            sizes="100vw"
            className="h-full w-full object-cover object-right sm:object-center"
          />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-[#051a3c] via-[#051a3c]/85 via-45% to-transparent sm:block" />
        </div>

        <div className="relative mx-auto max-w-[1600px] px-5 py-10 sm:px-8 sm:py-16 lg:px-10 lg:py-24">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[.18em] text-cyan-300 backdrop-blur-sm">
              {specializedBanner.badge}
            </p>
            <h1 className="mt-4 text-3xl font-black leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
              {specializedBanner.title}
            </h1>
            <p className="mt-4 text-sm leading-7 text-blue-100 sm:mt-5 sm:text-base sm:leading-8 lg:text-lg">
              {specializedBanner.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#specialized-applications"
                className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-bold text-[#051a3c] shadow-md transition hover:bg-cyan-300"
              >
                Explore Applications
                <ArrowRight size={16} />
              </a>
              <a
                href="#discuss-application"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Discuss Your Application
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Section Anchor Navigation */}
      <nav
        aria-label="Page sections"
        className="sticky top-[69px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur md:top-[140px]"
      >
        <div className="no-scrollbar mx-auto flex max-w-[1600px] gap-6 overflow-x-auto whitespace-nowrap px-5 py-3.5 text-sm font-bold text-[#003a79] sm:px-8 lg:px-10">
          <a
            href="#specialized-applications"
            className="transition hover:text-[#00a6df]"
          >
            Specialized Applications
          </a>
          <a
            href="#management-strategies"
            className="transition hover:text-[#00a6df]"
          >
            Gas Management Strategies
          </a>
          <a href="#safety-handling" className="transition hover:text-[#00a6df]">
            Safety &amp; Handling
          </a>
          <a
            href="#discuss-application"
            className="transition hover:text-[#00a6df]"
          >
            Discuss Your Application
          </a>
        </div>
      </nav>

      {/* 2. Specialized Applications of SF6 Gas (Interactive Left Tabs + Right Detail Card) */}
      <section
        id="specialized-applications"
        className="scroll-mt-44 bg-[#f4f7fa] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#00a6df]">
              Industry Overview
            </p>
            <h2 className="mt-2.5 text-3xl font-black tracking-tight text-[#071b3d] sm:text-4xl">
              Specialized Applications of SF6 Gas
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              Select an industry sector to review how SF6 is used and the gas quality,
              transfer, safety and emission controls required for each process.
            </p>
          </div>

          {/* Mobile Horizontal Selector Pills */}
          <div
            role="tablist"
            aria-label="Specialized SF6 applications"
            className="no-scrollbar mt-7 flex gap-2.5 overflow-x-auto pb-2 lg:hidden"
          >
            {specializedApplications.map((item) => {
              const isActive = item.id === activeItem.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold transition ${
                    isActive
                      ? "border-[#003a79] bg-[#003a79] text-white shadow-sm"
                      : "border-slate-300 bg-white text-slate-700 hover:border-[#003a79]"
                  }`}
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5">
                    <Image
                      src={item.icon}
                      alt=""
                      width={item.iconWidth}
                      height={item.iconHeight}
                      loading="eager"
                      sizes="24px"
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <span>{item.leftTitle}</span>
                </button>
              );
            })}
          </div>

          {/* Desktop 2-Column Layout + Mobile Active Card */}
          <div className="mt-6 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-start">
            {/* Left Sidebar Navigation */}
            <aside
              role="tablist"
              aria-label="Specialized SF6 applications"
              className="hidden space-y-2.5 lg:col-span-4 lg:block"
            >
              {specializedApplications.map((item) => {
                const isActive = item.id === activeItem.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(item.id)}
                    className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                      isActive
                        ? "border-[#003a79] bg-white shadow-md ring-2 ring-[#003a79]/15"
                        : "border-slate-200 bg-white/80 hover:border-sky-300 hover:bg-white"
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border p-1.5 transition ${
                        isActive
                          ? "border-sky-200 bg-sky-50"
                          : "border-slate-200 bg-slate-50 group-hover:bg-sky-50/60"
                      }`}
                    >
                      <Image
                        src={item.icon}
                        alt=""
                        width={item.iconWidth}
                        height={item.iconHeight}
                        loading="eager"
                        sizes="48px"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-base font-extrabold leading-snug ${
                          isActive
                            ? "text-[#003a79]"
                            : "text-[#0b1b3d] group-hover:text-[#003a79]"
                        }`}
                      >
                        {item.leftTitle}
                      </p>
                      <p className="mt-0.5 truncate text-xs font-medium text-slate-500">
                        {item.leftBrief}
                      </p>
                    </div>
                    <ChevronRight
                      size={18}
                      className={`shrink-0 transition ${
                        isActive
                          ? "translate-x-0.5 text-[#00a6df]"
                          : "text-slate-400 group-hover:text-[#003a79]"
                      }`}
                    />
                  </button>
                );
              })}
            </aside>

            {/* Right Detail Showcase Panel */}
            <div
              role="tabpanel"
              aria-label={activeItem.rightTitle}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:col-span-8"
            >
              {activeItem.isInquiryCta ? (
                <div className="flex min-h-[460px] flex-col items-center justify-center bg-gradient-to-br from-[#f8fbfe] via-white to-[#edf6fc] px-6 py-14 text-center sm:px-12">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-sky-200 bg-white p-3 shadow-sm">
                    <Image
                      src={activeItem.icon}
                      alt={activeItem.leftTitle}
                      width={activeItem.iconWidth}
                      height={activeItem.iconHeight}
                      sizes="80px"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[.2em] text-[#00a6df]">
                    {activeItem.leftBrief}
                  </p>
                  <h3 className="mt-2.5 text-2xl font-black tracking-tight text-[#071b3d] sm:text-3xl">
                    {activeItem.rightTitle}
                  </h3>
                  <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
                    {activeItem.rightDescription}
                  </p>

                  <div className="mt-7 flex flex-wrap justify-center gap-2.5">
                    {[
                      "SF6 Gas Analysis",
                      "Leak Detection & Monitoring",
                      "Controlled Recovery",
                      "Custom Gas Handling",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#003a79]"
                      >
                        <CheckCircle2 size={14} className="text-[#00a6df]" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#discuss-application"
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#003a79] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#002554]"
                  >
                    {activeItem.ctaLabel || "Discuss Your Application"}
                    <ArrowRight size={16} />
                  </a>
                </div>
              ) : (
                <div>
                  {/* Wide Application Image Header */}
                  {activeItem.image &&
                    activeItem.imageWidth &&
                    activeItem.imageHeight && (
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            src: activeItem.image!,
                            alt: activeItem.imageAlt || activeItem.rightTitle,
                            width: activeItem.imageWidth!,
                            height: activeItem.imageHeight!,
                          })
                        }
                        aria-label={`Enlarge ${activeItem.rightTitle} photo`}
                        className="group relative block w-full overflow-hidden bg-[#061c3f] text-left"
                      >
                        <div className="relative aspect-[1400/502] w-full overflow-hidden">
                          <Image
                            src={activeItem.image}
                            alt={activeItem.imageAlt || activeItem.rightTitle}
                            data-image-name={activeItem.rightTitle}
                            width={activeItem.imageWidth}
                            height={activeItem.imageHeight}
                            sizes="(min-width: 1024px) 62vw, 100vw"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                          />
                        </div>
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#051a3c]/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm transition group-hover:bg-[#003a79]">
                          <Maximize2 size={13} />
                          Zoom Image
                        </span>
                      </button>
                    )}

                  {/* Application Text Body */}
                  <div className="p-6 sm:p-8 lg:p-10">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 p-1.5">
                        <Image
                          src={activeItem.icon}
                          alt=""
                          width={activeItem.iconWidth}
                          height={activeItem.iconHeight}
                          sizes="48px"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#00a6df]">
                          {activeItem.leftBrief}
                        </p>
                        <h3 className="mt-0.5 text-2xl font-black tracking-tight text-[#071b3d] sm:text-3xl">
                          {activeItem.rightTitle}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-5 text-base leading-8 text-slate-600">
                      {activeItem.rightDescription}
                    </p>

                    {activeItem.gasHandlingConsiderations && (
                      <div className="mt-7 rounded-2xl border border-sky-200/80 border-l-4 border-l-[#00a6df] bg-[#f4f8fc] p-5 sm:p-6">
                        <p className="text-xs font-extrabold uppercase tracking-[.16em] text-[#003a79]">
                          Gas Handling Considerations
                        </p>
                        <p className="mt-2.5 text-sm leading-7 text-slate-700 sm:text-base">
                          {activeItem.gasHandlingConsiderations}
                        </p>
                      </div>
                    )}

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                      <a
                        href="#discuss-application"
                        className="inline-flex items-center gap-2 rounded-full bg-[#003a79] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#002554]"
                      >
                        Discuss {activeItem.leftTitle} Requirements
                        <ArrowRight size={15} />
                      </a>
                      <Link
                        href="/products"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#003a79] hover:text-[#00a6df]"
                      >
                        Browse SF6 Equipment
                        <ChevronRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Different Uses, Different Gas Management Strategies */}
      <section
        id="management-strategies"
        className="scroll-mt-44 bg-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#00a6df]">
              Lifecycle Approach
            </p>
            <h2 className="mt-2.5 text-3xl font-black tracking-tight text-[#071b3d] sm:text-4xl">
              Different Uses, Different Gas Management Strategies
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              How SF6 behaves inside a process determines whether management priorities
              center on feed-gas quality, dosing control, closed-loop recovery or
              precision sampling.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {gasManagementStrategies.map((strategy) => (
              <article
                key={strategy.number}
                className="flex flex-col rounded-2xl border border-slate-200 bg-[#fbfdff] p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf5fb] text-[#003a79]">
                    <StrategyIcon iconKey={strategy.iconKey} />
                  </span>
                  <span className="text-2xl font-black tracking-tight text-slate-200">
                    {strategy.number}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-extrabold leading-snug text-[#071b3d]">
                  {strategy.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {strategy.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SF6 Safety and Handling Considerations */}
      <section
        id="safety-handling"
        className="scroll-mt-44 bg-[#061c3f] py-14 text-white sm:py-20"
      >
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-cyan-300">
              Compliance &amp; Best Practice
            </p>
            <h2 className="mt-2.5 text-3xl font-black tracking-tight sm:text-4xl">
              SF6 Safety and Handling Considerations
            </h2>
            <p className="mt-3 text-sm leading-7 text-blue-100 sm:text-base">
              Regardless of industry sector, safe operation around SF6 requires attention
              to personnel safety, greenhouse-gas containment and application-specific
              gas quality limits.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {safetyConsiderations.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm sm:p-8"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300">
                  <SafetyIcon iconKey={item.iconKey} />
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-blue-100/90 sm:text-base">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Discuss Your Application Inquiry Form */}
      <section
        id="discuss-application"
        className="scroll-mt-44 bg-[#f4f7fa] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-[#00a6df]">
                Application Engineering Support
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#071b3d]">
                Discuss Your SF6 Application
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Share your operating process, gas quality targets or monitoring
                requirements. Our engineering team will recommend suitable SF6 analysis,
                leak detection, recovery or monitoring equipment.
              </p>
              <div className="mt-6 space-y-2.5 text-sm font-medium text-slate-700">
                <p>
                  <span className="font-bold text-[#003a79]">Selected Topic:</span>{" "}
                  {activeItem.leftTitle}
                </p>
                <p>
                  <span className="font-bold text-[#003a79]">Direct Email:</span>{" "}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-bold text-[#003a79] hover:underline"
                  >
                    {siteConfig.contact.email}
                  </a>
                </p>
                <p>
                  <span className="font-bold text-[#003a79]">Tel.:</span>{" "}
                  {siteConfig.contact.phone}
                </p>
              </div>
            </div>

            <form
              method="POST"
              action="/api/inquiry"
              className="space-y-4 lg:col-span-7"
            >
              <input
                type="hidden"
                name="from_company"
                value={siteConfig.brand.legalName}
              />
              <input
                type="hidden"
                name="referer"
                value={`${siteConfig.site_domain}/solutions/specialized-applications`}
              />
              <input
                type="hidden"
                name="product_name"
                value={`Specialized SF6 Applications - ${activeItem.leftTitle}`}
              />
              <input
                type="hidden"
                name="success_path"
                value="/inquiry/success"
              />
              <input type="hidden" name="failure_path" value="/contact" />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="spec-app-name"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
                  >
                    Your Name *
                  </label>
                  <input
                    id="spec-app-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="Full name"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#00a6df] focus:ring-2 focus:ring-sky-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="spec-app-email"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
                  >
                    Work Email *
                  </label>
                  <input
                    id="spec-app-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#00a6df] focus:ring-2 focus:ring-sky-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="spec-app-content"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
                >
                  Application &amp; Requirements *
                </label>
                <textarea
                  id="spec-app-content"
                  name="content"
                  required
                  rows={4}
                  placeholder="Describe your SF6 process, required purity/monitoring range, or gas recovery needs..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#00a6df] focus:ring-2 focus:ring-sky-100"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#003a79] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#002554] sm:w-auto"
              >
                Send Application Inquiry
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 6. Explore Other SF6 Applications */}
      <section className="border-t border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.2em] text-[#00a6df]">
                More Solutions · Applications
              </p>
              <h2 className="mt-2 text-2xl font-black text-[#071b3d] sm:text-3xl">
                Explore Power &amp; Substation SF6 Applications
              </h2>
            </div>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#003a79] hover:text-[#00a6df]"
            >
              View All Solutions
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {byNeedSolutions.map((item) => (
              <Link
                key={item.slug}
                href={`/solutions/${item.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#003a79]/40 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-50">
                  <Image
                    src={item.integratedSolution.image || item.bannerImage}
                    alt={item.heroTitle}
                    width={item.integratedSolution.imageWidth || 1600}
                    height={item.integratedSolution.imageHeight || 900}
                    sizes="(min-width: 1024px) 24vw, 50vw"
                    className="h-full w-full object-contain p-2 transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#00a6df]">
                    {item.navTitle}
                  </p>
                  <h3 className="mt-1.5 text-base font-extrabold text-[#071b3d] group-hover:text-[#003a79]">
                    {item.heroTitle}
                  </h3>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-bold text-[#003a79] group-hover:text-[#00a6df]">
                    Explore Solution
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl overflow-hidden rounded-2xl bg-[#051a3c] shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close image preview"
              onClick={() => setLightbox(null)}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#071b3d] shadow-md transition hover:bg-white"
            >
              <X size={18} />
            </button>
            <Image
              src={lightbox.src}
              alt={lightbox.alt}
              width={lightbox.width}
              height={lightbox.height}
              loading="eager"
              style={{ aspectRatio: `${lightbox.width} / ${lightbox.height}` }}
              sizes="95vw"
              className="max-h-[85vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
