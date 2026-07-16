import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/article/article-body";
import { ArticleByline } from "@/components/article/article-byline";
import { SimilarNews } from "@/components/article/similar-news";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { sampleArticleBody } from "@/data/article-body";
import {
  getArticle,
  getArticleParams,
  getRelatedArticles,
} from "@/data/categories";
import { siteConfig } from "@/lib/site";
import { articleDescription, articleJsonLd } from "@/lib/structured-data";

const AUTHOR_AVATAR = "/images/author-guy-hawkins.png";

// Pre-render every article at build time (SSG); unknown paths 404.
export const dynamicParams = false;
// Refresh in the background once the body comes from a live CMS (ISR).
export const revalidate = 300;

export function generateStaticParams() {
  return getArticleParams();
}

interface ArticlePageProps {
  params: Promise<{ category: string; article: string }>;
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { category, article: slug } = await params;
  const article = getArticle(category, slug);
  if (!article) return {};

  const description = articleDescription(article);
  return {
    title: article.title,
    description,
    alternates: { canonical: article.href },
    openGraph: {
      type: "article",
      url: article.href,
      title: article.title,
      description,
      publishedTime: new Date(article.publishedAt).toISOString(),
      authors: article.author ? [article.author] : undefined,
      section: article.category,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { category, article: slug } = await params;
  const article = getArticle(category, slug);
  if (!article) notFound();

  const related = getRelatedArticles(article);

  return (
    <div className="pb-8 md:pb-12 lg:pb-[100px]">
      <JsonLd data={articleJsonLd(article)} />

      <article className="mx-auto flex w-full max-w-[980px] flex-col px-4 pt-8 md:pt-12 lg:px-0 lg:pt-[100px]">
        <div className="relative aspect-3/2 w-full overflow-hidden rounded">
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 980px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="mt-6 flex flex-col gap-[11px]">
          <div className="border-line border-t" />
          <ArticleByline
            authorName={article.author ?? siteConfig.name}
            authorAvatar={AUTHOR_AVATAR}
            publishedAt={article.publishedAt}
          />
          <div className="border-line border-t" />
        </div>

        <h1
          data-aos="fade"
          data-aos-duration="1000"
          className="text-h3 md:text-h2 lg:text-h1 mt-8 font-medium uppercase"
        >
          {article.title}
        </h1>
        <div className="border-line mt-8 border-t" />

        <ArticleBody blocks={sampleArticleBody} className="mt-8" />
      </article>

      <Container className="mt-8 px-4 md:mt-12 lg:mt-[100px] lg:px-8">
        <SimilarNews articles={related} />
      </Container>
    </div>
  );
}
