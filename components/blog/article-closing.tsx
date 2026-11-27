import Image from "next/image";
import { ArrowLink } from "@/components/arrow-link";
import { ContactCtaButton } from "@/components/contact-cta-button";
import { TopographicContours } from "@/components/topographic-contours";
import { domainById, type DomainId } from "@/lib/blog/domains";
import { SECTION_PADDING } from "@/lib/design";

// Closing block shared by every article. It is built here, from the article's domain, so that
// no article can leave out the link to its service page.
export function ArticleClosing({ domain }: { domain: DomainId }) {
  const { label, path } = domainById(domain);

  return (
    <section
      className={`grid grid-cols-1 items-center gap-10 md:grid-cols-[0.95fr_1.05fr] md:gap-20 ${SECTION_PADDING}`}
    >
      <div
        aria-hidden="true"
        className="relative min-h-[280px] overflow-hidden rounded-[18px] md:min-h-[360px]"
      >
        <Image
          src="/images/hero-vosges.jpg"
          alt=""
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-cover object-left"
        />
        <div className="absolute inset-0 [background:linear-gradient(165deg,rgba(23,50,77,0.05)_0%,rgba(23,50,77,0.3)_100%)]" />
        <TopographicContours side="left" />
      </div>
      <div>
        <h2 className="font-heading text-[34px] leading-[1.1] font-extrabold tracking-[-0.045em] text-text md:text-[44px]">
          Où je peux intervenir
        </h2>
        <p className="mt-4 text-base text-[#3c4a54] md:text-lg">
          Ce thème relève de mon domaine « {label} ». Parlons de ce que je peux faire pour votre
          entreprise : le premier échange est gratuit et sans engagement.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-[22px] gap-y-4">
          <ContactCtaButton />
          <ArrowLink href={path}>{`Voir la page « ${label} »`}</ArrowLink>
        </div>
      </div>
    </section>
  );
}
