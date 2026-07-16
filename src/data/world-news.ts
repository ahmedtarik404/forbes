import type { Article, FeaturedStory } from "@/types/article";

const SAMPLE_DATE = "2024-09-09";
const AUTHOR = "Guy Hawkins";
const CATEGORY = "World News";

export const worldNewsFeatured: FeaturedStory = {
  image: "/images/world-featured-soldier.jpg",
  imageAlt: "A soldier holding a flag at a demonstration",
  title: "Understanding the social movements reshaping our world today",
  author: AUTHOR,
  authorRole: "Publisher",
  publishedAt: "2024-10-14",
  href: "/world-news/social-movements-reshaping-our-world",
};

export const worldNewsList: Article[] = [
  {
    category: CATEGORY,
    author: AUTHOR,
    title: "The global financial landscape and its implications for all",
    href: "/world-news/global-financial-landscape",
    image: "/images/world-power-plant.png",
    imageAlt: "An industrial power plant with smokestacks",
    publishedAt: SAMPLE_DATE,
  },
  {
    category: CATEGORY,
    author: AUTHOR,
    title: "Examining the challenges and responses of nations",
    href: "/world-news/challenges-and-responses-of-nations",
    image: "/images/world-protesters.png",
    imageAlt: "A group of protesters holding signs at a rally",
    publishedAt: SAMPLE_DATE,
  },
  {
    category: CATEGORY,
    author: AUTHOR,
    title: "A comprehensive analysis of the state of global affairs",
    href: "/world-news/state-of-global-affairs",
    image: "/images/world-soldiers.png",
    imageAlt: "Soldiers advancing in a field during a conflict",
    publishedAt: SAMPLE_DATE,
  },
];
