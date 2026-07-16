import { ArticleMeta } from "@/components/cards/article-meta";
import { cn } from "@/lib/utils";
import type { Article } from "@/types/article";

interface MetaTitleProps {
  article: Article;
  className?: string;
}

/** Meta line (author or category, then date) stacked above the article title. */
export function MetaTitle({ article, className }: MetaTitleProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <ArticleMeta article={article} />
      <h3 className="text-body-lg font-medium">{article.title}</h3>
    </div>
  );
}
