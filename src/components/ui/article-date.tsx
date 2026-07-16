import { formatArticleDate } from "@/lib/format";

export function ArticleDate({ iso }: { iso: string }) {
  return <time dateTime={iso}>{formatArticleDate(iso)}</time>;
}
