import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { JsonLd } from "@/components/seo/json-ld";
import {
  SITE_ORG_ID,
  SITE_WEBSITE_ID,
  absoluteUrl,
} from "@/lib/structured-data";
import { HomeBanner } from "@/components/home/home-banner";
import { FieldExperienceGallery } from "@/components/home/field-experience-gallery";
import { byNeedSolutions } from "@/app/solutions/by-need-data";
import { specializedBanner } from "@/app/solutions/specialized-applications/data";
import { getPostsPaginated } from "@/lib/wordpress";
import { decodeHtmlEntities, stripHtmlToText } from "@/lib/post-helpers";

export const revalidate = 0;

export const metadata: Metadata = {
  title: {
    absolute: "SF6 Solutions | Engineering Applications & SF6 Gas Management",
  },
  description: "Professional SF6 gas analysis, leak detection, recovery, purification and lifecycle service solutions for power transmission and switchgear.",
  alternates: { canonical: siteConfig.site_domain },
};

const products = [
  {
    code: "LA913",
    title: "SF6 Gas Analyzer with Pump-back System",
    description:
      "Multi-parameter SF6 gas analysis with sample gas return for zero-emission purity, dew point, and decomposition checks.",
    image: "/pics/home/la913-sf6-gas-analyzer-with-pump-back-system.webp",
    href: "/products/la913-sf6-gas-analyzer-with-pump-back-system",
    detail: "6 Parameters · Pump-back System",
    benefit: "Zero-emission sample gas return",
  },
  {
    code: "LL32",
    title: "SF6 Infrared Leak Detector",
    description:
      "Portable NDIR leak detector for locating and quantifying small SF6 leaks in gas-insulated equipment.",
    image: "/pics/home/ll32-sf6-infrared-leak-detector.webp",
    href: "/products/ll32-sf6-infrared-leak-detector",
    detail: "NDIR · Rapid 1–5s Response",
    benefit: "0.1 ppm resolution · 0–1500 ppm",
  },
  {
    code: "LT300J",
    title: "SF6 Recovery and Rectification System",
    description:
      "SF6 recovery and dual-column rectification for high-capacity gas purification, storage, and closed-loop reuse.",
    image: "/pics/home/lt300j-sf6-recovery-and-rectification-system.webp",
    href: "/products/lt300j-sf6-recovery-and-rectification-system",
    detail: "150 kg/h Recovery · 300 L Tank",
    benefit: "≥99.9% purity · Moisture ≤40 ppmv",
  },
];

const services = [
  { title: "Product Sales & Leasing", description: "Flexible equipment supply and rental programs for planned maintenance and urgent field projects.", image: "/pics/home/sf6-product-sales-and-leasing.webp", href: "/support-service#equipment-rental", className: "lg:col-span-4 lg:row-span-1" },
  { title: "On-line Monitoring Instrumentation", description: "Continuous condition visibility for safer substations, GIS rooms and critical assets.", image: "/pics/home/online-sf6-monitoring-instrumentation.webp", href: "/support-service#monitoring-integration", className: "lg:col-span-4 lg:row-span-1" },
  { title: "Reconditioning Service", description: "Professional recovery and treatment that returns contaminated gas to reusable quality.", image: "/pics/home/sf6-gas-reconditioning-service.webp", href: "/support-service#gas-purification", className: "lg:col-span-4 lg:row-span-2" },
  { title: "SF6 Reuse & Regeneration", description: "Closed-loop solutions that reduce gas loss, operating cost and environmental impact.", image: "/pics/home/sf6-gas-reuse-and-regeneration.webp", href: "/support-service#gas-purification", className: "lg:col-span-4 lg:row-span-1" },
  { title: "Intelligent Sensor", description: "Connected sensing for dependable gas density, pressure and environmental monitoring.", image: "/pics/home/intelligent-sf6-sensor.webp", href: "/support-service#monitoring-integration", className: "lg:col-span-4 lg:row-span-1" },
];

const TWO_DAYS_MS = 2 * 24 * 60 * 60 * 1000;

const rotatingSolutions = [
  ...byNeedSolutions.map((solution) => ({
    title: solution.heroTitle,
    href: `/solutions/${solution.slug}`,
    bannerImage: solution.bannerImage,
    bannerAlt: solution.bannerAlt || solution.heroTitle,
    width: 1920,
    height: 663,
  })),
  {
    title: specializedBanner.title,
    href: "/solutions/specialized-applications",
    bannerImage: specializedBanner.image,
    bannerAlt: specializedBanner.imageAlt,
    width: specializedBanner.imageWidth,
    height: specializedBanner.imageHeight,
  },
];

export default async function Home() {
  const rotationIndex =
    Math.floor(Date.now() / TWO_DAYS_MS) % rotatingSolutions.length;
  const activeSolution = rotatingSolutions[rotationIndex];

  let latestPostHref = "/posts";
  let latestPostTitle = "Building Safer Substations with Connected Sensing";
  let latestPostImage: string | null = null;
  let latestPostAlt = "Intelligent SF6 sensor technology";

  try {
    const { data: latestPosts } = await getPostsPaginated(1, 1);
    const latestPost = latestPosts[0];
    if (latestPost) {
      latestPostHref = `/posts/${latestPost.slug}`;
      latestPostTitle = decodeHtmlEntities(
        stripHtmlToText(latestPost.title.rendered)
      );
      const featuredMedia = latestPost._embedded?.["wp:featuredmedia"]?.[0];
      if (featuredMedia?.source_url) {
        latestPostImage = featuredMedia.source_url;
        latestPostAlt = featuredMedia.alt_text || latestPostTitle;
      }
    }
  } catch {
    // Fallback to static Know-How cover if WordPress is temporarily unreachable
  }

  return (
    <div className="bg-white text-slate-800">
      <JsonLd
        id="home-page-schema"
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${siteConfig.site_domain}/#webpage`,
              url: siteConfig.site_domain,
              name: "SF6 Solutions | Engineering Applications & SF6 Gas Management",
              description:
                "Professional SF6 gas analysis, leak detection, recovery, purification and lifecycle service solutions for power transmission and switchgear.",
              isPartOf: { "@id": SITE_WEBSITE_ID },
              about: { "@id": SITE_ORG_ID },
              inLanguage: "en",
            },
            {
              "@type": "ItemList",
              name: "Main SF6 Products",
              itemListElement: products.map((item, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: `${item.code} ${item.title}`,
                url: absoluteUrl(item.href),
                image: absoluteUrl(item.image),
              })),
            },
          ],
        }}
      />

      <HomeBanner />

      <section className="mx-auto grid max-w-[1600px] gap-5 px-5 py-12 sm:px-6 sm:py-14 lg:grid-cols-12">
        <Link href={activeSolution.href} className="group relative min-h-64 overflow-hidden rounded-2xl bg-[#0b1b3d] p-7 text-white lg:col-span-4"><Image src={activeSolution.bannerImage} alt={activeSolution.bannerAlt} data-image-name={activeSolution.title} width={activeSolution.width} height={activeSolution.height} sizes="(min-width:1024px) 34vw, 100vw" className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-[#071a3d] via-[#071a3d]/55 to-transparent" /><div className="relative flex h-full flex-col justify-end"><p className="text-xs font-bold uppercase tracking-[.16em] text-cyan-300">Solutions</p><h2 className="mt-2 max-w-sm text-xl font-black leading-snug">{activeSolution.title}</h2><span className="mt-5 flex items-center gap-2 text-sm font-bold">Explore Solutions <ArrowRight size={16}/></span></div></Link>
        <Link href={latestPostHref} className="group relative min-h-64 overflow-hidden rounded-2xl bg-slate-100 p-7 lg:col-span-4">
          {latestPostImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={latestPostImage} alt={latestPostAlt} data-image-name={latestPostTitle} width={1200} height={800} loading="eager" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          ) : (
            <Image src="/pics/home/intelligent-sf6-sensor.webp" alt={latestPostAlt} width={1200} height={800} sizes="(min-width:1024px) 34vw, 100vw" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/75 to-white/10" /><div className="relative flex h-full flex-col justify-end"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#003a79]">Know-How</p><h2 className="mt-2 line-clamp-2 max-w-sm text-xl font-black leading-snug text-[#0b1b3d]">{latestPostTitle}</h2><span className="mt-5 flex items-center gap-2 text-sm font-bold text-[#003a79]">Explore More <ArrowRight size={16}/></span></div></Link>
        <div className="rounded-2xl bg-[#003a79] p-7 text-white lg:col-span-4"><p className="text-xs font-bold uppercase tracking-[.16em] text-cyan-300">Sales Contact</p><h2 className="mt-2 text-2xl font-black">Find the Right SF6 Solution</h2><p className="mt-3 text-sm leading-6 text-blue-100">Tell our engineers what you need and receive a solution matched to your equipment and application.</p><div className="mt-6 grid gap-3"><Link href="/products" className="flex items-center justify-between rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-bold hover:bg-white/15">Browse All Products <ChevronRight size={17}/></Link><Link href="/contact" className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#003a79] hover:bg-cyan-50">Contact Our Team <ArrowRight size={17}/></Link></div></div>
      </section>

      <section className="bg-[#f4f6f9] py-14 sm:py-16"><div className="mx-auto max-w-[1600px] px-5 sm:px-6"><div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#00a6df]">Main Products</p><h2 className="mt-2 text-3xl font-black tracking-tight text-[#0b1b3d] sm:text-4xl">Engineered for Critical SF6 Work</h2></div><Link href="/products" className="inline-flex items-center gap-2 text-sm font-bold text-[#003a79] hover:text-[#00a6df]">View All Products <ArrowRight size={17}/></Link></div>
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">{products.map((product) => <Link key={product.code} href={product.href} className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"><div className="relative aspect-[1200/686] w-full overflow-hidden bg-white"><Image src={product.image} alt={`${product.code} ${product.title}`} data-image-name={`${product.code} ${product.title}`} width={1200} height={686} sizes="(min-width:768px) 33vw, 100vw" className="h-full w-full object-contain transition duration-500 group-hover:scale-105" /></div><div className="flex flex-1 flex-col p-4 sm:p-6"><span className="w-fit rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[10px] font-bold text-[#003a79] sm:px-3 sm:py-1 sm:text-xs">{product.code}</span><h3 className="mt-2.5 text-base font-bold leading-snug text-[#003a79] group-hover:underline sm:mt-3 sm:text-lg">{product.title}</h3><p className="mt-2 line-clamp-3 text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6">{product.description}</p><div className="mt-auto border-t border-slate-100 pt-3 text-xs text-slate-500 sm:mt-5"><p className="font-semibold text-slate-700">{product.detail}</p><p className="mt-1">{product.benefit}</p></div></div></Link>)}</div>
      </div></section>

      <section className="border-b border-slate-200/80 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-6">
          <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#00a6df]">Solutions · Applications</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-[#0b1b3d] sm:text-4xl">Integrated SF6 Solutions for Demanding Sites</h2>
            </div>
            <Link href="/solutions" className="inline-flex items-center gap-2 text-sm font-bold text-[#003a79] hover:text-[#00a6df]">
              View All Solutions <ArrowRight size={17} />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {byNeedSolutions.map((solution) => (
              <Link
                key={solution.slug}
                href={`/solutions/${solution.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-1 hover:border-[#003a79]/40 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-50">
                  <Image
                    src={solution.integratedSolution.image || solution.challenges.image}
                    alt={solution.heroTitle}
                    data-image-name={solution.integratedSolution.heading}
                    width={solution.integratedSolution.imageWidth || solution.challenges.imageWidth}
                    height={solution.integratedSolution.imageHeight || solution.challenges.imageHeight}
                    sizes="(min-width:1024px) 32vw, (min-width:640px) 48vw, 100vw"
                    className="h-full w-full object-contain p-1.5 transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#071b3d]/85 px-3 py-1 text-[11px] font-bold text-cyan-300 backdrop-blur-sm">
                    {solution.navTitle}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold leading-snug text-[#0b1b3d] group-hover:text-[#003a79]">
                    {solution.heroTitle}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                    {solution.heroDescription}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-bold text-[#003a79] group-hover:text-[#00a6df]">
                    Explore Solution <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
            <Link
              href="/solutions/specialized-applications"
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-1 hover:border-[#003a79]/40 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#061c3f]">
                <Image
                  src={specializedBanner.image}
                  alt={specializedBanner.imageAlt}
                  data-image-name={specializedBanner.title}
                  width={specializedBanner.imageWidth}
                  height={specializedBanner.imageHeight}
                  sizes="(min-width:1024px) 32vw, (min-width:640px) 48vw, 100vw"
                  className="h-full w-full object-cover object-right transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#071b3d]/85 px-3 py-1 text-[11px] font-bold text-cyan-300 backdrop-blur-sm">
                  {specializedBanner.navTitle}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold leading-snug text-[#0b1b3d] group-hover:text-[#003a79]">
                  {specializedBanner.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                  {specializedBanner.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-bold text-[#003a79] group-hover:text-[#00a6df]">
                  Explore Solution <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 py-14 sm:px-6 sm:py-16"><div className="mb-12 flex items-center"><div className="h-px flex-1 bg-slate-300"/><h2 className="px-5 text-center text-2xl font-black tracking-tight text-[#0b1b3d] sm:px-7 sm:text-3xl">Support &amp; Service</h2><div className="h-px flex-1 bg-slate-300"/></div>
        <div className="grid gap-5 lg:grid-cols-12 lg:grid-rows-2">{services.map((service, index) => <Link key={service.title} href={service.href} className={`group relative flex aspect-[4/3] overflow-hidden rounded-3xl p-5 shadow-md sm:aspect-auto sm:min-h-[285px] sm:p-6 ${service.className} ${index === 2 ? "lg:min-h-[610px]" : ""}`}><Image src={service.image} alt={service.title} width={1200} height={900} sizes="(min-width:1024px) 34vw, 100vw" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" /><div className="relative mt-auto flex w-full items-end justify-between gap-4"><div className="max-w-[82%]"><h3 className="text-lg font-bold tracking-tight text-white sm:text-2xl">{service.title}</h3><p className="mt-1.5 line-clamp-2 text-xs leading-5 text-slate-200 sm:mt-2 sm:text-sm sm:leading-6">{service.description}</p></div><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition group-hover:scale-110"><ArrowUpRight size={17}/></span></div></Link>)}</div>
      </section>

      <FieldExperienceGallery />
    </div>
  );
}
