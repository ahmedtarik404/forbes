import type { Category } from "@/data/categories";
import { siteConfig } from "@/lib/site";
import type { Article } from "@/types/article";

const absolute = (path: string) => `${siteConfig.url}${path}`;

/**
 * schema.org JSON-LD for a category listing. Emits a `CollectionPage` whose `mainEntity`
 * is an `ItemList` of `NewsArticle`s (so Google can treat the page as a categorized news
 * collection) plus a `BreadcrumbList` for the Home → Category hierarchy.
 */
export function categoryJsonLd(category: Category) {
  const url = absolute(`/${category.slug}`);
  const publisher = {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: `${category.name} | ${siteConfig.name}`,
        description: category.description,
        isPartOf: {
          "@type": "WebSite",
          name: siteConfig.name,
          url: siteConfig.url,
        },
        about: { "@type": "Thing", name: category.name },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: category.articles.length,
          itemListElement: category.articles.map((article, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "NewsArticle",
              headline: article.title,
              url: absolute(article.href),
              image: absolute(article.image),
              datePublished: article.publishedAt,
              articleSection: category.name,
              author: {
                "@type": "Person",
                name: article.author ?? siteConfig.name,
              },
              publisher,
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          { "@type": "ListItem", position: 2, name: category.name, item: url },
        ],
      },
    ],
  };
}

/** SEO/OG description for an article, derived from its own data. */
export function articleDescription(article: Article): string {
  return `${article.title} — ${article.category} news, insight and analysis from ${siteConfig.name}.`;
}

/* schema.org JSON-LD for a single article: a `NewsArticle` (what Google News reads) */
export function articleJsonLd(article: Article) {
  const url = absolute(article.href);
  const categoryUrl = absolute(`/${article.categorySlug ?? ""}`);
  const publisher = {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsArticle",
        headline: article.title,
        description: articleDescription(article),
        image: [absolute(article.image)],
        datePublished: article.publishedAt,
        dateModified: article.publishedAt,
        articleSection: article.category,
        author: { "@type": "Person", name: article.author ?? siteConfig.name },
        publisher,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: article.category,
            item: categoryUrl,
          },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
    ],
  };
}
