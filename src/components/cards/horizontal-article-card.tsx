import Link from "next/link";
import { ArticleMeta } from "@/components/cards/article-meta";
import { CardImage } from "@/components/cards/card-image";
import type { Article } from "@/types/article";

interface HorizontalArticleCardProps {
  article: Article;
}

/** News card with the text beside the image: stacks image-first on mobile. */
export function HorizontalArticleCard({ article }: HorizontalArticleCardProps) {
  return (
    <Link
      href={article.href}
      data-aos="fade-up"
      className="group flex flex-col-reverse gap-3.5 sm:flex-row sm:items-center sm:gap-[21px]"
    >
      <div className="flex flex-col gap-[11px] sm:flex-1">
        <h3 className="text-body-lg font-medium">{article.title}</h3>
        <ArticleMeta article={article} />
      </div>
      <CardImage
        src={article.image}
        alt={article.imageAlt}
        sizes="(min-width: 640px) 304px, 100vw"
        className="aspect-304/230 rounded sm:aspect-auto sm:h-[230px] sm:w-[304px] sm:shrink-0"
      />
    </Link>
  );
}
