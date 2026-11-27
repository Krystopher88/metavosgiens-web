import { ArticleFrame } from "@/components/blog/article-frame";
import { ArticleIntro, ArticleSections } from "@/components/blog/article-sections";
import type { Article } from "@/lib/blog/articles";
import { splitSections } from "@/lib/blog/sections";

// Explaining a subject: full-width bands, images beside the text and alternating sides.
export function AQuoiCaSertTemplate({ article }: { article: Article }) {
  const { intro, sections } = splitSections(article.blocks);

  return (
    <ArticleFrame article={article}>
      <ArticleIntro blocks={intro} images={article.images} />
      <ArticleSections sections={sections} images={article.images} />
    </ArticleFrame>
  );
}
