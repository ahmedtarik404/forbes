import Link from "next/link";
import { CardImage } from "@/components/cards/card-image";
import { formatArticleDate } from "@/lib/format";
import type { FeaturedStory } from "@/types/article";

interface FeaturedOverlayCardProps {
  article: FeaturedStory;
}

export function FeaturedOverlayCard({ article }: FeaturedOverlayCardProps) {
  const { image, imageAlt, title, author, authorRole, publishedAt, href } =
    article;

  return (
    <Link
      href={href}
      aria-label={title}
      data-aos="fade-up"
      className="group block lg:relative lg:h-[588px] lg:overflow-hidden lg:rounded-lg"
    >
      <CardImage
        src={image}
        alt={imageAlt}
        sizes="(min-width: 1024px) 821px, 100vw"
        className="aspect-16/10 w-full rounded-lg lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
      />

      <div className="bg-surface mt-4 flex flex-col rounded-lg p-5 lg:absolute lg:top-1/2 lg:left-[2.44%] lg:mt-0 lg:h-[548px] lg:w-[49.7%] lg:-translate-y-1/2">
        <time
          dateTime={publishedAt}
          className="bg-ink text-caption text-surface inline-flex w-fit items-center rounded-lg px-5 py-2 font-medium"
        >
          {formatArticleDate(publishedAt)}
        </time>
        <h3 className="mt-4 text-[22px] leading-tight font-medium lg:text-[26px] lg:leading-8">
          {title}
        </h3>
        <p className="text-body-sm mt-6 underline decoration-from-font lg:mt-auto lg:mb-20">
          by. {author} / {authorRole}
        </p>
      </div>
    </Link>
  );
}
