"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { TopographicContours } from "@/components/topographic-contours";
import { DOMAINS, domainById, type DomainId } from "@/lib/blog/domains";
import { formatDate } from "@/lib/blog/format";

export type ArticleSummary = {
  slug: string;
  title: string;
  description: string;
  domain: DomainId;
  publishedAt: string;
  cover?: { src: string; alt: string; width: number; height: number };
};

const PILL =
  "rounded-full border px-4 py-2 text-sm font-semibold transition-colors motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-green/40 focus-visible:outline-none";

// The filter only appears when the articles cover at least two domains. It keeps its state in
// the page, not in the address, so that /blog stays a static page.
export function BlogList({ articles }: { articles: ArticleSummary[] }) {
  const [selected, setSelected] = useState<DomainId | "all">("all");

  const presentDomains = DOMAINS.filter((domain) =>
    articles.some((article) => article.domain === domain.id),
  );
  const showFilter = presentDomains.length >= 2;
  const visible =
    selected === "all" ? articles : articles.filter((article) => article.domain === selected);

  return (
    <>
      {showFilter && (
        <div role="group" aria-label="Filtrer par domaine" className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            aria-pressed={selected === "all"}
            onClick={() => setSelected("all")}
            className={`${PILL} ${selected === "all" ? "border-navy bg-navy text-white" : "border-[#c9d0cb] text-text hover:border-navy"}`}
          >
            Tous
          </button>
          {presentDomains.map((domain) => (
            <button
              key={domain.id}
              type="button"
              aria-pressed={selected === domain.id}
              onClick={() => setSelected(domain.id)}
              className={`${PILL} ${selected === domain.id ? "border-navy bg-navy text-white" : "border-[#c9d0cb] text-text hover:border-navy"}`}
            >
              {domain.label}
            </button>
          ))}
        </div>
      )}

      <ul className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((article) => (
          <li key={article.slug}>
            <Link
              href={`/blog/${article.slug}`}
              className="group block rounded-2xl focus-visible:ring-3 focus-visible:ring-green/40 focus-visible:outline-none"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-surface">
                {article.cover ? (
                  <Image
                    src={article.cover.src}
                    alt={article.cover.alt}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <TopographicContours side="right" />
                )}
              </div>
              <p className="mt-4 text-[11px] font-bold tracking-[0.13em] text-[#5d6b74] uppercase">
                {domainById(article.domain).label}
              </p>
              <h2 className="mt-2 font-heading text-[22px] leading-tight font-extrabold tracking-[-0.03em] text-text group-hover:text-green">
                {article.title}
              </h2>
              <p className="mt-3 text-base text-[#3c4a54]">{article.description}</p>
              <p className="mt-3 text-sm text-[#596870]">{formatDate(article.publishedAt)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}