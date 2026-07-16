import { HeroSection } from "@/components/sections/hero-section";
import { LatestNews } from "@/components/sections/latest-news";
import { Podcasts } from "@/components/sections/podcasts";
import { TechnologyNews } from "@/components/sections/technology-news";
import { WorldNews } from "@/components/sections/world-news";

export default function HomePage() {
  return (
    <div className="pb-8 md:pb-12 lg:pb-[100px]">
      <HeroSection />
      <LatestNews />
      <WorldNews />
      <TechnologyNews />
      <Podcasts />
    </div>
  );
}
