import Link from "next/link";
import { ArticleMeta } from "@/components/cards/article-meta";
import { CardImage } from "@/components/cards/card-image";
import type { Article } from "@/types/article";

interface ArticleCardProps {
  article: Article;
  priority?: boolean;
  headingLevel?: "h2" | "h3";
}

/** Vertical news card: image on top, title + meta below. */
export function ArticleCard({
  article,
  priority,
  headingLevel: Heading = "h3",
}: ArticleCardProps) {
  return (
    <Link
      href={article.href}
      data-aos="fade-up"
      className="group flex flex-col gap-3.5"
    >
      <CardImage
        src={article.image}
        alt={article.imageAlt}
        sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
        className="aspect-21/13 rounded"
        priority={priority}
      />
      <div className="flex flex-col gap-[7px]">
        <Heading className="text-body-lg font-medium">{article.title}</Heading>
        <ArticleMeta article={article} />
      </div>
    </Link>
  );
}
