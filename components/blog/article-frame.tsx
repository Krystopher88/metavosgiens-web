import type { ReactNode } from "react";
import { ArticleClosing } from "@/components/blog/article-closing";
import { ArticleCover } from "@/components/blog/article-cover";
import { ArticleHeader } from "@/components/blog/article-header";
import type { Article } from "@/lib/blog/articles";

type ArticleFrameProps = { article: Article; children: ReactNode };

// What the three templates share: a two-column opening like the service pages (title on the
// left, cover on the right), then the body bands the template provides, then the closing block.
export function ArticleFrame({ article, children }: ArticleFrameProps) {
  return (
    <main>
      <article>
        <header className="grid grid-cols-1 gap-8 px-5 py-10 md:min-h-[520px] md:grid-cols-[1fr_1.1fr] md:gap-10 md:px-7 md:pt-[42px] md:pb-5">
          <div className="flex flex-col justify-center md:py-[40px] md:pb-16">
            <ArticleHeader article={article} />
          </div>
          <ArticleCover cover={article.cover} />
        </header>
        {children}
      </article>
      <ArticleClosing domain={article.domain} />
    </main>
  );
}
