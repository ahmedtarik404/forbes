import { CategoryCard } from "@/components/cards/category-card";
import { FeaturedArticle } from "@/components/sections/featured-article";
import { Container } from "@/components/ui/container";
import { categoryHighlights, featuredArticle } from "@/data/home";

export function HeroSection() {
  return (
    <Container
      as="section"
      aria-label="Top stories"
      className="flex flex-col gap-6 px-4 pt-8 md:gap-[30px] md:pt-12 lg:px-8 lg:pt-[100px]"
    >
      <nav aria-label="Browse categories">
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 xl:grid-cols-4 xl:gap-x-[83px] xl:gap-y-0">
          {categoryHighlights.map((highlight) => (
            <li key={highlight.href}>
              <CategoryCard highlight={highlight} />
            </li>
          ))}
        </ul>
      </nav>

      <FeaturedArticle article={featuredArticle} />
    </Container>
  );
}
