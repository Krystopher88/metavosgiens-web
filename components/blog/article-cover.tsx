import Image from "next/image";
import { TopographicContours } from "@/components/topographic-contours";
import type { ArticleImage } from "@/lib/blog/articles";

// Without a cover image, the site's contour lines fill the same space.
export function ArticleCover({ cover }: { cover?: ArticleImage }) {
  return (
    <div className="relative min-h-[300px] overflow-hidden rounded-bl-[26px] bg-surface md:min-h-[460px]">
      {cover ? (
        <>
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            priority
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 [background:linear-gradient(160deg,rgba(23,50,77,0.05)_0%,rgba(23,50,77,0.15)_55%,rgba(23,50,77,0.55)_100%)]" />
        </>
      ) : null}
      <TopographicContours side="right" />
    </div>
  );
}
