import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ChevronRight, Layers, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/site.config";
import { JsonLd } from "@/components/seo/json-ld";
import {
  SITE_WEBSITE_ID,
  absoluteUrl,
  buildBreadcrumbList,
} from "@/lib/structured-data";
import { solutionGroups } from "./solutions-data";
import { byNeedSolutions } from "./by-need-data";
import { specializedBanner } from "./specialized-applications/data";

export const metadata: Metadata = {
  title: "SF6 Gas Solutions | Applications & By Customer",
  description:
    "Explore SF6 gas management solutions tailored by operational need—Underground GIS, Offshore Substations, Cold-Climate Substations, and SF6 Cylinder Storage—and by customer segment.",
  alternates: { canonical: `${siteConfig.site_domain}/solutions` },
  openGraph: {
    type: "website",
    title: `SF6 Gas Solutions | ${siteConfig.site_name}`,
    description:
      "Application-engineered SF6 monitoring, leak detection, analysis, and closed-loop gas handling solutions.",
    images: [
      {
        url: "/pics/solutions/underground-gis/underground-substation-solution-banner.webp",
        width: 1920,
        height: 663,
        alt: "SF6 Gas Management Solutions",
      },
    ],
  },
};

export default function SolutionsPage() {
  const byCustomerGroup = solutionGroups.find((g) => g.key === "by-customer");

  return (
    <main className="bg-white text-slate-800">
      <JsonLd
        id="solutions-schema"
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": `${siteConfig.site_domain}/solutions#webpage`,
              name: "SF6 Gas Solutions",
              description:
                "Application-specific SF6 gas monitoring, leak detection, analysis, and closed-loop handling solutions.",
              url: `${siteConfig.site_domain}/solutions`,
              isPartOf: { "@id": SITE_WEBSITE_ID },
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: byNeedSolutions.length + 1,
                itemListElement: [
                  ...byNeedSolutions.map((item, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    name: item.heroTitle,
                    url: absoluteUrl(`/solutions/${item.slug}`),
                  })),
                  {
                    "@type": "ListItem",
                    position: byNeedSolutions.length + 1,
                    name: specializedBanner.title,
                    url: absoluteUrl("/solutions/specialized-applications"),
                  },
                ],
              },
            },
            buildBreadcrumbList([
              { name: "Home", path: "/" },
              { name: "Solutions", path: "/solutions" },
            ]),
          ],
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#031b3b] text-white">
        <Image
          src="/pics/solutions/underground-gis/underground-substation-solution-banner.webp"
          alt="SF6 gas management solutions across power substations"
          width={1920}
          height={663}
          loading="eager"
          preload
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#031b3b] via-[#031b3b]/90 to-[#031b3b]/40" />
        <div className="relative mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.2em] text-cyan-300">
            <Layers size={14} />
            SF6 Lifecycle Solutions
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Engineered SF6 Solutions by Site Need &amp; Industry
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
            Select an integrated SF6 configuration tailored to your operating environment—from confined underground GIS vaults and offshore wind substations to sub-zero winter grids and high-volume cylinder storage bases.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {byNeedSolutions.map((item) => (
              <Link
                key={item.slug}
                href={`/solutions/${item.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-sm transition hover:border-cyan-300 hover:bg-cyan-400 hover:text-[#031b3b]"
              >
                {item.navTitle}
                <ArrowRight size={14} />
              </Link>
            ))}
            <Link
              href="/solutions/specialized-applications"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-sm transition hover:border-cyan-300 hover:bg-cyan-400 hover:text-[#031b3b]"
            >
              {specializedBanner.navTitle}
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section id="applications" className="scroll-mt-40 bg-[#f4f7fa] py-16 sm:py-20">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#00a6df]">
              Solutions · Applications
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#071b3d] sm:text-4xl">
              Targeted Configurations for Challenging Environments
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {byNeedSolutions.map((item) => (
              <Link
                key={item.slug}
                href={`/solutions/${item.slug}`}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#003a79]/40 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-50">
                  <Image
                    src={item.integratedSolution.image || item.bannerImage}
                    alt={item.heroTitle}
                    data-image-name={item.integratedSolution.heading}
                    width={item.integratedSolution.imageWidth || 1600}
                    height={item.integratedSolution.imageHeight || 900}
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="h-full w-full object-contain p-2 transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#071b3d]/85 px-3.5 py-1 text-xs font-bold text-cyan-300 backdrop-blur-sm">
                    {item.badge}
                  </span>
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl font-black text-[#071b3d] group-hover:text-[#003a79]">
                    {item.heroTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                    {item.heroDescription}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#003a79] group-hover:text-[#00a6df]">
                    Explore {item.navTitle} Solution
                    <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}

            {/* Specialized Applications Card (completes clean 2x3 Applications grid) */}
            <Link
              href="/solutions/specialized-applications"
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#003a79]/40 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#061c3f]">
                <Image
                  src={specializedBanner.image}
                  alt={specializedBanner.imageAlt}
                  data-image-name={specializedBanner.title}
                  width={specializedBanner.imageWidth}
                  height={specializedBanner.imageHeight}
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="h-full w-full object-cover object-right transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#071b3d]/85 px-3.5 py-1 text-xs font-bold text-cyan-300 backdrop-blur-sm">
                  {specializedBanner.navTitle}
                </span>
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="text-2xl font-black text-[#071b3d] group-hover:text-[#003a79]">
                  {specializedBanner.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                  {specializedBanner.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#003a79] group-hover:text-[#00a6df]">
                  Explore {specializedBanner.navTitle}
                  <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* By Customer */}
      {byCustomerGroup && (
        <section id="by-customer" className="scroll-mt-24 py-16 sm:py-20">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[.2em] text-[#00a6df]">
                  Solutions · By Customer
                </p>
                <h2 className="mt-3 text-3xl font-black tracking-tight text-[#071b3d] sm:text-4xl">
                  Built Around Real Operational Teams
                </h2>
              </div>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {byCustomerGroup.items.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#003a79] hover:shadow-md"
                >
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf5fb] text-[#003a79]">
                      <ShieldCheck size={20} />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-[#071b3d] group-hover:text-[#003a79]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-slate-600">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#003a79] group-hover:text-[#00a6df]">
                    View Details
                    <ChevronRight size={15} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
