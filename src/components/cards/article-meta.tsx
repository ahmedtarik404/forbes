import { ArticleDate } from "@/components/ui/article-date";
import { InlineMeta } from "@/components/ui/inline-meta";
import type { Article } from "@/types/article";

interface ArticleMetaProps {
  article: Article;
  className?: string;
}

export function ArticleMeta({ article, className }: ArticleMetaProps) {
  return (
    <InlineMeta
      className={className}
      items={[
        article.author ?? article.category,
        <ArticleDate key="date" iso={article.publishedAt} />,
      ]}
    />
  );
}
