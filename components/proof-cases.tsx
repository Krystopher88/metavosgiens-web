import { ArrowLink } from "@/components/arrow-link";
import { Eyebrow } from "@/components/eyebrow";
import { SECTION_PADDING, SECTION_TITLE } from "@/lib/design";

const PROOF_CASES = [
  {
    kicker: "Site internet & visibilité",
    headline: "Un site qui génère des contacts qualifiés.",
    body: "Artisan du bâtiment : absence de présence en ligne. Création d'un site vitrine structuré pour le référencement local, fiche Google optimisée, formulaires de contact clairs. Résultat : premiers appels entrants dès le premier mois, sans publicité payante.",
    service: "creation-site-internet",
    serviceLabel: "Création de site internet",
  },
  {
    kicker: "Automatisation des processus",
    headline: "Fin des saisies en double entre outils.",
    body: "Cabinet d'expertise-comptable : devis, factures et relances recopiés manuellement entre trois logiciels. Mise en place d'un flux automatisé qui propage l'information d'un outil à l'autre. Résultat : 6 h gagnées par semaine, zéro oubli de relance.",
    service: "automatisation",
    serviceLabel: "Automatisation",
  },
  {
    kicker: "Outil métier sur mesure",
    headline: "Un logiciel qui suit les règles du métier.",
    body: "Entreprise de négoce : suivi de stocks, tournées et tarifs spécifiques gérés dans des tableurs fragiles. Conception d'une application web sur mesure (dashboard, saisie terrain, exports comptables). Résultat : fin des erreurs de saisie, visibilité temps réel pour la direction.",
    service: "outils-metier",
    serviceLabel: "Outils métier",
  },
] as const;

export function ProofCases() {
  return (
    <section id="proof" className={`bg-navy ${SECTION_PADDING}`}>
      <div className="mb-8 flex items-end justify-between gap-10 md:mb-[38px]">
        <div>
          <Eyebrow variant="onDark">Des problèmes réels. Des solutions concrètes.</Eyebrow>
          <h2 className={`${SECTION_TITLE} text-white`}>
            Trois exemples,
            <br className="hidden md:block" /> trois transformations.
          </h2>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {PROOF_CASES.map((proofCase) => (
          <article
            key={proofCase.kicker}
            className="flex min-h-[300px] flex-col rounded-[15px] bg-white p-[27px] text-text"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.09em] text-[#69777e]">
              {proofCase.kicker}
            </p>
            <h3 className="my-4 font-heading text-[26px] font-extrabold tracking-[-0.04em]">
              {proofCase.headline}
            </h3>
            <p className="max-w-[410px] text-[#56656d]">{proofCase.body}</p>
            <div className="mt-auto pt-4 flex items-center justify-between">
              <ArrowLink href={`/${proofCase.service}`}>{proofCase.serviceLabel}</ArrowLink>
              <ArrowLink href="/#contact">Un besoin similaire ?</ArrowLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
