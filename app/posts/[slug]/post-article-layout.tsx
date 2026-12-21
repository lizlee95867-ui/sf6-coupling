"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  ListTree,
  Mail,
  Package,
  Send,
  User,
} from "lucide-react";
import { siteConfig } from "@/site.config";
import type { ProductSingle } from "@/app/products/product-single-types";
import type { ArticleHeading, QuickReadingData } from "@/lib/post-helpers";

export type RelatedPostCard = {
  id: number;
  slug: string;
  title: string;
  date: string;
  image?: string;
  category?: string;
};

type PostArticleLayoutProps = {
  postSlug: string;
  title: string;
  dateFormatted: string;
  author?: { id: number; name: string };
  category?: { id: number; name: string };
  tags: Array<{ id: number; name: string }>;
  featuredImage?: { url: string; alt: string };
  processedHtml: string;
  headings: ArticleHeading[];
  quickReading: QuickReadingData;
  relatedProducts: ProductSingle[];
  relatedPosts: RelatedPostCard[];
};

export function PostArticleLayout({
  postSlug,
  title,
  dateFormatted,
  author,
  category,
  tags,
  featuredImage,
  processedHtml,
  headings,
  quickReading,
  relatedProducts,
  relatedPosts,
}: PostArticleLayoutProps) {
  const [activeHeadingId, setActiveHeadingId] = useState<string>(
    headings[0]?.id || ""
  );
  const [readProgress, setReadProgress] = useState(0);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  // Scroll-spy for left sticky Article Outline + reading progress indicator
  useEffect(() => {
    const updateScroll = () => {
      const articleEl = document.getElementById("article-main-body");
      if (articleEl) {
        const rect = articleEl.getBoundingClientRect();
        const total = Math.max(1, articleEl.offsetHeight - window.innerHeight * 0.55);
        const passed = Math.min(total, Math.max(0, -rect.top + 180));
        setReadProgress(Math.round((passed / total) * 100));
      }

      if (headings.length === 0) return;
      const offset = 190;
      let currentId = headings[0].id;
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          currentId = h.id;
        } else {
          break;
        }
      }
      setActiveHeadingId(currentId);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [headings]);

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    setActiveHeadingId(id);
    setMobileTocOpen(false);
    const y = el.getBoundingClientRect().top + window.scrollY - 165;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  };

  return (
    <div className="bg-[#f8fafc] text-slate-800">
      {/* Breadcrumb Bar */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-slate-200 bg-white"
      >
        <div className="mx-auto flex max-w-[1600px] items-center gap-2 overflow-x-auto whitespace-nowrap px-5 py-3 text-xs text-slate-600 sm:px-8 lg:px-10">
          <Link href="/" className="hover:text-[#003a79]">
            Home
          </Link>
          <span>/</span>
          <Link href="/posts" className="hover:text-[#003a79]">
            Knowledge
          </Link>
          {category && (
            <>
              <span>/</span>
              <Link
                href={`/posts?category=${category.id}`}
                className="hover:text-[#003a79]"
              >
                {category.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="truncate font-semibold text-[#003a79]">{title}</span>
        </div>
      </nav>

      {/* Top Hero Header + Featured Image (Left) + Quick Reading (Right) */}
      <header className="border-b border-slate-200 bg-white pb-10 pt-8 sm:pb-12 sm:pt-10">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
          {/* Meta & Title */}
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
              {category && (
                <Link
                  href={`/posts?category=${category.id}`}
                  className="rounded-full bg-sky-50 px-3 py-1 text-[#003a79] transition hover:bg-sky-100"
                >
                  {category.name}
                </Link>
              )}
              <span className="inline-flex items-center gap-1.5 text-slate-500">
                <Calendar size={13} className="text-[#00a6df]" />
                {dateFormatted}
              </span>
              {author?.name && (
                <Link
                  href={`/posts?author=${author.id}`}
                  className="inline-flex items-center gap-1.5 text-slate-500 hover:text-[#003a79]"
                >
                  <User size={13} className="text-[#00a6df]" />
                  {author.name}
                </Link>
              )}
              <span className="inline-flex items-center gap-1.5 text-slate-500">
                <Clock size={13} className="text-[#00a6df]" />
                {quickReading.readingMinutes} min read
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-black leading-[1.15] tracking-tight text-[#071b3d] sm:text-4xl lg:text-[42px]">
              {title}
            </h1>
          </div>

          {/* Top Split: Featured Image (Left 8 cols) + Quick Reading Card (Right 4 cols) */}
          <div className="mt-7 grid gap-6 lg:grid-cols-12 lg:items-stretch">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#061c3f] shadow-sm lg:col-span-8">
              {featuredImage?.url ? (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 lg:h-full lg:min-h-[360px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={featuredImage.url}
                    alt={featuredImage.alt || title}
                    width={1200}
                    height={675}
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-gradient-to-br from-[#051a3c] via-[#003a79] to-[#0284c7] p-8 text-center text-white lg:h-full lg:min-h-[360px]">
                  <BookOpen size={44} className="text-cyan-300" />
                  <p className="mt-4 max-w-xl text-xl font-black leading-snug">
                    {title}
                  </p>
                </div>
              )}
            </div>

            {/* Quick Reading Box */}
            <aside
              aria-label="Quick Reading"
              className="flex flex-col overflow-hidden rounded-2xl border border-sky-200/90 bg-gradient-to-b from-[#f4f9fd] to-white shadow-sm lg:col-span-4"
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-[#003a79] via-[#0077b6] to-[#00a6df]" />
              <div className="p-5 sm:p-6">
                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#003a79]">
                  <BookOpen size={16} className="text-[#00a6df]" />
                  Quick Reading
                </span>

                <p className="mt-3.5 text-sm leading-6 text-slate-700">
                  {quickReading.summary}
                </p>

                {quickReading.keyPoints.length > 0 && (
                  <div className="mt-5 border-t border-slate-200/80 pt-4">
                    <p className="text-xs font-bold text-slate-500">
                      Key Points
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {quickReading.keyPoints.map((point) => {
                        const matched = headings.find((h) => h.text === point);
                        return (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-xs font-semibold leading-5 text-[#0b1b3d]"
                          >
                            <CheckCircle2
                              size={14}
                              className="mt-0.5 shrink-0 text-[#00a6df]"
                            />
                            {matched ? (
                              <button
                                type="button"
                                onClick={() => scrollToHeading(matched.id)}
                                className="text-left transition hover:text-[#003a79] hover:underline"
                              >
                                {point}
                              </button>
                            ) : (
                              <span>{point}</span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </header>

      {/* Main 3-Column Sticky Content Area */}
      <div className="mx-auto max-w-[1600px] px-5 py-10 sm:px-8 lg:px-10 lg:py-12">
        {/* Mobile Collapsible Article Outline */}
        {headings.length > 0 && (
          <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs lg:hidden">
            <button
              type="button"
              onClick={() => setMobileTocOpen((prev) => !prev)}
              aria-expanded={mobileTocOpen}
              className="flex w-full items-center justify-between px-5 py-3.5 text-left text-sm font-extrabold text-[#071b3d]"
            >
              <span className="inline-flex items-center gap-2">
                <ListTree size={16} className="text-[#00a6df]" />
                Article Outline ({headings.length})
              </span>
              <ChevronDown
                size={18}
                className={`text-slate-500 transition-transform ${
                  mobileTocOpen ? "rotate-180 text-[#003a79]" : ""
                }`}
              />
            </button>
            {mobileTocOpen && (
              <nav
                aria-label="Mobile article outline"
                className="border-t border-slate-100 px-4 py-3"
              >
                <ul className="space-y-1">
                  {headings.map((h) => (
                    <li key={h.id}>
                      <button
                        type="button"
                        onClick={() => scrollToHeading(h.id)}
                        className={`block w-full rounded-lg px-3 py-1.5 text-left text-xs leading-5 transition ${
                          h.level === 3 ? "pl-6" : "font-bold"
                        } ${
                          activeHeadingId === h.id
                            ? "bg-sky-50 text-[#003a79]"
                            : "text-slate-600 hover:bg-slate-50 hover:text-[#003a79]"
                        }`}
                      >
                        {h.text}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* LEFT STICKY SIDEBAR: Article Outline (文章大纲) */}
          <aside
            aria-label="Article Outline"
            className="hidden lg:sticky lg:top-[156px] lg:col-span-3 lg:block lg:self-start"
          >
            <div className="flex max-h-[calc(100vh-176px)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
              <div className="border-b border-slate-100 px-5 py-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="inline-flex items-center gap-2 text-sm font-extrabold text-[#071b3d]">
                    <ListTree size={16} className="text-[#00a6df]" />
                    Article Outline
                  </h2>
                  <span className="text-[11px] font-bold text-[#00a6df]">
                    {readProgress}%
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#003a79] to-[#00a6df] transition-all duration-150"
                    style={{ width: `${readProgress}%` }}
                  />
                </div>
              </div>

              <nav
                aria-label="Table of contents"
                className="overflow-y-auto px-3 py-3"
              >
                {headings.length > 0 ? (
                  <ul className="space-y-1">
                    {headings.map((h) => {
                      const isActive = activeHeadingId === h.id;
                      return (
                        <li key={h.id}>
                          <button
                            type="button"
                            onClick={() => scrollToHeading(h.id)}
                            className={`block w-full rounded-lg border-l-2 py-2 pr-3 text-left text-xs leading-5 transition ${
                              h.level === 3 ? "pl-6" : "pl-3 font-bold"
                            } ${
                              isActive
                                ? "border-[#00a6df] bg-sky-50/90 text-[#003a79]"
                                : "border-transparent text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-[#003a79]"
                            }`}
                          >
                            {h.text}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="px-2 py-2 text-xs text-slate-500">
                    Full article view
                  </p>
                )}
              </nav>

              <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-3">
                <Link
                  href="/posts"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#003a79] hover:text-[#00a6df]"
                >
                  <ArrowLeft size={13} />
                  All Knowledge Articles
                </Link>
              </div>
            </div>
          </aside>

          {/* CENTER COLUMN: Article Content */}
          <article
            id="article-main-body"
            className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-6 lg:p-10"
          >
            <div
              className="article-prose prose prose-slate max-w-none prose-headings:scroll-mt-44 prose-headings:font-black prose-headings:tracking-tight prose-headings:text-[#071b3d] prose-h2:mt-10 prose-h2:border-b prose-h2:border-slate-100 prose-h2:pb-2.5 prose-h2:text-2xl prose-h3:mt-7 prose-h3:text-xl prose-h3:text-[#003a79] prose-p:leading-8 prose-p:text-slate-700 prose-a:font-semibold prose-a:text-[#003a79] prose-a:underline-offset-4 hover:prose-a:text-[#00a6df] prose-strong:text-[#0b1b3d] prose-blockquote:rounded-r-xl prose-blockquote:border-l-4 prose-blockquote:border-[#00a6df] prose-blockquote:bg-[#f4f8fc] prose-blockquote:py-3 prose-blockquote:pr-5 prose-blockquote:not-italic prose-li:leading-7 prose-li:text-slate-700 prose-img:my-6 prose-img:h-auto prose-img:max-w-full prose-img:rounded-xl prose-img:border prose-img:border-slate-200 prose-img:shadow-xs prose-table:block prose-table:overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: processedHtml }}
            />

            {/* Article Footer: Tags + Back Link */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
              <div className="flex flex-wrap items-center gap-2">
                {tags.map((tag) => (
                  <Link
                    key={tag.id}
                    href={`/posts?tag=${tag.id}`}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-[#003a79] hover:text-[#003a79]"
                  >
                    #{tag.name}
                  </Link>
                ))}
              </div>
              <Link
                href="/posts"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#003a79] hover:text-[#00a6df]"
              >
                <ArrowLeft size={15} />
                Back to SF6 Knowledge
              </Link>
            </div>
          </article>

          {/* RIGHT STICKY SIDEBAR: 1. Related Products -> 2. Related Articles -> 3. Contact Form */}
          <aside
            aria-label="Related resources and inquiry"
            className="lg:sticky lg:top-[156px] lg:col-span-3 lg:self-start"
          >
            <div className="space-y-5 lg:max-h-[calc(100vh-176px)] lg:overflow-y-auto lg:pr-1">
              {/* 1. Related Products (相关产品) */}
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <h2 className="inline-flex items-center gap-2 text-sm font-extrabold text-[#071b3d]">
                    <Package size={16} className="text-[#00a6df]" />
                    Related Products
                  </h2>
                  <Link
                    href="/products"
                    className="text-[11px] font-bold text-[#003a79] hover:text-[#00a6df]"
                  >
                    All →
                  </Link>
                </div>

                <div className="mt-3.5 space-y-3">
                  {relatedProducts.map((product) => (
                    <Link
                      key={product.slug}
                      href={`/products/${product.slug}`}
                      className="group flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 transition hover:border-sky-300 hover:bg-sky-50/50"
                    >
                      <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white p-1">
                        <Image
                          src={product.images[0]}
                          alt={`${product.model} ${product.name}`}
                          width={128}
                          height={112}
                          sizes="64px"
                          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-extrabold text-[#00a6df]">
                          {product.model}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-xs font-bold leading-4 text-[#071b3d] group-hover:text-[#003a79]">
                          {product.name}
                        </p>
                      </div>
                      <ArrowRight
                        size={14}
                        className="shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#003a79]"
                      />
                    </Link>
                  ))}
                </div>
              </section>

              {/* 2. Related Articles (相关文章) */}
              {relatedPosts.length > 0 && (
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <h2 className="inline-flex items-center gap-2 text-sm font-extrabold text-[#071b3d]">
                      <FileText size={16} className="text-[#00a6df]" />
                      Related Articles
                    </h2>
                    <Link
                      href="/posts"
                      className="text-[11px] font-bold text-[#003a79] hover:text-[#00a6df]"
                    >
                      More →
                    </Link>
                  </div>

                  <div className="mt-3.5 space-y-3">
                    {relatedPosts.map((item) => (
                      <Link
                        key={item.id}
                        href={`/posts/${item.slug}`}
                        className="group flex items-start gap-3 rounded-xl border border-slate-100 p-2 transition hover:border-sky-300 hover:bg-slate-50"
                      >
                        {item.image && (
                          <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={item.image}
                              alt={item.title}
                              width={128}
                              height={112}
                              loading="lazy"
                              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-xs font-bold leading-4 text-[#071b3d] group-hover:text-[#003a79]">
                            {item.title}
                          </p>
                          <p className="mt-1 text-[11px] font-medium text-slate-400">
                            {item.date}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {/* 3. Contact Form (联系表单) */}
              <section
                id="post-contact-form"
                className="scroll-mt-44 rounded-2xl border border-blue-200 bg-gradient-to-b from-[#f3f8fd] to-white p-5 shadow-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#003a79] text-white">
                    <Mail size={15} />
                  </span>
                  <div>
                    <h2 className="text-sm font-extrabold text-[#071b3d]">
                      Need Technical Advice?
                    </h2>
                    <p className="text-[11px] font-medium text-slate-500">
                      Talk directly with our SF6 engineers
                    </p>
                  </div>
                </div>

                <form
                  method="POST"
                  action="/api/inquiry"
                  className="mt-4 space-y-2.5"
                >
                  <input
                    type="hidden"
                    name="from_company"
                    value={siteConfig.brand.legalName}
                  />
                  <input
                    type="hidden"
                    name="referer"
                    value={`${siteConfig.site_domain}/posts/${postSlug}`}
                  />
                  <input
                    type="hidden"
                    name="product_name"
                    value={`Article Inquiry: ${title}`}
                  />
                  <input
                    type="hidden"
                    name="success_path"
                    value="/inquiry/success"
                  />
                  <input type="hidden" name="failure_path" value="/contact" />

                  <div>
                    <label
                      htmlFor="post-inquiry-name"
                      className="sr-only"
                    >
                      Your Name
                    </label>
                    <input
                      id="post-inquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Your Name *"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs outline-none transition focus:border-[#00a6df] focus:ring-2 focus:ring-sky-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="post-inquiry-email"
                      className="sr-only"
                    >
                      Work Email
                    </label>
                    <input
                      id="post-inquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="Work Email *"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs outline-none transition focus:border-[#00a6df] focus:ring-2 focus:ring-sky-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="post-inquiry-content"
                      className="sr-only"
                    >
                      Project or Technical Inquiry
                    </label>
                    <textarea
                      id="post-inquiry-content"
                      name="content"
                      required
                      rows={3}
                      placeholder="Tell us about your SF6 application or equipment need *"
                      className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs outline-none transition focus:border-[#00a6df] focus:ring-2 focus:ring-sky-100"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#003a79] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#002554]"
                  >
                    <Send size={13} />
                    Send Technical Inquiry
                  </button>
                </form>
              </section>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
