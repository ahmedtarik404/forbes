export const siteName = "Forbes Middle East";

export interface NavLink {
  label: string;
  href: string;
}

export const mainNav: NavLink[] = [
  { label: "World News", href: "/world-news" },
  { label: "Politics", href: "/politics" },
  { label: "Business", href: "/business" },
  { label: "Technology", href: "/technology" },
  { label: "Health", href: "/health" },
  { label: "Sports", href: "/sports" },
  { label: "Culture", href: "/culture" },
  { label: "Podcast", href: "/podcast" },
];

export type SocialPlatform =
  "instagram" | "linkedin" | "youtube" | "twitter" | "reddit";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialPlatform;
}

export const socialLinks: SocialLink[] = [
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
  { label: "Twitter", href: "https://twitter.com", icon: "twitter" },
  { label: "Reddit", href: "https://reddit.com", icon: "reddit" },
];
