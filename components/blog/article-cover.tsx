import Image from "next/image";
import { TopographicContours } from "@/components/topographic-contours";
import type { ArticleImage } from "@/lib/blog/articles";

// Without a cover image, the site's contour lines fill the same space.
export function ArticleCover({ cover }: { cover?: ArticleImage }) {
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-surface">
      {cover ? (
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          priority
          sizes="(min-width: 1024px) 960px, 100vw"
          className="object-cover"
        />
      ) : (
        <TopographicContours side="right" />
      )}
    </div>
  );
}