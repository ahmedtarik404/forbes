import Image from "next/image";
import Link from "next/link";
import { ArticleDate } from "@/components/ui/article-date";
import { Badge } from "@/components/ui/badge";
import { InlineMeta } from "@/components/ui/inline-meta";
import { LiveBadge } from "@/components/ui/live-badge";
import { ReadMoreLink } from "@/components/ui/read-more-link";
import type { FeaturedArticle as FeaturedArticleData } from "@/types/article";

interface FeaturedArticleProps {
  article: FeaturedArticleData;
}

export function FeaturedArticle({ article }: FeaturedArticleProps) {
  return (
    <Link
      href={article.href}
      aria-label={article.title}
      className="group flex flex-col gap-6"
    >
      <div className="relative aspect-video w-full overflow-hidden rounded lg:aspect-1320/580">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          priority
          sizes="(min-width: 1384px) 1320px, 100vw"
          className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
        />
        {article.isLive && (
          <div className="absolute top-5 left-5">
            <LiveBadge />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
        <div className="flex flex-col gap-2.5 lg:max-w-[954px]">
          <div className="flex flex-wrap items-center gap-5">
            <Badge>{article.category}</Badge>
            <Badge>{article.author}</Badge>
          </div>
          <h1 className="text-h3 md:text-h2 font-medium lg:text-[36px] lg:leading-[49px]">
            {article.title}
          </h1>
        </div>

        <div className="flex items-center justify-between gap-6 lg:w-[156px] lg:flex-col lg:items-end lg:gap-7">
          <InlineMeta
            className="origin-right transition-transform duration-500 ease-out motion-safe:group-hover:scale-110"
            items={[
              <ArticleDate key="date" iso={article.publishedAt} />,
              `${article.readMinutes.toString().padStart(2, "0")} Minute`,
            ]}
          />
          <ReadMoreLink />
        </div>
      </div>
    </Link>
  );
}
