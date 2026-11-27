import { Eyebrow } from "@/components/eyebrow";
import type { Article } from "@/lib/blog/articles";
import { domainById } from "@/lib/blog/domains";
import { formatDate } from "@/lib/blog/format";

export function ArticleHeader({ article }: { article: Article }) {
  return (
    <>
      <Eyebrow>{domainById(article.domain).label}</Eyebrow>
      <h1 className="mt-4 font-heading text-[38px] leading-[1.05] font-extrabold tracking-[-0.045em] text-text sm:text-[46px] md:text-[44px] md:tracking-[-0.055em] lg:text-[56px]">
        {article.title}
      </h1>
      <p className="mt-5 max-w-[560px] text-base text-[#3c4a54] md:text-lg">
        {article.description}
      </p>
      <p className="mt-5 text-sm text-[#596870]">
        <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
      </p>
    </>
  );
}
