import { TechCard } from "@/components/cards/tech-card";
import { Section } from "@/components/ui/section";
import { technologyNews } from "@/data/technology-news";

export function TechnologyNews() {
  return (
    <Section title="Technology News" viewAllHref="/technology">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[30px]">
        {technologyNews.map((article) => (
          <TechCard key={article.href} article={article} />
        ))}
      </div>
    </Section>
  );
}
