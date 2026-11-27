import Image from "next/image";
import Link from "next/link";
import type { ArticleImage } from "@/lib/blog/articles";
import type { Block, Inline } from "@/lib/blog/markdown";

type BlogContentProps = {
  blocks: Block[];
  images: Record<string, ArticleImage>;
  quoteStyle?: "quote" | "callout";
  wideImages?: boolean;
};

const PARAGRAPH = "mt-5 text-base leading-7 text-[#3c4a54] md:text-lg md:leading-8";
const LINK =
  "underline decoration-[#9aa59e] underline-offset-4 transition-colors motion-reduce:transition-none hover:text-green";

function Inlines({ inlines }: { inlines: Inline[] }) {
  return (
    <>
      {inlines.map((inline, index) => {
        if (inline.type === "strong") return <strong key={index}>{inline.text}</strong>;
        if (inline.type === "em") return <em key={index}>{inline.text}</em>;
        if (inline.type === "text") return inline.text;
        if (inline.href.startsWith("/")) {
          return (
            <Link key={index} href={inline.href} className={LINK}>
              {inline.text}
            </Link>
          );
        }
        if (inline.href.startsWith("mailto:")) {
          return (
            <a key={index} href={inline.href} className={LINK}>
              {inline.text}
            </a>
          );
        }
        return (
          <a key={index} href={inline.href} target="_blank" rel="noopener noreferrer" className={LINK}>
            {inline.text}
          </a>
        );
      })}
    </>
  );
}

export function BlogContent({
  blocks,
  images,
  quoteStyle = "quote",
  wideImages = false,
}: BlogContentProps) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          return block.level === 2 ? (
            <h2
              key={index}
              className="mt-12 font-heading text-[26px] leading-tight font-extrabold tracking-[-0.03em] text-text md:text-[30px]"
            >
              <Inlines inlines={block.inlines} />
            </h2>
          ) : (
            <h3
              key={index}
              className="mt-8 font-heading text-[21px] leading-tight font-bold tracking-[-0.02em] text-text md:text-[23px]"
            >
              <Inlines inlines={block.inlines} />
            </h3>
          );
        }

        if (block.type === "paragraph") {
          return (
            <p key={index} className={PARAGRAPH}>
              <Inlines inlines={block.inlines} />
            </p>
          );
        }

        if (block.type === "list") {
          const items = block.items.map((item, itemIndex) => (
            <li key={itemIndex}>
              <Inlines inlines={item} />
            </li>
          ));
          return block.ordered ? (
            <ol key={index} className={`${PARAGRAPH} list-decimal space-y-2 pl-6`}>
              {items}
            </ol>
          ) : (
            <ul key={index} className={`${PARAGRAPH} list-disc space-y-2 pl-6`}>
              {items}
            </ul>
          );
        }

        if (block.type === "quote") {
          return quoteStyle === "callout" ? (
            <aside key={index} className="mt-8 rounded-2xl border-l-4 border-green bg-surface p-5">
              <p className="text-[11px] font-bold tracking-[0.13em] text-[#5d6b74] uppercase">
                À retenir
              </p>
              <p className="mt-2 text-base leading-7 text-text md:text-lg">
                <Inlines inlines={block.inlines} />
              </p>
            </aside>
          ) : (
            <blockquote
              key={index}
              className="mt-8 border-l-4 border-green pl-5 text-lg leading-8 text-[#3c4a54] italic"
            >
              <Inlines inlines={block.inlines} />
            </blockquote>
          );
        }

        const image = images[block.file];
        if (!image) return null;
        return (
          <figure key={index} className={wideImages ? "mt-8 md:-mx-12" : "mt-8"}>
            <Image
              src={image.src}
              alt={block.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 820px, 100vw"
              className="h-auto w-full rounded-2xl"
            />
          </figure>
        );
      })}
    </>
  );
}