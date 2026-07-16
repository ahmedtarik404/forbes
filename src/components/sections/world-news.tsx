import { FeaturedOverlayCard } from "@/components/cards/featured-overlay-card";
import { SideNewsCard } from "@/components/cards/side-news-card";
import { Section } from "@/components/ui/section";
import { worldNewsFeatured, worldNewsList } from "@/data/world-news";

export function WorldNews() {
  return (
    <Section title="World News" viewAllHref="/world-news">
      <div className="flex flex-col gap-[30px] lg:grid lg:grid-cols-[821fr_469fr] lg:items-center">
        <FeaturedOverlayCard article={worldNewsFeatured} />
        <div className="flex flex-col gap-[21px]">
          {worldNewsList.map((article) => (
            <SideNewsCard key={article.href} article={article} />
          ))}
        </div>
      </div>
    </Section>
  );
}
