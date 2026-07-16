import { ArticleCard } from "@/components/cards/article-card";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import type { Article } from "@/types/article";

interface ArticleListingProps {
  title: string;
  articles: Article[];
}

/** Page-level listing: an `h1` section header above a responsive grid of article cards.
 *  Shared by every category page and the `/latest` feed so their markup can't drift apart. */
export function ArticleListing({ title, articles }: ArticleListingProps) {
  return (
    <Container className="flex flex-col gap-6 px-4 pt-8 pb-8 md:gap-[30px] md:pt-12 md:pb-12 lg:px-8 lg:pt-[100px] lg:pb-[100px]">
      <SectionHeader as="h1" title={title} />
      <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
        {articles.map((article, index) => (
          <li key={article.href}>
            <ArticleCard
              article={article}
              priority={index === 0}
              headingLevel="h2"
            />
          </li>
        ))}
      </ul>
    </Container>
  );
}
