import { cache } from "react";
import type { Article } from "@/types/article";

const AUTHOR = "Guy Hawkins";

const D1 = "2024-10-28";
const D2 = "2024-10-26";
const D3 = "2024-10-22";
const D4 = "2024-10-18";
const D5 = "2024-10-14";

export interface Category {
  slug: string;
  name: string;
  /** One-line summary used for the page's <title>/description and JSON-LD. */
  description: string;
  articles: Article[];
}

interface ArticleSeed {
  title: string;
  slug: string;
  /** File name inside /public/images. */
  image: string;
  imageAlt: string;
  publishedAt: string;
}

/** Expands lightweight seeds into full `Article`s, injecting the shared category + byline. */
function makeCategory(
  slug: string,
  name: string,
  description: string,
  seeds: ArticleSeed[],
): Category {
  return {
    slug,
    name,
    description,
    articles: seeds.map((seed) => ({
      category: name,
      categorySlug: slug,
      slug: seed.slug,
      author: AUTHOR,
      title: seed.title,
      href: `/${slug}/${seed.slug}`,
      image: `/images/${seed.image}`,
      imageAlt: seed.imageAlt,
      publishedAt: seed.publishedAt,
    })),
  };
}

const CULTURE_SEEDS: ArticleSeed[] = [
  {
    title: "How generations are redefining heritage & cultural norms",
    slug: "redefining-heritage-and-norms",
    image: "culture-1.png",
    imageAlt: "Ancient Greek temple ruins against a clear sky",
    publishedAt: D1,
  },
  {
    title: "Analyzing the figures who reshape our social narratives",
    slug: "figures-reshaping-social-narratives",
    image: "culture-2.png",
    imageAlt: "Dancers performing in traditional folk costumes",
    publishedAt: D2,
  },
  {
    title: "Preserving cultural traditions in a rapidly changing world",
    slug: "preserving-cultural-traditions",
    image: "culture-3.png",
    imageAlt: "A person riding a camel in the desert",
    publishedAt: D3,
  },
  {
    title:
      "A deep dive into the influence of cultural movements on contemporary society",
    slug: "influence-of-cultural-movements",
    image: "culture-4.png",
    imageAlt: "The facade of a grand historic cathedral",
    publishedAt: D4,
  },
  {
    title: "Global efforts to combat environmental challenges",
    slug: "global-environmental-efforts",
    image: "culture-5.png",
    imageAlt: "Smoke rising from a wildfire on a forested hillside",
    publishedAt: D5,
  },
];

// Real Podcast episodes — mirrors the home Podcasts section so the /podcast route lists these
// (not Culture placeholders) and each card links to its own article.
const PODCAST_SEEDS: ArticleSeed[] = [
  {
    title: "Riding the tide of innovation and inspiration",
    slug: "riding-the-tide-of-innovation",
    image: "podcast-innovation.jpg",
    imageAlt: "The United States Capitol building under a blue sky",
    publishedAt: D1,
  },
  {
    title: "Where ideas come alive and stories unfold",
    slug: "where-ideas-come-alive",
    image: "podcast-ideas-alive.png",
    imageAlt: "A chess board mid-game on a red and white checkered surface",
    publishedAt: D2,
  },
  {
    title: "Connecting ideas, people, and perspectives",
    slug: "connecting-ideas-people-perspectives",
    image: "podcast-connecting.png",
    imageAlt: "A woman working at a laptop beside a window",
    publishedAt: D3,
  },
  {
    title: "On the air capturing the voices of change",
    slug: "on-the-air-voices-of-change",
    image: "podcast-voices.png",
    imageAlt: "A man speaking into a microphone while wearing headphones",
    publishedAt: D4,
  },
  {
    title: "The podcast where ideas take flight",
    slug: "where-ideas-take-flight",
    image: "podcast-ideas-flight.png",
    imageAlt: "An open-plan office with people working at desks",
    publishedAt: D5,
  },
  {
    title: "Exploring thought-provoking topics weekly",
    slug: "thought-provoking-topics-weekly",
    image: "podcast-topics.png",
    imageAlt: "A man relaxing in a yellow armchair in a home library",
    publishedAt: D5,
  },
];

export const categories: Category[] = [
  makeCategory(
    "world-news",
    "World News",
    "The stories shaping global affairs — conflict, diplomacy and the movements redefining our world.",
    [
      {
        title: "Understanding the social movements reshaping our world today",
        slug: "social-movements-reshaping-our-world",
        image: "world-news-1.png",
        imageAlt: "A soldier holding a flag at a demonstration",
        publishedAt: D1,
      },
      {
        title: "The global financial landscape and its implications for all",
        slug: "global-financial-landscape",
        image: "world-news-2.png",
        imageAlt: "An industrial power plant with smokestacks",
        publishedAt: D2,
      },
      {
        title: "Examining the challenges and responses of nations",
        slug: "challenges-and-responses-of-nations",
        image: "world-news-3.png",
        imageAlt: "A crowd of protesters holding placards",
        publishedAt: D3,
      },
      {
        title: "A comprehensive analysis of the state of global affairs",
        slug: "state-of-global-affairs",
        image: "world-news-4.png",
        imageAlt: "Soldiers advancing during a conflict",
        publishedAt: D4,
      },
      {
        title: "Celebrating diversity and shared human experience",
        slug: "celebrating-diversity",
        image: "world-news-5.png",
        imageAlt: "Rugby players competing in a match",
        publishedAt: D5,
      },
      {
        title: "The effects of geopolitical shifts on global security",
        slug: "effects-of-geopolitical-shifts-on-global-security",
        image: "news-podium.jpg",
        imageAlt: "A speaker addressing an audience from a podium",
        publishedAt: "2024-09-09",
      },
    ],
  ),
  makeCategory(
    "politics",
    "Politics",
    "Elections, policy and power — inside the decisions that govern nations and shape the region.",
    [
      {
        title: "Far-Right Prepares for Post-Election Violence",
        slug: "post-election-tensions",
        image: "politics-1.png",
        imageAlt: "Voters at a polling station on election day",
        publishedAt: D1,
      },
      {
        title: "Elon Musk's $1M Giveaways Spark Controversy",
        slug: "giveaways-spark-controversy",
        image: "politics-2.png",
        imageAlt: "A public figure speaking at a campaign rally",
        publishedAt: D2,
      },
      {
        title: "US Election Update: A Divided Nation",
        slug: "us-election-update",
        image: "politics-3.png",
        imageAlt: "A candidate speaking at a podium flanked by national flags",
        publishedAt: D3,
      },
      {
        title: "Trump's Potential Cabinet",
        slug: "potential-cabinet",
        image: "politics-4.png",
        imageAlt: "A candidate addressing a rally in front of national flags",
        publishedAt: D4,
      },
      {
        title: "Kamala Harris' Policies",
        slug: "policy-platform",
        image: "politics-5.png",
        imageAlt: "A politician gesturing to supporters at a rally",
        publishedAt: D5,
      },
    ],
  ),
  makeCategory(
    "business",
    "Business",
    "Markets, deals and the forces moving the global economy — from supply chains to startups.",
    [
      {
        title: "Strategies for success in a competitive landscape",
        slug: "strategies-for-success",
        image: "business-1.png",
        imageAlt: "A container ship loaded with cargo at sea",
        publishedAt: D1,
      },
      {
        title: "Innovation hubs are transforming traditional business models",
        slug: "innovation-hubs",
        image: "business-2.png",
        imageAlt: "An expedition truck driving across a snowy landscape",
        publishedAt: D2,
      },
      {
        title: "Challenges and solutions in a digital age",
        slug: "challenges-in-a-digital-age",
        image: "business-3.png",
        imageAlt: "A person refuelling a car at a fuel pump",
        publishedAt: D3,
      },
      {
        title: "The evolution of business models in a digital economy",
        slug: "evolution-of-business-models",
        image: "business-4.png",
        imageAlt: "Hands holding a phone showing a stock-market chart",
        publishedAt: D4,
      },
      {
        title:
          "Understanding the interconnectedness of events shaping our world today",
        slug: "interconnectedness-of-events",
        image: "business-5.png",
        imageAlt: "A vehicle-carrier cargo ship at sea",
        publishedAt: D5,
      },
      {
        title: "Riding the tide of innovation and inspiration",
        slug: "riding-the-tide-of-innovation",
        image: "news-capitol.jpg",
        imageAlt: "The dome of the United States Capitol building",
        publishedAt: "2024-09-06",
      },
    ],
  ),
  makeCategory(
    "technology",
    "Technology",
    "AI, computing and the breakthroughs redefining how we live and work.",
    [
      {
        title: "Understanding the role of big data in driving technological",
        slug: "role-of-big-data",
        image: "technology-1.png",
        imageAlt: "A glowing processor chip on a circuit board",
        publishedAt: D1,
      },
      {
        title: "Latest Innovations Pave the Way to a Sustainable Future",
        slug: "innovations-sustainable-future",
        image: "technology-2.png",
        imageAlt: "A close-up of a modern car",
        publishedAt: D2,
      },
      {
        title: "Exploring the latest developments in AI, Robotics",
        slug: "developments-in-ai-robotics",
        image: "technology-3.png",
        imageAlt: "People at an AI and robotics exhibition",
        publishedAt: D3,
      },
      {
        title: "Future of computing and what it means for society",
        slug: "future-of-computing",
        image: "technology-4.png",
        imageAlt: "Hands typing on a wireless keyboard",
        publishedAt: D4,
      },
      {
        title: "How technology are revolutionizing urban living",
        slug: "technology-and-urban-living",
        image: "technology-5.png",
        imageAlt: "A person wearing a virtual-reality headset",
        publishedAt: D5,
      },
    ],
  ),
  makeCategory(
    "health",
    "Health",
    "Medicine, well-being and the research advancing how we care for ourselves.",
    [
      {
        title: "Tailoring treatments to individual genetic profiles",
        slug: "personalized-genetic-treatments",
        image: "health-1.png",
        imageAlt: "Surgeons performing an operation",
        publishedAt: D1,
      },
      {
        title: "How technology is revolutionizing patient experiences",
        slug: "technology-and-patient-experience",
        image: "health-2.png",
        imageAlt:
          "A person using a virtual-reality headset beside a data display",
        publishedAt: D2,
      },
      {
        title: "Analyzing the effects of global health policies",
        slug: "global-health-policies",
        image: "health-3.png",
        imageAlt: "A person receiving a vaccination in the arm",
        publishedAt: D3,
      },
    ],
  ),
  makeCategory(
    "sports",
    "Sports",
    "Results, rivalries and the athletes and events defining the season.",
    [
      {
        title: "Celebrating diversity and shared human experience",
        slug: "diversity-in-sport",
        image: "sports-1.png",
        imageAlt: "Rugby players competing in a match",
        publishedAt: D1,
      },
      {
        title: "The journey from aspiring athlete to global sports icon",
        slug: "athlete-to-icon",
        image: "sports-2.png",
        imageAlt: "A gymnast performing a vault",
        publishedAt: D2,
      },
      {
        title: "The economics, sponsorships, and branding behind the scenes",
        slug: "economics-of-sport",
        image: "sports-3.png",
        imageAlt: "Synchronised swimmers performing in a pool",
        publishedAt: D3,
      },
      {
        title: "Affect the integrity and future of professional sports",
        slug: "integrity-of-professional-sports",
        image: "sports-4.png",
        imageAlt: "A driver beside a motorsport race car",
        publishedAt: D4,
      },
    ],
  ),
  makeCategory(
    "culture",
    "Culture",
    "Art, ideas and the movements shaping how we see the world.",
    CULTURE_SEEDS,
  ),
  makeCategory(
    "podcast",
    "Podcast",
    "Conversations, interviews and deep dives you can listen to anywhere.",
    PODCAST_SEEDS,
  ),
];

export const getCategory = cache((slug: string): Category | undefined =>
  categories.find((category) => category.slug === slug),
);

export const getArticle = cache(
  (categorySlug: string, articleSlug: string): Article | undefined =>
    getCategory(categorySlug)?.articles.find(
      (article) => article.slug === articleSlug,
    ),
);

/** Every `{ category, article }` pair, for the article route's `generateStaticParams`. */
export function getArticleParams(): { category: string; article: string }[] {
  return categories.flatMap((category) =>
    category.articles.map((article) => ({
      category: category.slug,
      article: article.slug ?? "",
    })),
  );
}

/** The "Similar News" rail — same category first, then filled from the rest. */
export function getRelatedArticles(current: Article, count = 3): Article[] {
  const all = categories.flatMap((category) => category.articles);
  const isCurrent = (article: Article) => article.href === current.href;
  const sameCategory = all.filter(
    (article) => article.category === current.category && !isCurrent(article),
  );
  const others = all.filter(
    (article) => article.category !== current.category && !isCurrent(article),
  );
  return [...sameCategory, ...others].slice(0, count);
}

/* Every article across all categories, newest first and de-duplicated by title. */
export const getLatestArticles = cache((): Article[] => {
  const seen = new Set<string>();
  return categories
    .flatMap((category) => category.articles)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .filter((article) => {
      if (seen.has(article.title)) return false;
      seen.add(article.title);
      return true;
    });
});

export interface SearchItem {
  title: string;
  category: string;
  href: string;
}

/** A lean, de-duplicated search index built on the server and handed to the client search box,
 *  so the cached data layer never ships to the browser. */
export function getSearchIndex(): SearchItem[] {
  const seen = new Set<string>();
  const items: SearchItem[] = [];
  for (const article of categories.flatMap((category) => category.articles)) {
    if (seen.has(article.title)) continue;
    seen.add(article.title);
    items.push({
      title: article.title,
      category: article.category,
      href: article.href,
    });
  }
  return items;
}
