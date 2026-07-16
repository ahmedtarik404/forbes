import type { Article } from "@/types/article";

// Shared sample publish date (real data would vary per article).
const SAMPLE_DATE = "2024-09-09";

export const latestNewsFeature: Article = {
  category: "Business",
  title: "Riding the tide of innovation and inspiration",
  href: "/business/riding-the-tide-of-innovation",
  image: "/images/news-capitol.jpg",
  imageAlt: "The dome of the United States Capitol building",
  publishedAt: "2024-09-06",
  hasVideo: true,
};

export const latestNewsSide: Article[] = [
  {
    category: "World News",
    title: "The effects of geopolitical shifts on global security",
    href: "/world-news/effects-of-geopolitical-shifts-on-global-security",
    image: "/images/news-podium.jpg",
    imageAlt: "A speaker addressing an audience from a podium",
    publishedAt: SAMPLE_DATE,
  },
  {
    category: "Sports",
    title: "Affect the integrity and future of professional sports",
    href: "/sports/integrity-of-professional-sports",
    image: "/images/news-racing.png",
    imageAlt: "A driver behind the wheel of a professional race car",
    publishedAt: SAMPLE_DATE,
  },
];

export const latestNewsMore: Article[] = [
  {
    category: "Business",
    title: "Strategies for success in a competitive landscape",
    href: "/business/strategies-for-success",
    image: "/images/news-container-ship.jpg",
    imageAlt: "A container ship stacked with cargo at sea",
    publishedAt: SAMPLE_DATE,
  },
  {
    category: "Business",
    title: "Innovation hubs are transforming traditional business models",
    href: "/business/innovation-hubs",
    image: "/images/news-mining-truck.png",
    imageAlt: "A heavy haul mining truck",
    publishedAt: SAMPLE_DATE,
  },
  {
    category: "Health",
    title: "Tailoring treatments to individual genetic profiles",
    href: "/health/personalized-genetic-treatments",
    image: "/images/news-surgery.png",
    imageAlt: "A surgical team performing an operation",
    publishedAt: SAMPLE_DATE,
  },
];
