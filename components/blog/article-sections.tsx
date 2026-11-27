import Image from "next/image";
import { BlogContent } from "@/components/blog/blog-content";
import type { ArticleImage } from "@/lib/blog/articles";
import type { Block } from "@/lib/blog/markdown";
import type { Section } from "@/lib/blog/sections";

type ImageMap = Record<string, ArticleImage>;
type QuoteStyle = "quote" | "callout";

const ROW_PADDING = "px-5 py-10 md:px-7 md:py-16";
const HEADING =
  "font-heading text-[28px] leading-[1.1] font-extrabold tracking-[-0.04em] text-text md:text-[38px]";
const BODY = "[&>*:first-child]:mt-0";

type RowImage = { src: string; alt: string };

// Text before the first "##": a full-width lead, not squeezed into a narrow column.
export function ArticleIntro({
  blocks,
  images,
  quoteStyle,
}: {
  blocks: Block[];
  images: ImageMap;
  quoteStyle?: QuoteStyle;
}) {
  if (blocks.length === 0) return null;
  return (
    <section className={ROW_PADDING}>
      <div className={`max-w-[880px] ${BODY}`}>
        <BlogContent blocks={blocks} images={images} quoteStyle={quoteStyle} />
      </div>
    </section>
  );
}

// One band per "##" section. A section that holds an image puts it beside the text, and the
// side alternates from one image to the next (left, right, left...). A text-only section puts
// its heading on the left and its text on the right, like the site's other pages.
export function ArticleSections({
  sections,
  images,
  numbered = false,
  quoteStyle,
}: {
  sections: Section[];
  images: ImageMap;
  numbered?: boolean;
  quoteStyle?: QuoteStyle;
}) {
  let imageRowCount = 0;

  return (
    <>
      {sections.map((section, index) => {
        const thumbnail = section.blocks.find((block) => block.type === "image");
        const file = thumbnail?.type === "image" ? images[thumbnail.file] : undefined;
        const image: RowImage | undefined =
          thumbnail?.type === "image" && file ? { src: file.src, alt: thumbnail.alt } : undefined;
        const rest = section.blocks.filter((block) => block !== thumbnail);
        const imageOnLeft = image ? imageRowCount++ % 2 === 0 : false;
        const tinted = index % 2 === 0 ? "bg-[#eef0ec]" : "";

        const heading = (
          <>
            {numbered && (
              <span
                aria-hidden="true"
                className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-navy font-heading text-lg font-extrabold text-white"
              >
                {index + 1}
              </span>
            )}
            <h2 className={HEADING}>{section.heading.inlines.map((inline) => inline.text).join("")}</h2>
          </>
        );
        const body = <BlogContent blocks={rest} images={images} quoteStyle={quoteStyle} />;

        if (image) {
          return (
            <section key={index} className={`${ROW_PADDING} ${tinted}`}>
              <div
                className={`grid grid-cols-1 items-center gap-8 md:gap-16 ${
                  imageOnLeft ? "md:grid-cols-[0.95fr_1.05fr]" : "md:grid-cols-[1.05fr_0.95fr]"
                }`}
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-[18px] ${
                    imageOnLeft ? "" : "md:order-last"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className={BODY}>
                  {heading}
                  {body}
                </div>
              </div>
            </section>
          );
        }

        return (
          <section key={index} className={`${ROW_PADDING} ${tinted}`}>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
              <div className="md:sticky md:top-[110px] md:self-start">{heading}</div>
              <div className={BODY}>{body}</div>
            </div>
          </section>
        );
      })}
    </>
  );
}
