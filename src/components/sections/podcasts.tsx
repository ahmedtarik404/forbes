import { PodcastCard } from "@/components/cards/podcast-card";
import { Section } from "@/components/ui/section";
import { podcasts } from "@/data/podcasts";

export function Podcasts() {
  return (
    <Section title="Podcasts" viewAllHref="/podcast">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
        {podcasts.map((podcast) => (
          <PodcastCard key={podcast.href} podcast={podcast} />
        ))}
      </div>
    </Section>
  );
}
