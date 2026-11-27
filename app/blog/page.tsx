import { notFound } from "next/navigation";
import { BlogList, type ArticleSummary } from "@/components/blog/blog-list";
import { Eyebrow } from "@/components/eyebrow";
import { getArticles } from "@/lib/blog/articles";
import { SECTION_PADDING } from "@/lib/design";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Des articles pour comprendre où un site internet, l'automatisation, l'intelligence artificielle et les outils métier peuvent aider une entreprise vosgienne.",
  path: "/blog",
});

export default function BlogPage() {
  const articles = getArticles();
  if (articles.length === 0) notFound();

  const summaries: ArticleSummary[] = articles.map((article) => ({
    slug: article.slug,
    title: article.title,
    description: article.description,
    domain: article.domain,
    publishedAt: article.publishedAt,
    cover: article.cover,
  }));

  return (
    <main className={SECTION_PADDING}>
      <div className="mx-auto max-w-[1100px]">
        <Eyebrow>Blog</Eyebrow>
        <h1 className="mt-4 max-w-[760px] font-heading text-[34px] leading-[1.08] font-extrabold tracking-[-0.045em] text-text sm:text-[42px] md:text-[50px] md:tracking-[-0.055em]">
          Ce que je peux changer dans votre entreprise, expliqué simplement
        </h1>
        <p className="mt-5 max-w-[620px] text-base text-[#3c4a54] md:text-lg">
          Chaque article part d&apos;une question de dirigeant et finit sur ce que je peux
          concrètement faire pour vous.
        </p>
        <BlogList articles={summaries} />
      </div>
    </main>
  );
}