import Image from "next/image";
import { Phone } from "lucide-react";
import { ArrowLink } from "@/components/arrow-link";
import { ContactCtaButton } from "@/components/contact-cta-button";
import { Eyebrow } from "@/components/eyebrow";
import { TopographicContours } from "@/components/topographic-contours";
import { SITE } from "@/lib/content";
import { SECTION_PADDING, SECTION_TITLE } from "@/lib/design";
import { pageMetadata } from "@/lib/seo";

const SECTION_HEADING = "font-heading text-[24px] font-extrabold tracking-[-0.03em] text-text";

export const metadata = pageMetadata({
  title: "Parrainage",
  description:
    "Présentez un confrère à MetaVosgiens : vous recevez un crédit de 10 % du premier devis qu'il règle, utilisable pendant 12 mois, et il reçoit un geste de bienvenue.",
  path: "/parrainage",
});

const STEPS = [
  {
    title: "Vous me présentez la personne",
    text: "Avec son accord. Je ne contacte personne sans votre accord préalable ni celui de la personne.",
  },
  {
    title: "Je lui propose un devis",
    text: "À mes conditions habituelles. Je reste libre d'accepter ou non le devis, et je vous informe de chaque étape.",
  },
  {
    title: "Vous êtes remercié, elle aussi",
    text: "Si elle signe et règle son premier devis, vous recevez un crédit de 10 % du montant de ce devis, utilisable pendant 12 mois.",
  },
] as const;

const SPONSOR_BENEFITS = [
  "Un crédit de 10 % du premier devis réglé par la personne que vous présentez. Par exemple, pour un premier devis de 590 €, le crédit est de 59 €.",
  "Utilisable pendant 12 mois sur mes prestations : hébergement et suivi, mises à jour ou nouveau projet.",
  "Accordé une fois par personne recommandée, après encaissement complet de son premier devis.",
  "Non remboursable en espèces et non cumulable avec une autre remise.",
] as const;

const REFERRED_BENEFITS = [
  "Un geste de bienvenue : le premier mois de son forfait mensuel (hébergement, suivi) est offert, quand sa prestation comporte un forfait mensuel.",
  "Un premier échange gratuit et sans engagement.",
  "Un prix précisé par écrit avant que quoi que ce soit ne démarre.",
] as const;

const CONDITIONS = [
  "Ouvert à tout client de MetaVosgiens dont la prestation est livrée.",
  "Le parrain présente une personne qui n'est pas déjà en contact avec l'agence et qui a donné son accord.",
  "Crédit de 10 % du montant du premier devis payé par la personne recommandée, dans la limite de 500 € de crédits en cours de validité à tout moment par parrain.",
  "Crédit acquis après encaissement complet du premier devis, valable 12 mois, imputable sur les prestations de l'agence, non cumulable avec une autre remise, non remboursable en espèces. Un crédit ne s'impute que sur une seule facture à la fois, au plus à hauteur de 50 % de son montant, et un crédit non consommé à l'échéance des 12 mois est perdu.",
  "Les opérations offertes (sites offerts de lancement) n'ouvrent pas droit au crédit.",
  "L'agence reste libre d'accepter ou non le devis de la personne recommandée.",
  "L'agence peut modifier ou suspendre ce dispositif, sans effet sur les crédits déjà acquis.",
] as const;

const FAQ = [
  {
    question: "Qui peut parrainer ?",
    answer:
      "Tout client de MetaVosgiens dont la prestation est livrée. La personne que vous présentez ne doit pas déjà être en contact avec l'agence.",
  },
  {
    question: "Comment me présenter quelqu'un ?",
    answer: `Écrivez-moi à ${SITE.contactEmail} ou par le formulaire de contact, en précisant « parrainage » et en indiquant que la personne est d'accord. Je vous informe ensuite de chaque étape.`,
  },
  {
    question: "Que se passe-t-il si la personne ne signe pas ?",
    answer:
      "Aucun crédit n'est accordé : il l'est après encaissement complet de son premier devis. Rien ne change pour vous, et je reste libre d'accepter ou non son devis.",
  },
  {
    question: "Puis-je utiliser mon crédit sur n'importe quelle facture ?",
    answer:
      "Sur les prestations de l'agence, une seule facture à la fois, jusqu'à la moitié de son montant. Le crédit est valable 12 mois : ce qui n'est pas consommé à l'échéance est perdu. Il n'est pas remboursable en espèces.",
  },
] as const;

export default function ParrainagePage() {
  return (
    <main>
      <section className="grid grid-cols-1 gap-8 px-5 py-10 md:min-h-[520px] md:grid-cols-[1fr_1.1fr] md:gap-10 md:px-7 md:pt-[42px] md:pb-5">
        <div className="flex flex-col justify-center md:py-[40px] md:pb-16">
          <Eyebrow>Parrainage</Eyebrow>
          <h1 className="mt-4 font-heading text-[38px] leading-[1.05] font-extrabold tracking-[-0.045em] text-text sm:text-[46px] md:text-[44px] md:tracking-[-0.055em] lg:text-[56px]">
            Vous êtes satisfait de votre travail avec MetaVosgiens ? Faites-en profiter un confrère.
          </h1>
          <p className="mt-5 max-w-[560px] text-base text-[#3c4a54] md:text-lg">
            Une bonne recommandation vaut mieux qu&apos;une publicité. Si vous connaissez un artisan,
            un commerçant ou une petite entreprise qui pourrait avoir besoin d&apos;un site ou de
            gagner du temps, présentez-le-moi : vous êtes remercié, et la personne recommandée aussi.
          </p>
          <div className="mt-7">
            <ContactCtaButton />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="relative min-h-[300px] overflow-hidden rounded-bl-[26px] md:min-h-[460px]"
        >
          <Image
            src="/images/local-vosges.jpg"
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 [background:linear-gradient(160deg,rgba(23,50,77,0.05)_0%,rgba(23,50,77,0.15)_55%,rgba(23,50,77,0.55)_100%)]" />
          <TopographicContours side="right" />
        </div>
      </section>

      <section className={`bg-[#eef0ec] ${SECTION_PADDING}`}>
        <div className="max-w-[640px]">
          <h2 className={`leading-[1.1] text-text ${SECTION_TITLE}`}>Comment ça marche</h2>
          <p className="mt-3 text-base text-[#3c4a54] md:text-lg">
            Pas de plateforme ni de formulaire compliqué : une simple mise en relation.
          </p>
        </div>
        <ol className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="border-t border-[#cfd5d0] pt-4">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 place-items-center rounded-full border-2 border-green text-sm font-bold text-green"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-heading text-[18px] font-extrabold text-text">{step.title}</h3>
              <p className="mt-1 max-w-[440px] text-[#5a6870]">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={SECTION_PADDING}>
        <div className="max-w-[640px]">
          <h2 className={`leading-[1.1] text-text ${SECTION_TITLE}`}>Ce que chacun reçoit</h2>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className={SECTION_HEADING}>Vous, le parrain</h3>
            <ul className="mt-4">
              {SPONSOR_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="border-t border-[#cfd5d0] py-4 text-base text-[#3c4a54] md:text-lg"
                >
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={SECTION_HEADING}>La personne recommandée</h3>
            <ul className="mt-4">
              {REFERRED_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="border-t border-[#cfd5d0] py-4 text-base text-[#3c4a54] md:text-lg"
                >
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={`relative overflow-hidden bg-navy ${SECTION_PADDING}`}>
        <TopographicContours side="right" />
        <div className="relative grid grid-cols-1 gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <div>
            <Eyebrow variant="onDark">À savoir</Eyebrow>
            <h2 className={`mt-4 leading-[1.1] text-white ${SECTION_TITLE}`}>
              Conditions du parrainage
            </h2>
          </div>
          <ol className="grid grid-cols-1 gap-4">
            {CONDITIONS.map((condition, index) => (
              <li
                key={condition}
                className="flex gap-4 border-t border-white/20 pt-4 text-base text-[#d5dddf] first:border-t-0 first:pt-0"
              >
                <span aria-hidden="true" className="font-heading font-extrabold text-[#6fa87d]">
                  {index + 1}.
                </span>
                <span>{condition}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className={`grid grid-cols-1 gap-10 bg-[#eef0ec] md:grid-cols-[0.95fr_1.05fr] md:gap-20 ${SECTION_PADDING}`}
      >
        <div className="md:sticky md:top-[110px] md:self-start">
          <h2 className={`leading-[1.1] text-text ${SECTION_TITLE}`}>Questions fréquentes</h2>
          <p className="mt-4 max-w-[420px] text-base text-[#3c4a54] md:text-lg">
            Une autre question ? Posez-la lors du premier échange, il est gratuit et sans
            engagement.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8">
          {FAQ.map((entry) => (
            <div key={entry.question} className="border-t border-[#cfd5d0] pt-5">
              <h3 className="font-heading text-[19px] leading-[1.25] font-extrabold text-text">
                {entry.question}
              </h3>
              <p className="mt-2 text-base text-[#3c4a54] md:text-lg">{entry.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        className={`grid grid-cols-1 items-center gap-10 md:grid-cols-[0.95fr_1.05fr] md:gap-20 ${SECTION_PADDING}`}
      >
        <div
          aria-hidden="true"
          className="relative min-h-[280px] overflow-hidden rounded-[18px] md:min-h-[400px]"
        >
          <Image
            src="/images/about-proximite.jpg"
            alt=""
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 [background:linear-gradient(165deg,rgba(23,50,77,0.05)_0%,rgba(23,50,77,0.3)_100%)]" />
          <TopographicContours side="left" />
        </div>
        <div>
          <h2 className={SECTION_HEADING}>Vous connaissez quelqu&apos;un ?</h2>
          <p className="mt-3 text-base text-[#3c4a54] md:text-lg">
            Écrivez-moi à{" "}
            <a
              href={`mailto:${SITE.contactEmail}`}
              className="rounded-sm underline underline-offset-2 outline-none hover:text-green focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {SITE.contactEmail}
            </a>{" "}
            ou par le formulaire de contact. Cette page est publiée par Christopher Bichon,
            fondateur de MetaVosgiens, votre seul interlocuteur.
          </p>
          <p className="mt-4 flex items-center gap-2 text-base text-[#3c4a54] md:text-lg">
            <Phone size={20} aria-hidden="true" />
            <a
              href={`tel:${SITE.contactPhoneHref}`}
              className="rounded-sm underline underline-offset-2 outline-none hover:text-green focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {SITE.contactPhone}
            </a>
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-[22px] gap-y-4">
            <ContactCtaButton />
            <ArrowLink href="/a-propos">Qui je suis et comment je travaille</ArrowLink>
          </div>
        </div>
      </section>
    </main>
  );
}
