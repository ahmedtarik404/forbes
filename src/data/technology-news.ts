import type { Article } from "@/types/article";

const AUTHOR = "Guy Hawkins";
const CATEGORY = "Technology";
const SAMPLE_DATE = "2024-09-09";

export const technologyNews: Article[] = [
  {
    category: CATEGORY,
    author: AUTHOR,
    title: "Latest Innovations Pave the Way to a Sustainable Future",
    href: "/technology/innovations-sustainable-future",
    image: "/images/tech-innovation.png",
    imageAlt: "Close-up of a modern electric car wheel and bodywork",
    publishedAt: SAMPLE_DATE,
  },
  {
    category: CATEGORY,
    author: AUTHOR,
    title: "Understanding the role of big data in driving technological",
    href: "/technology/role-of-big-data",
    image: "/images/tech-big-data.png",
    imageAlt: "A glowing AI processor chip on a circuit board",
    publishedAt: SAMPLE_DATE,
  },
  {
    category: CATEGORY,
    author: AUTHOR,
    title: "Exploring the latest developments in AI, Robotics",
    href: "/technology/developments-in-ai-robotics",
    image: "/images/tech-ai-robotics.png",
    imageAlt: "A person wearing an AI-branded shirt at a technology expo",
    publishedAt: SAMPLE_DATE,
  },
  {
    category: CATEGORY,
    author: AUTHOR,
    title: "Future of computing and what it means for society",
    href: "/technology/future-of-computing",
    image: "/images/tech-computing.png",
    imageAlt: "Hands typing on a wireless keyboard beside a mouse",
    publishedAt: SAMPLE_DATE,
  },
];
