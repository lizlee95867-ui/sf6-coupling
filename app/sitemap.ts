import { MetadataRoute } from "next";
import { getAllPostsForSitemap } from "@/lib/wordpress";
import { siteConfig } from "@/site.config";
import { catalogProducts } from "@/lib/catalog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let posts: Awaited<ReturnType<typeof getAllPostsForSitemap>> = [];
  try {
    posts = await getAllPostsForSitemap();
  } catch {
    // Graceful fallback if WordPress is unavailable at build time
  }

  const now = new Date();
  const staticPaths = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/catalog", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/cross-reference", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/know-how", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/match-by-photo", priority: 0.8, changeFrequency: "monthly" as const },
  ];

  const staticUrls: MetadataRoute.Sitemap = staticPaths.map((entry) => ({
    url: `${siteConfig.site_domain}${entry.path === "/" ? "" : entry.path}`,
    lastModified: now,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));

  const productUrls: MetadataRoute.Sitemap = catalogProducts.map((product) => ({
    url: `${siteConfig.site_domain}/products/${product.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const postUrls: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteConfig.site_domain}/posts/${post.slug}`,
    lastModified: new Date(post.modified),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticUrls, ...productUrls, ...postUrls];
}
