import Link from "next/link";
import { CardImage } from "@/components/cards/card-image";
import type { CategoryHighlight } from "@/types/article";

interface CategoryCardProps {
  highlight: CategoryHighlight;
}

export function CategoryCard({ highlight }: CategoryCardProps) {
  return (
    <Link href={highlight.href} className="group flex items-center gap-2.5">
      <CardImage
        src={highlight.image}
        alt={highlight.imageAlt}
        sizes="84px"
        className="size-[84px] shrink-0 rounded"
      />
      <div className="flex flex-col gap-1.5">
        <span className="text-body-sm leading-tight font-semibold uppercase">
          {highlight.label}
        </span>
        <span className="text-caption font-medium">
          {highlight.description}
        </span>
      </div>
    </Link>
  );
}
