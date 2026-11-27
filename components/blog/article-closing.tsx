import { ArrowLink } from "@/components/arrow-link";
import { ContactCtaButton } from "@/components/contact-cta-button";
import { domainById, type DomainId } from "@/lib/blog/domains";
import { SECTION_PADDING } from "@/lib/design";

// Closing block shared by every article. It is built here, from the article's domain, so that
// no article can leave out the link to its service page.
export function ArticleClosing({ domain }: { domain: DomainId }) {
  const { label, path } = domainById(domain);

  return (
    <section className={SECTION_PADDING}>
      <div className="mx-auto max-w-[720px] rounded-2xl bg-surface p-8">
        <h2 className="font-heading text-[26px] font-extrabold tracking-[-0.03em] text-text">
          Où je peux intervenir
        </h2>
        <p className="mt-4 text-base leading-7 text-[#3c4a54] md:text-lg">
          Ce thème relève de mon domaine « {label} ». Parlons de ce que je peux faire pour votre
          entreprise : le premier échange est gratuit et sans engagement.
        </p>
        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
          <ContactCtaButton />
          <ArrowLink href={path}>{`Voir la page « ${label} »`}</ArrowLink>
        </div>
      </div>
    </section>
  );
}