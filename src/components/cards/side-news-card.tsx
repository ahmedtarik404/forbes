import Link from "next/link";
import { CardImage } from "@/components/cards/card-image";
import { MetaTitle } from "@/components/cards/meta-title";
import type { Article } from "@/types/article";

interface SideNewsCardProps {
  article: Article;
}

/** Compact card with the image on the left and meta-above-title on the right. */
export function SideNewsCard({ article }: SideNewsCardProps) {
  return (
    <Link
      href={article.href}
      data-aos="fade-up"
      className="group flex items-center gap-3.5"
    >
      <CardImage
        src={article.image}
        alt={article.imageAlt}
        sizes="(min-width: 640px) 197px, (min-width: 360px) 130px, 88px"
        className="aspect-197/182 w-[88px] shrink-0 rounded-lg min-[360px]:w-[130px] sm:w-[197px]"
      />
      <MetaTitle article={article} className="flex-1" />
    </Link>
  );
}
