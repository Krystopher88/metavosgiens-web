import type { Article } from "./articles.ts";

// The organization and the person are declared once, in app/layout.tsx: the article only points
// to them by @id.
export function blogPostingJsonLd(article: Article, siteUrl: string): Record<string, unknown> {
  const url = `${siteUrl}/blog/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    mainEntityOfPage: url,
    url,
    author: { "@id": `${siteUrl}/#person` },
    publisher: { "@id": `${siteUrl}/#organization` },
    inLanguage: "fr-FR",
    ...(article.cover ? { image: `${siteUrl}${article.cover.src}` } : {}),
  };
}