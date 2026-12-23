import Link from "next/link";
import type { Metadata } from "next";
import { Camera } from "lucide-react";
import { getPostsPaginated } from "@/lib/wordpress";
import { decodeHtmlEntities, stripHtmlToText } from "@/lib/post-helpers";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Know-How",
  description:
    "Technical articles and engineering notes on SF6 gas handling couplings, adapters, and GIS fittings.",
};

type SearchParams = Promise<{ page?: string }>;

const PER_PAGE = 6;

export default async function KnowHowPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const currentPage = Math.max(1, Number(sp.page) || 1);

  let posts: {
    id: number;
    slug: string;
    title: string;
    summary: string;
    meta: string;
    image: string;
  }[] = [];
  let totalItems = 0;
  let totalPages = 1;

  try {
    const { data, headers } = await getPostsPaginated(currentPage, PER_PAGE);
    totalItems = headers.total;
    totalPages = Math.max(1, headers.totalPages);
    posts = data.map((p) => {
      const featured = p._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
      const categoryName =
        p._embedded?.["wp:term"]?.[0]?.[0]?.name || "Technical Article";
      const dateStr = new Date(p.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
      return {
        id: p.id,
        slug: p.slug,
        title: decodeHtmlEntities(stripHtmlToText(p.title.rendered)),
        summary: decodeHtmlEntities(stripHtmlToText(p.excerpt.rendered)).slice(
          0,
          160
        ),
        meta: `${categoryName} · ${dateStr}`,
        image: featured || "/logo.png",
      };
    });
  } catch {
    // WordPress not connected or temporarily unreachable
  }

  const safePage = Math.min(currentPage, totalPages);
  const showingFrom = totalItems === 0 ? 0 : (safePage - 1) * PER_PAGE + 1;
  const showingTo = Math.min(safePage * PER_PAGE, totalItems);

  return (
    <div className="mx-auto max-w-[1360px] bg-white px-5 py-6 lg:px-8 lg:py-7">
      {/* Breadcrumb */}
      <nav className="text-[12px] text-gray-500">
        <Link href="/" className="text-gray-600 hover:text-[#006837] hover:underline">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-gray-800">Know-How</span>
      </nav>

      {/* Header */}
      <div className="mt-2 border-b border-gray-200 pb-4">
        <h1 className="text-[22px] font-bold tracking-tight text-gray-900 sm:text-[24px]">
          Know-How
        </h1>
        <p className="mt-1 text-[13px] text-gray-500">
          Technical articles and reference notes for SF6 gas handling couplings
          and GIS fittings.
        </p>
      </div>

      {/* Horizontal Article List */}
      {posts.length === 0 ? (
        <div className="border-b border-gray-200 py-14 text-center">
          <p className="text-[14px] font-semibold text-gray-800">
            No articles published yet.
          </p>
          <p className="mt-1 text-[12.5px] text-gray-500">
            Articles published in WordPress will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-gray-200 border-b border-gray-200">
          {posts.map((item) => (
            <Link
              key={item.id}
              href={`/posts/${item.slug}`}
              className="group flex flex-col gap-3.5 px-2 py-4 transition hover:bg-[#f6f8f7] sm:flex-row sm:items-center sm:gap-5"
            >
              {/* Thumbnail */}
              <div
                data-image-name={item.title}
                className="flex h-[72px] w-[114px] shrink-0 items-center justify-center overflow-hidden rounded-[2px] border border-gray-200 bg-[#eef0f2] p-1.5"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  data-image-name={item.title}
                  className="max-h-full max-w-full object-contain transition duration-200 group-hover:scale-105"
                />
              </div>

              {/* Text Content */}
              <div className="min-w-0 flex-1">
                <h2 className="text-[14.5px] font-bold leading-snug text-[#006837] group-hover:underline">
                  {item.title}
                </h2>
                {item.summary && (
                  <p className="mt-0.5 line-clamp-2 text-[12.5px] leading-relaxed text-gray-600">
                    {item.summary}
                  </p>
                )}
                <p className="mt-1 font-mono text-[11px] text-gray-500">
                  {item.meta}
                </p>
              </div>

              {/* Right CTA */}
              <span className="shrink-0 text-[12.5px] font-semibold text-[#006837] group-hover:underline sm:pr-2">
                Read Article
              </span>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination Row */}
      {totalItems > 0 && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[12px] text-gray-500">
          <p>
            Showing {showingFrom}–{showingTo} of {totalItems} articles
          </p>

          {totalPages > 1 && (
            <div className="flex items-center gap-1.5">
              {safePage > 1 && (
                <Link
                  href={`/know-how?page=${safePage - 1}`}
                  className="inline-flex h-7 items-center justify-center rounded-[2px] border border-gray-300 bg-white px-2.5 text-[12px] font-semibold text-gray-700 transition hover:border-[#006837] hover:text-[#006837]"
                >
                  ← Prev
                </Link>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .slice(Math.max(0, safePage - 3), Math.min(totalPages, safePage + 2))
                .map((pageNum) => (
                  <Link
                    key={pageNum}
                    href={`/know-how?page=${pageNum}`}
                    className={`inline-flex h-7 min-w-[28px] items-center justify-center rounded-[2px] border px-2 text-[12px] font-semibold transition ${
                      pageNum === safePage
                        ? "border-[#006837] bg-[#006837] text-white"
                        : "border-gray-300 bg-white text-gray-700 hover:border-[#006837] hover:text-[#006837]"
                    }`}
                  >
                    {pageNum}
                  </Link>
                ))}
              {safePage < totalPages && (
                <Link
                  href={`/know-how?page=${safePage + 1}`}
                  className="inline-flex h-7 items-center justify-center rounded-[2px] border border-gray-300 bg-white px-2.5 text-[12px] font-semibold text-gray-700 transition hover:border-[#006837] hover:text-[#006837]"
                >
                  Next →
                </Link>
              )}
            </div>
          )}
        </div>
      )}

      {/* Bottom Match by Photo Strip */}
      <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-[2px] border border-gray-200 bg-[#f8f9fa] px-4 py-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5 text-[12.5px] text-gray-700">
          <Camera className="h-4 w-4 shrink-0 text-[#006837]" />
          <span>
            Need help identifying a coupling thread or switchgear port? Upload a
            photo with caliper measurements.
          </span>
        </div>
        <Link
          href="/match-by-photo"
          className="shrink-0 rounded-[2px] border border-[#006837] bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#006837] transition hover:bg-[#eef6f1]"
        >
          Upload Photo to Match
        </Link>
      </div>
    </div>
  );
}
