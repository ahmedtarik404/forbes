import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { siteConfig } from "@/lib/site";

/** Lists the home page, every category listing and every article so crawlers can discover them. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const home: MetadataRoute.Sitemap[number] = {
    url: siteConfig.url,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1,
  };

  const categoryPages = categories.map((category) => ({
    url: `${siteConfig.url}/${category.slug}`,
    lastModified: now,
    changeFrequency: "hourly" as const,
    priority: 0.8,
  }));

  const articlePages = categories.flatMap((category) =>
    category.articles.map((article) => ({
      url: `${siteConfig.url}${article.href}`,
      lastModified: new Date(article.publishedAt),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  );

  return [home, ...categoryPages, ...articlePages];
}
