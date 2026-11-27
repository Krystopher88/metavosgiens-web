import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/blog/article-view";
import { getArticle, getArticles } from "@/lib/blog/articles";
import { imageMimeType } from "@/lib/blog/format";
import { blogPostingJsonLd } from "@/lib/blog/json-ld";
import { SITE } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return pageMetadata({
    title: article.title,
    description: article.description,
    path: `/blog/${slug}`,
    article: { publishedTime: article.publishedAt, modifiedTime: article.updatedAt },
    image: article.cover && {
      url: article.cover.src,
      alt: article.cover.alt,
      type: imageMimeType(article.cover.src),
      width: article.cover.width,
      height: article.cover.height,
    },
  });
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogPostingJsonLd(article, SITE.url)).replace(/</g, "\\u003c"),
        }}
      />
      <ArticleView article={article} />
    </>
  );
}