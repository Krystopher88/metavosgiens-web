import Image from "next/image";
import { ArticleFrame } from "@/components/blog/article-frame";
import { ArticleIntro } from "@/components/blog/article-sections";
import { BlogContent } from "@/components/blog/blog-content";
import type { Article } from "@/lib/blog/articles";
import { splitSections } from "@/lib/blog/sections";

// Listing situations: every "##" section is a card in a grid that uses the full width. The first
// image of a section is the card's thumbnail.
export function OuLUtiliserTemplate({ article }: { article: Article }) {
  const { intro, sections } = splitSections(article.blocks);

  return (
    <ArticleFrame article={article}>
      <ArticleIntro blocks={intro} images={article.images} />
      {sections.length > 0 && (
        <section className="px-5 pb-16 md:px-7 md:pb-[100px]">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sections.map((section, index) => {
              const thumbnail = section.blocks.find((block) => block.type === "image");
              const rest = section.blocks.filter((block) => block !== thumbnail);
              const image = thumbnail?.type === "image" ? article.images[thumbnail.file] : undefined;

              return (
                <div key={index} className="overflow-hidden rounded-2xl bg-surface">
                  {thumbnail?.type === "image" && image && (
                    <div className="relative aspect-[16/9] w-full">
                      <Image
                        src={image.src}
                        alt={thumbnail.alt}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 md:p-8 [&>*:first-child]:mt-0">
                    <BlogContent blocks={[section.heading, ...rest]} images={article.images} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </ArticleFrame>
  );
}
