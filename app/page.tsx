import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { CatalogSidebar } from "@/components/catalog/catalog-sidebar";
import { HOME_CATALOG_SECTIONS } from "@/lib/catalog";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title: {
    absolute: "SF6 Couplings | GIS Fittings",
  },
  description: siteConfig.site_description,
  alternates: { canonical: siteConfig.site_domain },
};

export default function HomePage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-110px)] max-w-[1600px] bg-white">
      <CatalogSidebar />

      <div className="min-w-0 flex-1 px-5 py-5 lg:px-8 lg:py-6">
        <div className="space-y-8">
          {HOME_CATALOG_SECTIONS.map((section, idx) => (
            <section key={section.id}>
              <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-gray-200 pb-1.5">
                <h2 className="text-[16px] font-bold tracking-tight text-gray-900">
                  <Link
                    href={section.viewAllHref}
                    className="transition hover:text-[#006837] hover:underline"
                  >
                    {section.title}
                  </Link>
                </h2>
                <Link
                  href={section.viewAllHref}
                  className="text-[12px] font-medium text-gray-500 transition hover:text-[#006837] hover:underline"
                >
                  View all →
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
                {section.items.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group flex flex-col items-center text-center"
                  >
                    <div
                      data-image-name={
                        item.partNo ? `${item.partNo} — ${item.title}` : item.title
                      }
                      className="flex h-[84px] w-full items-center justify-center bg-white px-2"
                    >
                      <Image
                        src={item.image}
                        alt={item.partNo || item.title}
                        width={160}
                        height={120}
                        sizes="120px"
                        priority={idx < 2}
                        loading="eager"
                        data-image-name={
                          item.partNo ? `${item.partNo} — ${item.title}` : item.title
                        }
                        className="max-h-[78px] max-w-[110px] w-auto h-auto object-contain transition duration-200 group-hover:scale-105"
                      />
                    </div>
                    <span className="mt-2 text-[12px] font-medium leading-snug text-[#006837] group-hover:underline">
                      {item.partNo || item.title}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Bottom Utility Banner */}
        <section className="mt-9 flex flex-col items-start justify-between gap-3 rounded-[2px] border border-gray-200 bg-[#f8f9fa] px-4 py-3.5 sm:flex-row sm:items-center">
          <p className="text-[12.5px] leading-[1.45] text-gray-700">
            Can&apos;t identify your thread or switchgear port? Upload a photo
            with caliper dimensions for technical matching.
          </p>
          <Link
            href="/match-by-photo"
            className="shrink-0 rounded-[3px] bg-[#006837] px-3.5 py-2 text-[12px] font-semibold text-white transition hover:bg-[#00522b]"
          >
            Upload Photo to Match
          </Link>
        </section>
      </div>
    </div>
  );
}
