import { Eyebrow } from "@/components/eyebrow";
import type { Article } from "@/lib/blog/articles";
import { domainById } from "@/lib/blog/domains";
import { formatDate } from "@/lib/blog/format";

export function ArticleHeader({ article }: { article: Article }) {
  return (
    <>
      <Eyebrow>{domainById(article.domain).label}</Eyebrow>
      <h1 className="mt-4 font-heading text-[34px] leading-[1.08] font-extrabold tracking-[-0.045em] text-text sm:text-[42px] md:text-[48px] md:tracking-[-0.055em]">
        {article.title}
      </h1>
      <p className="mt-4 text-base text-[#596870]">
        <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
      </p>
    </>
  );
}