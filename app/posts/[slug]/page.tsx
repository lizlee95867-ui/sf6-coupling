import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { getPostBySlug, getPostsPaginated } from "@/lib/wordpress";
import { generateContentMetadata, stripHtml } from "@/lib/metadata";
import {
  decodeHtmlEntities,
  extractQuickReading,
  matchRelatedProducts,
  parseArticleContent,
  stripHtmlToText,
} from "@/lib/post-helpers";
import { JsonLd } from "@/components/seo/json-ld";
import { buildArticleGraph } from "@/lib/structured-data";
import productData from "@/data/product-singles.json";
import type { ProductSingle } from "@/app/products/product-single-types";
import {
  PostArticleLayout,
  type RelatedPostCard,
} from "./post-article-layout";

export const dynamic = "force-dynamic";

const allProducts = productData as ProductSingle[];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {};
  }

  return generateContentMetadata({
    title: decodeHtmlEntities(stripHtml(post.title.rendered)),
    description: decodeHtmlEntities(stripHtml(post.excerpt.rendered)),
    slug: post.slug,
    basePath: "posts",
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const author = post._embedded?.author?.[0];
  const featuredMedia = post._embedded?.["wp:featuredmedia"]?.[0];
  const category = post._embedded?.["wp:term"]?.[0]?.[0];
  const tags = (post._embedded?.["wp:term"]?.[1] ?? []).map((t) => ({
    id: t.id,
    name: decodeHtmlEntities(t.name),
  }));

  const cleanTitle = decodeHtmlEntities(stripHtml(post.title.rendered));
  const cleanDescription = decodeHtmlEntities(stripHtml(post.excerpt.rendered));
  const plainArticleText = stripHtmlToText(post.content.rendered);
  const wordCount = plainArticleText ? plainArticleText.split(/\s+/).length : undefined;
  const dateFormatted = new Date(post.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  // Parse headings & reading time for sticky left Article Outline and Quick Reading
  const { processedHtml, headings, readingMinutes } = parseArticleContent(
    post.content.rendered
  );
  const quickReading = extractQuickReading(post, headings, readingMinutes);

  // Match top 3 relevant SF6 products for this specific article
  const relatedProducts = matchRelatedProducts(post, allProducts, 3);

  // Fetch related WordPress articles (same category first, then recent fallback)
  const [sameCatRes, recentRes] = await Promise.all([
    category
      ? getPostsPaginated(1, 5, { category: String(category.id) })
      : Promise.resolve({ data: [], headers: { total: 0, totalPages: 0 } }),
    getPostsPaginated(1, 6),
  ]);

  const seenPostIds = new Set<number>([post.id]);
  const relatedPosts: RelatedPostCard[] = [];
  for (const candidate of [...sameCatRes.data, ...recentRes.data]) {
    if (seenPostIds.has(candidate.id)) continue;
    seenPostIds.add(candidate.id);
    const media = candidate._embedded?.["wp:featuredmedia"]?.[0];
    const cat = candidate._embedded?.["wp:term"]?.[0]?.[0];
    relatedPosts.push({
      id: candidate.id,
      slug: candidate.slug,
      title: decodeHtmlEntities(stripHtml(candidate.title.rendered)),
      date: new Date(candidate.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      image: media?.source_url,
      category: cat?.name,
    });
    if (relatedPosts.length >= 3) break;
  }

  return (
    <main>
      <JsonLd
        id={`post-schema-${post.id}`}
        data={buildArticleGraph({
          slug: post.slug,
          title: cleanTitle,
          description: cleanDescription,
          datePublished: post.date,
          dateModified: post.modified,
          wordCount,
          authorName: author?.name,
          category: category
            ? { id: category.id, name: decodeHtmlEntities(category.name) }
            : undefined,
          tags: tags.map((t) => t.name),
          imageUrl: featuredMedia?.source_url,
        })}
      />

      <PostArticleLayout
        postSlug={post.slug}
        title={cleanTitle}
        dateFormatted={dateFormatted}
        author={author ? { id: author.id, name: author.name } : undefined}
        category={
          category
            ? { id: category.id, name: decodeHtmlEntities(category.name) }
            : undefined
        }
        tags={tags}
        featuredImage={
          featuredMedia?.source_url
            ? {
                url: featuredMedia.source_url,
                alt: featuredMedia.alt_text || cleanTitle,
              }
            : undefined
        }
        processedHtml={processedHtml}
        headings={headings}
        quickReading={quickReading}
        relatedProducts={relatedProducts}
        relatedPosts={relatedPosts}
      />
    </main>
  );
}
