import { ArticleFrame } from "@/components/blog/article-frame";
import { BlogContent } from "@/components/blog/blog-content";
import type { Article } from "@/lib/blog/articles";
import { splitSections } from "@/lib/blog/sections";

// Helping to decide: the text before the first "##" reads continuously, then every "##"
// section is a numbered step. A "> quote" becomes the "À retenir" box.
export function ParOuCommencerTemplate({ article }: { article: Article }) {
  const { intro, sections } = splitSections(article.blocks);

  return (
    <ArticleFrame article={article}>
      {intro.length > 0 && (
        <BlogContent blocks={intro} images={article.images} quoteStyle="callout" />
      )}
      {sections.length > 0 && (
        <ol className="mt-12 space-y-12">
          {sections.map((section, index) => (
            <li key={index} className="flex gap-5">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-heading text-lg font-extrabold text-white"
              >
                {index + 1}
              </span>
              <div className="min-w-0 flex-1 [&>*:first-child]:mt-0">
                <BlogContent
                  blocks={[section.heading, ...section.blocks]}
                  images={article.images}
                  quoteStyle="callout"
                />
              </div>
            </li>
          ))}
        </ol>
      )}
    </ArticleFrame>
  );
}