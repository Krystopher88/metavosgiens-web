import { getArticles } from "@/lib/blog/articles";
import type { MetadataRoute } from "next";
import { SITE } from "@/lib/content";

// No lastmod, changefreq or priority: Google ignores the last two, and a lastmod that
// is just the build date is worse than none.
const PATHS = [
  "",
  "/creation-site-internet",
  "/automatisation",
  "/intelligence-artificielle",
  "/outils-metier",
  "/tarif",
  "/parrainage",
  "/a-propos",
  "/mentions-legales",
  "/politique-confidentialite",
];

// The blog appears here only once an article is published. An article's lastmod is its
// `updatedAt`, which is set only when its content really changed; without it, no lastmod.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = PATHS.map((path) => ({ url: `${SITE.url}${path}` }));
  const articles = getArticles();
  if (articles.length === 0) return pages;

  return [
    ...pages,
    { url: `${SITE.url}/blog` },
    ...articles.map((article) => ({
      url: `${SITE.url}/blog/${article.slug}`,
      ...(article.updatedAt ? { lastModified: article.updatedAt } : {}),
    })),
  ];
}
