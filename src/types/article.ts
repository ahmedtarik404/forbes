export interface CategoryHighlight {
  label: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
}

export interface FeaturedArticle {
  category: string;
  author: string;
  title: string;
  href: string;
  image: string;
  imageAlt: string;
  publishedAt: string;
  readMinutes: number;
  isLive: boolean;
}

export interface Article {
  category: string;
  categorySlug?: string;
  slug?: string;
  author?: string;
  title: string;
  href: string;
  image: string;
  imageAlt: string;
  publishedAt: string;
  hasVideo?: boolean;
}

export interface FeaturedStory {
  image: string;
  imageAlt: string;
  title: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  href: string;
}

export interface Podcast {
  title: string;
  description: string;
  /** Listening time, e.g. "10 Minutes". */
  duration: string;
  author: string;
  href: string;
  image: string;
  imageAlt: string;
}

export interface InlineSpan {
  text: string;
  bold?: boolean;
  italic?: boolean;
  href?: string;
}

/* A single piece of article body content (portable-text style). A CMS's rich text */
export type ArticleBlock =
  | { type: "paragraph"; spans: InlineSpan[] }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "list"; ordered?: boolean; items: InlineSpan[][] }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "quote"; spans: InlineSpan[]; cite?: string };
