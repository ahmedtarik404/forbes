import Link from "next/link";
import { ArticleMeta } from "@/components/cards/article-meta";
import { CardImage } from "@/components/cards/card-image";
import { PlayIcon } from "@/components/ui/icons";
import type { Article } from "@/types/article";

interface VideoCardProps {
  article: Article;
}

/** Full-bleed teaser with a play affordance and a gradient-scrim caption. */
export function VideoCard({ article }: VideoCardProps) {
  return (
    <Link
      href={article.href}
      aria-label={article.title}
      data-aos="fade-up"
      className="group block rounded"
    >
      <CardImage
        src={article.image}
        alt={article.imageAlt}
        sizes="(min-width: 1024px) 628px, 100vw"
        className="aspect-628/490 w-full rounded"
      >
        <span className="absolute inset-0 bg-linear-to-b from-transparent to-black/60" />

        {article.hasVideo && (
          <span className="group-hover:bg-brand absolute top-1/2 left-1/2 flex size-[60px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 backdrop-blur-[5px] transition-colors duration-300">
            <PlayIcon className="h-[21px] w-4 translate-x-0.5 text-white" />
          </span>
        )}

        <div className="absolute inset-x-4 bottom-4 flex flex-col gap-[11px] text-white lg:inset-x-[30px] lg:bottom-[30px]">
          <h3 className="text-[18px] leading-tight font-medium underline decoration-from-font md:text-[20px] lg:text-[22px] lg:leading-[33.6px]">
            {article.title}
          </h3>
          <ArticleMeta article={article} />
        </div>
      </CardImage>
    </Link>
  );
}
