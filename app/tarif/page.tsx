import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { ArrowLink } from "@/components/arrow-link";
import { Eyebrow } from "@/components/eyebrow";
import { ArrowIcon } from "@/components/arrow-icon";
import { InfoHint } from "@/components/info-hint";
import { PriceTable } from "@/components/price-table";
import { ContactCtaButton } from "@/components/contact-cta-button";
import { TopographicContours } from "@/components/topographic-contours";
import { MethodFlow } from "@/components/method-flow";
import { METHOD_STEPS, SITE } from "@/lib/content";
import { SECTION_PADDING, SECTION_TITLE } from "@/lib/design";
import { PRICE_NOTE, SERVICE_PRICING } from "@/lib/pricing";
import { pageMetadata } from "@/lib/seo";

const SECTION_HEADING = "font-heading text-[24px] font-extrabold tracking-[-0.03em] text-text";

export const metadata = pageMetadata({
  title: "Tarifs",
  description:
    "Mes prix d'entrée par service : site internet, automatisation, intelligence artificielle, outils métier. Premier échange gratuit.",
  path: "/tarif",
});

const SITE_PRICING = SERVICE_PRICING[0];
const FIXED_OPTIONS = SERVICE_PRICING.flatMap((service) => service.options ?? []);
const MONTHLY_PLANS = SERVICE_PRICING.flatMap((service) => service.monthly ?? []);

const BUDGET_FACTORS = [
  {
    title: "Le nombre de pages ou d'étapes",
    text: "Une page de plus, un flux de plus, un module de plus : chaque élément ajoute du travail. C'est la raison des niveaux simple, standard et avancé.",
  },
  {
    title: "Les textes",
    text: "Fournis par vous, ou rédigés par mes soins.",
  },
  {
    title: "Les photos et visuels",
    text: "Ceux que vous avez déjà, ou ceux à réaliser. La photographie se chiffre sur devis.",
  },
  {
    title: "Vos outils actuels",
    text: "Les outils à relier entre eux. Leurs licences et abonnements restent à votre charge.",
  },
  {
    title: "Le suivi dans la durée",
    text: "Un forfait mensuel, si vous voulez que je garde votre site, votre automatisation ou votre outil en état.",
  },
] as const;

const PRICE_FAQ = [
  {
    question: "Pourquoi « à partir de » ?",
    answer:
      "Parce que le prix final dépend de votre besoin et de vos outils. Le prix affiché est le point de départ de chaque prestation. Le prix final vous est précisé par écrit avant que quoi que ce soit ne démarre.",
  },
  {
    question: "Y a-t-il des frais cachés ?",
    answer:
      "Non. Le prix vous est précisé par écrit avant le démarrage. Les licences et abonnements de vos outils restent à votre charge, et le nom de domaine de votre site est à votre nom.",
  },
  {
    question: "Que se passe-t-il si mon besoin change en cours de route ?",
    answer:
      "Rien n'est figé sans votre accord. Si votre besoin évolue, j'en parle avec vous, et rien de plus n'est fait sans votre accord.",
  },
  {
    question: "Les forfaits mensuels engagent-ils sur la durée ?",
    answer:
      "Non. Les forfaits d'hébergement et de suivi sont sans engagement de durée : un préavis d'un mois suffit, et l'export complet de vos données est gratuit.",
  },
] as const;

export default function TarifPage() {
  return (
    <main>
      <section className="grid grid-cols-1 gap-8 px-5 py-10 md:min-h-[520px] md:grid-cols-[1fr_1.1fr] md:gap-10 md:px-7 md:pt-[42px] md:pb-5">
        <div className="flex flex-col justify-center md:py-[40px] md:pb-16">
          <Eyebrow>Tarifs</Eyebrow>
          <h1 className="mt-4 font-heading text-[38px] leading-[1.05] font-extrabold tracking-[-0.045em] text-text sm:text-[46px] md:text-[44px] md:tracking-[-0.055em] lg:text-[56px]">
            Des tarifs clairs,<br />
            <span className="text-green">calculés pour votre projet.</span>
          </h1>
          <p className="mt-5 max-w-[560px] text-base text-[#3c4a54] md:text-lg">
            Voici mes prix d&apos;entrée, service par service. Le prix final dépend de votre besoin et
            de vos outils : je vous le précise par écrit avant que quoi que ce soit ne démarre. Le
            premier échange est gratuit.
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
            src="/images/about-proximite.jpg"
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover object-left"
          />
          <div className="absolute inset-0 [background:linear-gradient(160deg,rgba(23,50,77,0.05)_0%,rgba(23,50,77,0.15)_55%,rgba(23,50,77,0.55)_100%)]" />
          <TopographicContours side="right" />
        </div>
      </section>

      <section className={`relative overflow-hidden bg-navy ${SECTION_PADDING}`}>
        <TopographicContours side="right" />
        <div className="relative max-w-[640px]">
          <Eyebrow variant="onDark">Ma méthode</Eyebrow>
          <h2 className={`mt-4 leading-[1.1] text-white ${SECTION_TITLE}`}>
            Du premier échange au prix final.
          </h2>
          <p className="mt-3 text-base text-[#d5dddf] md:text-lg">
            Le prix final est précisé par écrit à l&apos;étape 4, avant que quoi que ce soit ne
            démarre. Les étapes sont les mêmes pour un site, une automatisation ou un outil métier.
          </p>
        </div>
        <div className="relative mt-10 md:mt-14">
          <MethodFlow steps={METHOD_STEPS} theme="dark" />
        </div>
      </section>

      <section className={SECTION_PADDING}>
        <div className="mb-8 flex flex-col items-start gap-4 md:mb-[38px] md:flex-row md:items-end md:justify-between md:gap-10">
          <div>
            <Eyebrow>Prix d&apos;entrée par prestation</Eyebrow>
            <h2 className={SECTION_TITLE}>Repères par type de prestation</h2>
          </div>
          <p className="max-w-[330px] text-[#64727a] md:max-w-[380px]">
            Pour chaque prestation, le prix d&apos;entrée. Survolez ou touchez le « ? » pour le
            détail de chaque ligne.
          </p>
        </div>
        <p className="mb-6 text-xs text-[#5a6870]">
          {PRICE_NOTE}
        </p>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_PRICING.map((card) => (
            <article
              key={card.title}
              className="relative flex min-h-[300px] flex-col items-start rounded-[15px] border border-[#dde1dc] bg-surface px-[26px] pt-[26px] pb-[84px] transition-transform duration-200 hover:-translate-y-1 motion-reduce:transition-none"
            >
              <Link
                href={card.href}
                aria-label={card.linkLabel}
                className="absolute inset-0 rounded-[15px] outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="absolute bottom-[22px] left-6 grid h-[42px] w-[42px] place-items-center rounded-full bg-green text-white">
                  <ArrowIcon size={18} />
                </span>
              </Link>
              <h3 className="font-[family-name:var(--font-body)] text-[28px] font-extrabold tracking-[-0.045em] text-text">
                {card.title}
              </h3>
              <ul className="mt-[25px] w-full space-y-3">
                {card.lines.map((line) => (
                  <li key={line.label} className="flex items-start justify-between gap-2">
                    <div>
                      <span className="block text-[15px] text-[#4b5b64]">{line.label}</span>
                      {line.price && (
                        <span className="block text-[13px] font-bold text-green">{line.price}</span>
                      )}
                    </div>
                    {line.hint && <InfoHint label={line.label}>{line.hint}</InfoHint>}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#cfd5d0] pt-8 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <div>
            <h3 className="font-heading text-[24px] leading-[1.1] font-extrabold tracking-[-0.03em] text-text">
              Pour commencer : le diagnostic
            </h3>
            <p className="mt-2 font-heading text-[22px] font-extrabold text-green">120&nbsp;€</p>
          </div>
          <p className="max-w-[520px] text-base text-[#3c4a54] md:text-lg">
            Une demi-journée pour repérer les tâches à automatiser, voir où l&apos;intelligence
            artificielle ou un outil sur mesure vous ferait gagner du temps, et chiffrer le tout,
            avec un document écrit. Le diagnostic est déduit de votre devis si vous le signez dans
            les 30 jours.
          </p>
        </div>
      </section>

      <section className={`bg-[#eef0ec] ${SECTION_PADDING}`}>
        <div className="mb-8 flex flex-col items-start gap-4 md:mb-[38px] md:flex-row md:items-end md:justify-between md:gap-10">
          <div>
            <Eyebrow>En complément</Eyebrow>
            <h2 className={SECTION_TITLE}>Options et abonnements</h2>
          </div>
          <p className="max-w-[330px] text-[#64727a] md:max-w-[380px]">
            Des options à prix fixe pour compléter un site, et des forfaits mensuels pour garder le
            tout en état.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="font-heading text-[24px] leading-[1.1] font-extrabold tracking-[-0.03em] text-text">
              Options à prix fixe
            </h3>
            <div className="mt-4">
              <PriceTable caption="Options à prix fixe" rows={FIXED_OPTIONS} />
            </div>
            <p className="mt-3 text-xs text-[#5a6870]">
              * Prix d&apos;entrée, précisé par écrit avant que quoi que ce soit ne démarre.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-[24px] leading-[1.1] font-extrabold tracking-[-0.03em] text-text">
              Forfaits mensuels
            </h3>
            <div className="mt-4">
              <PriceTable caption="Forfaits mensuels" rows={MONTHLY_PLANS} />
            </div>
            <p className="mt-3 text-sm text-[#3c4a54]">
              {SITE_PRICING.monthlyNote}
            </p>
          </div>
        </div>
      </section>

      <section className={`relative overflow-hidden bg-navy ${SECTION_PADDING}`}>
        <TopographicContours side="right" />
        <div className="relative grid grid-cols-1 gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <div>
            <Eyebrow variant="onDark">Avant de chiffrer</Eyebrow>
            <h2 className={`mt-4 leading-[1.1] text-white ${SECTION_TITLE}`}>
              Ce qui fait varier le budget
            </h2>
            <p className="mt-3 max-w-[420px] text-base text-[#d5dddf] md:text-lg">
              Le prix final dépend de votre besoin et de vos outils. Voici ce qui compte le plus.
            </p>
          </div>
          <ul>
            {BUDGET_FACTORS.map((factor) => (
              <li key={factor.title} className="border-t border-white/20 py-5 first:border-t-0 first:pt-0">
                <h3 className="font-heading text-[19px] leading-[1.25] font-extrabold text-white">
                  {factor.title}
                </h3>
                <p className="mt-1 text-base text-[#d5dddf]">{factor.text}</p>
              </li>
            ))}
          </ul>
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
          {PRICE_FAQ.map((entry) => (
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
          <h2 className={SECTION_HEADING}>Parlons de votre projet</h2>
          <p className="mt-3 text-base text-[#3c4a54] md:text-lg">
            Le premier échange est gratuit et sans engagement, et le prix vous est précisé par écrit
            avant que quoi que ce soit ne démarre. Cette page est publiée par Christopher Bichon,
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
          <p className="mt-6 text-base text-[#3c4a54]">
            Vous êtes déjà client ?{" "}
            <Link
              href="/parrainage"
              className="rounded-sm underline underline-offset-2 outline-none hover:text-green focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              Présentez-moi un confrère et recevez un crédit
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}