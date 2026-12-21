import { MetadataRoute } from "next";
import { getAllPages, getAllPostsForSitemap } from "@/lib/wordpress";
import { siteConfig } from "@/site.config";
import productData from "@/data/product-singles.json";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, pages] = await Promise.all([
    getAllPostsForSitemap(),
    getAllPages(),
  ]);

  const generatedProductPaths = productData.map((product) => `/products/${product.slug}`);
  const staticPaths = [
    "/",
    "/about",
    "/contact",
    "/support-service",
    "/solutions",
    "/solutions/underground-gis",
    "/solutions/offshore-substations",
    "/solutions/cold-climate-substations",
    "/solutions/sf6-cylinder-storage",
    "/solutions/hydropower-substations",
    "/solutions/specialized-applications",
    "/sf6-calculator",
    "/products",
    "/products/sf6-recovery",
    "/products/sf6-treatment",
    "/products/mobile-sf6-vacuum-pump-unit",
    "/products/sf6-gas-analyzer",
    "/products/sf6-gas-filling-cart",
    "/products/sf6-gas-filling-kit",
    "/products/sf6-gas-fittings",
    "/products/sf6-leak-detector",
    "/products/sf6-regeneration-system",
    "/products/sf6-room-monitor",
    "/products/sf6-service-carts",
    "/projects/sf6-gas-handling-for-underground-substation",
    "/projects/sf6-use-for-gas-insulated-switchgear-manufacturers",
    "/projects/ultra-high-voltage-sf6-handling-equipment",
    "/projects/sf6-gas-handling-and-regeneration-base",
    "/posts",
    ...generatedProductPaths,
  ];

  const staticLastModifiedMap: Partial<Record<string, string>> = {
    "/": "2026-05-10",
    "/about": "2026-05-10",
    "/contact": "2026-05-10",
    "/support-service": "2026-11-13",
    "/solutions": "2026-12-04",
    "/solutions/underground-gis": "2026-12-04",
    "/solutions/offshore-substations": "2026-12-04",
    "/solutions/cold-climate-substations": "2026-12-04",
    "/solutions/sf6-cylinder-storage": "2026-12-04",
    "/solutions/hydropower-substations": "2026-12-16",
    "/solutions/specialized-applications": "2026-12-14",
    "/sf6-calculator": "2026-06-09",
    "/products": "2026-05-10",
    "/products/sf6-recovery": "2026-12-17",
    "/products/sf6-treatment": "2026-12-21",
    "/products/mobile-sf6-vacuum-pump-unit": "2026-05-10",
    "/products/sf6-gas-analyzer": "2026-05-10",
    "/products/sf6-gas-filling-cart": "2026-05-10",
    "/products/sf6-gas-filling-kit": "2026-05-10",
    "/products/sf6-gas-fittings": "2026-05-10",
    "/products/sf6-leak-detector": "2026-05-10",
    "/products/sf6-regeneration-system": "2026-05-10",
    "/products/sf6-room-monitor": "2026-05-10",
    "/products/sf6-service-carts": "2026-05-10",
    "/projects/sf6-gas-handling-for-underground-substation": "2026-05-10",
    "/projects/sf6-use-for-gas-insulated-switchgear-manufacturers": "2026-05-10",
    "/projects/ultra-high-voltage-sf6-handling-equipment": "2026-05-10",
    "/projects/sf6-gas-handling-and-regeneration-base": "2026-05-10",
    "/posts": "2026-05-10",
  };

  const staticUrls: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${siteConfig.site_domain}${path === "/" ? "" : path}`,
    lastModified: new Date(staticLastModifiedMap[path] ?? "2026-05-10"),
    changeFrequency:
      path === "/"
        ? "monthly"
        : path.startsWith("/posts")
          ? "weekly"
          : "monthly",
    priority:
      path === "/"
        ? 1
        : path === "/products" || path === "/solutions"
          ? 0.9
          : path.startsWith("/products/")
            ? 0.8
            : 0.7,
  }));

  const postUrls: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteConfig.site_domain}/posts/${post.slug}`,
    lastModified: new Date(post.modified),
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  const pageUrls: MetadataRoute.Sitemap = pages.map((page) => ({
    url: `${siteConfig.site_domain}/pages/${page.slug}`,
    lastModified: new Date(page.modified || page.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticUrls, ...postUrls, ...pageUrls];
}
