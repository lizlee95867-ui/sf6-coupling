import type { ProductSingle } from "@/app/products/product-single-types";
import type { Post } from "@/lib/wordpress.d";

export type ArticleHeading = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type QuickReadingData = {
  summary: string;
  keyPoints: string[];
  readingMinutes: number;
  sectionCount: number;
};

export function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) =>
      String.fromCodePoint(parseInt(hex, 16))
    )
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#039;|&apos;/gi, "'")
    .replace(/&ndash;/gi, "–")
    .replace(/&mdash;/gi, "—")
    .replace(/&rsquo;/gi, "’")
    .replace(/&lsquo;/gi, "‘")
    .replace(/&rdquo;/gi, "”")
    .replace(/&ldquo;/gi, "“")
    .replace(/&hellip;/gi, "…")
    .replace(/\s+/g, " ")
    .trim();
}

export function stripHtmlToText(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, " "));
}

function slugifyHeading(text: string): string {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
  return base || "section";
}

/**
 * Extracts h2/h3 headings from WordPress HTML and injects deterministic unique IDs
 * so the sticky left Article Outline can scroll-spy and jump cleanly.
 */
export function parseArticleContent(rawHtml: string): {
  processedHtml: string;
  headings: ArticleHeading[];
  readingMinutes: number;
} {
  const headings: ArticleHeading[] = [];
  const usedIds = new Map<string, number>();

  const withHeadingIds = rawHtml.replace(
    /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (fullMatch, levelStr: string, attrs: string, innerHtml: string) => {
      const level = Number(levelStr) as 2 | 3;
      const text = stripHtmlToText(innerHtml);
      if (!text) return fullMatch;

      const existingIdMatch = attrs.match(/\bid=["']([^"']+)["']/i);
      const rawId = existingIdMatch ? existingIdMatch[1] : slugifyHeading(text);
      const seenCount = usedIds.get(rawId) ?? 0;
      usedIds.set(rawId, seenCount + 1);
      const uniqueId = seenCount === 0 ? rawId : `${rawId}-${seenCount + 1}`;

      headings.push({ id: uniqueId, text, level });

      if (existingIdMatch) {
        return `<h${level}${attrs}>${innerHtml}</h${level}>`;
      }
      return `<h${level} id="${uniqueId}"${attrs}>${innerHtml}</h${level}>`;
    }
  );

  // Strip hardcoded pixel width/height inline styles on WordPress <figure> / <img>
  // so body images scale smoothly within the article column on all viewports
  // while preserving HTML width/height attributes for zero-CLS aspect ratio.
  const processedHtml = withHeadingIds.replace(
    /<(figure|img)\b([^>]*)>/gi,
    (fullTag, tagName: string, attrs: string) => {
      const cleanedAttrs = attrs.replace(
        /\sstyle=(["'])([\s\S]*?)\1/gi,
        (_m, quote: string, styleBody: string) => {
          const remaining = styleBody
            .split(";")
            .map((decl) => decl.trim())
            .filter(
              (decl) =>
                decl &&
                !/^(?:width|min-width|height|min-height)\s*:/i.test(decl)
            )
            .join("; ");
          return remaining ? ` style=${quote}${remaining}${quote}` : "";
        }
      );
      return `<${tagName}${cleanedAttrs}>`;
    }
  );

  const plainText = stripHtmlToText(rawHtml);
  const wordCount = plainText ? plainText.split(/\s+/).length : 0;
  const readingMinutes = Math.max(2, Math.ceil(wordCount / 220));

  return { processedHtml, headings, readingMinutes };
}

/**
 * Builds per-article Quick Reading summary & key takeaways automatically
 * from each article's excerpt, lead paragraphs, and top-level headings.
 */
export function extractQuickReading(
  post: Post,
  headings: ArticleHeading[],
  readingMinutes: number
): QuickReadingData {
  const rawExcerpt = stripHtmlToText(post.excerpt?.rendered || "");
  let summary = rawExcerpt;

  if (!summary || summary.length < 40) {
    const firstParagraphMatch = (post.content?.rendered || "").match(
      /<p[^>]*>([\s\S]*?)<\/p>/i
    );
    summary = firstParagraphMatch
      ? stripHtmlToText(firstParagraphMatch[1])
      : stripHtmlToText(post.title?.rendered || "");
  }

  if (summary.length > 240) {
    summary = `${summary.slice(0, 237).replace(/\s+\S*$/, "")}…`;
  }

  const h2Headings = headings.filter((h) => h.level === 2);
  const candidateHeadings = h2Headings.length >= 3 ? h2Headings : headings;
  const keyPoints = candidateHeadings.slice(0, 4).map((h) => h.text);

  return {
    summary,
    keyPoints,
    readingMinutes,
    sectionCount: headings.length,
  };
}

/**
 * Scores and picks the most relevant SF6 products for a given article
 * based on explicit model mentions and technical keyword relevance.
 */
export function matchRelatedProducts(
  post: Post,
  allProducts: ProductSingle[],
  limit: number = 3
): ProductSingle[] {
  const haystack = stripHtmlToText(
    `${post.title?.rendered || ""} ${post.excerpt?.rendered || ""} ${post.content?.rendered || ""}`
  ).toLowerCase();

  const keywordWeights: Record<string, string[]> = {
    "SF6 Leakage & Monitoring": [
      "leak",
      "leakage",
      "room monitor",
      "ambient",
      "density",
      "monitoring",
      "ndir",
      "sensor",
      "underground",
      "confined",
      "oxygen",
    ],
    "SF6 Analysis": [
      "analysis",
      "analyzer",
      "purity",
      "moisture",
      "dew point",
      "decomposition",
      "so2",
      "h2s",
      "pump-back",
      "gas quality",
    ],
    "SF6 Recovery": [
      "recovery",
      "recover",
      "handling",
      "evacuation",
      "service unit",
      "service cart",
      "offshore",
      "gis",
      "switchgear",
      "substation",
    ],
    "SF6 Treatment": [
      "treatment",
      "purification",
      "rectification",
      "regeneration",
      "reuse",
      "recycling",
      "workstation",
      "uhv",
      "centralized",
    ],
    "SF6 Filling": ["filling", "refilling", "weighing", "cylinder", "vacuum"],
    "Kitting & Valves": ["coupling", "hose", "valve", "pressure reducer", "filling set"],
  };

  const scored = allProducts.map((product) => {
    let score = 0;
    const modelLower = product.model.toLowerCase();
    const nameWords = product.name
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length > 3);

    // Highest weight for explicit model mentions inside the article
    if (haystack.includes(modelLower)) {
      score += 120;
    }

    // Category technical keyword matching
    const catKeywords = keywordWeights[product.category] || [];
    for (const kw of catKeywords) {
      if (haystack.includes(kw)) score += 8;
    }

    // Product title word overlap
    for (const w of nameWords) {
      if (haystack.includes(w)) score += 4;
    }

    // Flagship tie-breaker for balanced recommendations
    if (["LA913", "LL32", "LL34", "LR051", "LT300J"].includes(product.model)) {
      score += 3;
    }

    return { product, score };
  });

  scored.sort((a, b) => b.score - a.score);

  // Pick top products preferring distinct categories so recommendations cover the full workflow
  const selected: ProductSingle[] = [];
  const usedCategories = new Set<string>();

  for (const { product } of scored) {
    if (selected.length >= limit) break;
    if (!usedCategories.has(product.category)) {
      selected.push(product);
      usedCategories.add(product.category);
    }
  }

  for (const { product } of scored) {
    if (selected.length >= limit) break;
    if (!selected.includes(product)) {
      selected.push(product);
    }
  }

  return selected;
}
