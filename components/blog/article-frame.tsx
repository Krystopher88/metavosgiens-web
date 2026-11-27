import type { ReactNode } from "react";
import { ArticleClosing } from "@/components/blog/article-closing";
import { ArticleCover } from "@/components/blog/article-cover";
import { ArticleHeader } from "@/components/blog/article-header";
import type { Article } from "@/lib/blog/articles";

type ArticleFrameProps = { article: Article; wide?: boolean; children: ReactNode };

// What the three templates share: header, cover, a body column, and the closing block.
export function ArticleFrame({ article, wide = false, children }: ArticleFrameProps) {
  return (
    <main>
      <article>
        <header className="px-5 pt-10 md:px-7 md:pt-[56px]">
          <div className="mx-auto max-w-[720px]">
            <ArticleHeader article={article} />
          </div>
          <div className="mx-auto mt-8 max-w-[960px]">
            <ArticleCover cover={article.cover} />
          </div>
        </header>
        <div className="px-5 pb-6 md:px-7">
          <div className={`mx-auto ${wide ? "max-w-[960px]" : "max-w-[720px]"}`}>{children}</div>
        </div>
      </article>
      <ArticleClosing domain={article.domain} />
    </main>
  );
}