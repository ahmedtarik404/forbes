import Link from "next/link";
import { CardImage } from "@/components/cards/card-image";
import { InlineMeta } from "@/components/ui/inline-meta";
import type { Podcast } from "@/types/article";

interface PodcastCardProps {
  podcast: Podcast;
}

/** Podcast teaser: portrait cover on the left, title + summary + duration·host meta. */
export function PodcastCard({ podcast }: PodcastCardProps) {
  return (
    <Link
      href={podcast.href}
      data-aos="fade-up"
      className="group flex items-center gap-3.5"
    >
      <CardImage
        src={podcast.image}
        alt={podcast.imageAlt}
        sizes="(min-width: 1024px) 170px, (min-width: 768px) 150px, (min-width: 360px) 130px, 88px"
        className="aspect-17/20 w-[88px] shrink-0 rounded min-[360px]:w-[130px] md:w-[150px] lg:w-[170px]"
      />
      <div className="flex flex-1 flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h3 className="text-body-lg leading-[27px]">{podcast.title}</h3>
          <p className="text-body-sm font-light">{podcast.description}</p>
        </div>
        <InlineMeta items={[podcast.duration, podcast.author]} />
      </div>
    </Link>
  );
}
