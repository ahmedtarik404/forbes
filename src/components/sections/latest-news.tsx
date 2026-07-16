import { ArticleCard } from "@/components/cards/article-card";
import { HorizontalArticleCard } from "@/components/cards/horizontal-article-card";
import { VideoCard } from "@/components/cards/video-card";
import { Section } from "@/components/ui/section";
import {
  latestNewsFeature,
  latestNewsMore,
  latestNewsSide,
} from "@/data/latest-news";

export function LatestNews() {
  return (
    <Section title="Latest News" viewAllHref="/latest">
      <div className="flex flex-col gap-[30px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-16">
          <div className="lg:flex-1">
            <VideoCard article={latestNewsFeature} />
          </div>
          <div className="flex flex-col gap-[30px] lg:flex-1">
            {latestNewsSide.map((article) => (
              <HorizontalArticleCard key={article.href} article={article} />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
          {latestNewsMore.map((article) => (
            <ArticleCard key={article.href} article={article} />
          ))}
        </div>
      </div>
    </Section>
  );
}
