import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleListing } from "@/components/sections/article-listing";
import { JsonLd } from "@/components/seo/json-ld";
import { categories, getCategory } from "@/data/categories";
import { siteConfig } from "@/lib/site";
import { categoryJsonLd } from "@/lib/structured-data";

// Pre-render every category at build time (SSG); unknown slugs 404 instead of rendering.
export const dynamicParams = false;
export const revalidate = 300;

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};

  const path = `/${category.slug}`;
  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: path },
    openGraph: {
      title: `${category.name} | ${siteConfig.name}`,
      description: category.description,
      url: path,
      type: "website",
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <>
      <JsonLd data={categoryJsonLd(category)} />
      <ArticleListing title={category.name} articles={category.articles} />
    </>
  );
}
