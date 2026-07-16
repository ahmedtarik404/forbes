const articleDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** ISO date (YYYY-MM-DD) → "Sep 9, 2024". */
export function formatArticleDate(publishedAt: string): string {
  return articleDateFormatter.format(new Date(publishedAt));
}

const articleDateLongFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** ISO date (YYYY-MM-DD) → "Monday, September 9, 2024". */
export function formatArticleDateLong(publishedAt: string): string {
  return articleDateLongFormatter.format(new Date(publishedAt));
}
