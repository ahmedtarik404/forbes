import type { Metadata } from "next";
import { ArticleListing } from "@/components/sections/article-listing";
import { JsonLd } from "@/components/seo/json-ld";
import { getLatestArticles } from "@/data/categories";
import { siteConfig } from "@/lib/site";
import { categoryJsonLd } from "@/lib/structured-data";

const TITLE = "Latest News";
const DESCRIPTION =
  "The latest stories from across Forbes Middle East — updated as news breaks.";

// Re-generate in the background so the feed stays fresh once articles come from a live CMS (ISR).
export const revalidate = 300;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/latest" },
  openGraph: {
    title: `${TITLE} | ${siteConfig.name}`,
    description: DESCRIPTION,
    url: "/latest",
    type: "website",
  },
};

export default function LatestPage() {
  const articles = getLatestArticles();

  return (
    <>
      <JsonLd
        data={categoryJsonLd({
          slug: "latest",
          name: TITLE,
          description: DESCRIPTION,
          articles,
        })}
      />
      <ArticleListing title={TITLE} articles={articles} />
    </>
  );
}
