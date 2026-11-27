import { ArticleFrame } from "@/components/blog/article-frame";
import { ArticleIntro, ArticleSections } from "@/components/blog/article-sections";
import type { Article } from "@/lib/blog/articles";
import { splitSections } from "@/lib/blog/sections";

// Helping to decide: the same bands as "a-quoi-ca-sert", each "##" section numbered as a step.
// A "> quote" becomes the "À retenir" box.
export function ParOuCommencerTemplate({ article }: { article: Article }) {
  const { intro, sections } = splitSections(article.blocks);

  return (
    <ArticleFrame article={article}>
      <ArticleIntro blocks={intro} images={article.images} quoteStyle="callout" />
      <ArticleSections sections={sections} images={article.images} numbered quoteStyle="callout" />
    </ArticleFrame>
  );
}
