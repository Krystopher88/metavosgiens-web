import Image from "next/image";
import { ArticleFrame } from "@/components/blog/article-frame";
import { BlogContent } from "@/components/blog/blog-content";
import type { Article } from "@/lib/blog/articles";
import { splitSections } from "@/lib/blog/sections";

// Listing situations: the text before the first "##" reads continuously, then every "##"
// section becomes a card. The first image of a section is the card's thumbnail.
export function OuLUtiliserTemplate({ article }: { article: Article }) {
  const { intro, sections } = splitSections(article.blocks);

  return (
    <ArticleFrame article={article} wide>
      {intro.length > 0 && (
        <div className="mx-auto max-w-[720px]">
          <BlogContent blocks={intro} images={article.images} />
        </div>
      )}
      {sections.length > 0 && (
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {sections.map((section, index) => {
            const thumbnail = section.blocks.find((block) => block.type === "image");
            const rest = section.blocks.filter((block) => block !== thumbnail);
            const image = thumbnail?.type === "image" ? article.images[thumbnail.file] : undefined;

            return (
              <section key={index} className="overflow-hidden rounded-2xl bg-surface">
                {thumbnail?.type === "image" && image && (
                  <div className="relative h-40 w-full">
                    <Image
                      src={image.src}
                      alt={thumbnail.alt}
                      fill
                      sizes="(min-width: 768px) 480px, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6 [&>*:first-child]:mt-0">
                  <BlogContent
                    blocks={[section.heading, ...rest]}
                    images={article.images}
                  />
                </div>
              </section>
            );
          })}
        </div>
      )}
    </ArticleFrame>
  );
}