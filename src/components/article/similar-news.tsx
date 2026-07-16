import { ArticleCard } from "@/components/cards/article-card";
import { SectionHeader } from "@/components/ui/section-header";
import type { Article } from "@/types/article";

interface SimilarNewsProps {
  articles: Article[];
}

export function SimilarNews({ articles }: SimilarNewsProps) {
  return (
    <section
      aria-labelledby="similar-news"
      className="flex flex-col gap-[30px]"
    >
      <SectionHeader as="h2" id="similar-news" title="Similar News" />
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
        {articles.map((article) => (
          <ArticleCard key={article.href} article={article} />
        ))}
      </div>
    </section>
  );
}
