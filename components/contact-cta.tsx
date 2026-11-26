import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Eyebrow } from "@/components/eyebrow";
import { SECTION_PADDING } from "@/lib/design";

export function ContactCta() {
  return (
    <section id="contact" className={SECTION_PADDING}>
      <div className="text-center">
        <Eyebrow>Premier échange gratuit</Eyebrow>
        <h2 className="mt-4 font-heading text-[40px] leading-[1.05] font-extrabold tracking-[-0.055em] text-text sm:text-[50px]">
          Commençons
          <br />
          simplement.
        </h2>
        <p className="mx-auto mt-[22px] mb-7 max-w-[650px] text-lg text-[#596870]">
          Expliquez-moi votre situation avec vos mots. Vous n&apos;avez pas besoin d&apos;avoir un
          cahier des charges. Je vous réponds sous 24 à 48 heures.
        </p>
      </div>
      <div className="mx-auto mt-10 max-w-[640px]">
        <ContactForm />
      </div>
      <p className="mx-auto mt-8 max-w-[640px] text-center text-base text-[#596870]">
        Vous êtes déjà client ?{" "}
        <Link
          href="/parrainage"
          className="rounded-sm underline underline-offset-2 outline-none hover:text-green focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Présentez-moi un confrère et recevez un crédit
        </Link>
        .
      </p>
    </section>
  );
}
