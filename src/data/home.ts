import type { CategoryHighlight, FeaturedArticle } from "@/types/article";

export const categoryHighlights: CategoryHighlight[] = [
  {
    label: "World News",
    description: "Economic policies are shaping international markets",
    href: "/world-news",
    image: "/images/highlight-world-news.png",
    imageAlt: "Demonstrators holding placards at an economic protest",
  },
  {
    label: "Technology",
    description: "The latest trends in AI and innovation",
    href: "/technology",
    image: "/images/highlight-technology.png",
    imageAlt: "Glowing abstract neural-network visualization",
  },
  {
    label: "Health",
    description: "Analyzing the effects of global health policies",
    href: "/health",
    image: "/images/highlight-health.png",
    imageAlt: "Close-up of a vaccination being administered",
  },
  {
    label: "Sports",
    description: "Affect the integrity and future of professional sports",
    href: "/sports",
    image: "/images/highlight-sports.png",
    imageAlt: "Athlete competing at a professional sporting event",
  },
];

export const featuredArticle: FeaturedArticle = {
  category: "Culture",
  author: "Guy Hawkins",
  title:
    "A deep dive into the influence of cultural movements on contemporary society",
  href: "/culture/influence-of-cultural-movements",
  image: "/images/featured-culture.jpg",
  imageAlt:
    "The dome of St. Peter's Basilica in Vatican City against a blue sky",
  publishedAt: "2024-09-09",
  readMinutes: 6,
  isLive: true,
};
