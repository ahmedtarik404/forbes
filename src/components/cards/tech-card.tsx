import Link from "next/link";
import { CardImage } from "@/components/cards/card-image";
import { MetaTitle } from "@/components/cards/meta-title";
import type { Article } from "@/types/article";

interface TechCardProps {
  article: Article;
}

/** Vertical news card with the meta line above the title. */
export function TechCard({ article }: TechCardProps) {
  return (
    <Link
      href={article.href}
      data-aos="fade-up"
      className="group flex flex-col gap-2"
    >
      <CardImage
        src={article.image}
        alt={article.imageAlt}
        sizes="(min-width: 1024px) 308px, (min-width: 640px) 50vw, 100vw"
        className="aspect-31/25 rounded-lg"
      />
      <MetaTitle article={article} />
    </Link>
  );
}
