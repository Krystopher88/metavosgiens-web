import { ArticleFrame } from "@/components/blog/article-frame";
import { BlogContent } from "@/components/blog/blog-content";
import type { Article } from "@/lib/blog/articles";

// Explaining a subject: continuous reading, images wider than the text column.
export function AQuoiCaSertTemplate({ article }: { article: Article }) {
  return (
    <ArticleFrame article={article}>
      <BlogContent blocks={article.blocks} images={article.images} wideImages />
    </ArticleFrame>
  );
}