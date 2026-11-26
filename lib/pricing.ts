export type PriceLine = {
  label: string;
  price?: string;
  hint?: string;
};

export type ServicePricing = {
  title: string;
  href: string;
  linkLabel: string;
  lines: readonly PriceLine[];
  options?: readonly PriceLine[];
  monthly?: readonly PriceLine[];
  monthlyNote?: string;
};

export const PRICE_NOTE =
  "* Prix d'entrée. Le prix final dépend de votre besoin et de vos outils : il vous est précisé par écrit avant que quoi que ce soit ne démarre.";

const ENGAGEMENT_NOTE =
  "Sans engagement de durée, avec un préavis d'un mois et un export complet gratuit.";

const ANNUAL_NOTE =
  "Payés à l'année, les forfaits du site offrent deux mois : 190 € pour l'hébergement, 390 € pour la sérénité.";

export const SERVICE_PRICING: readonly ServicePricing[] = [
  {
    title: "Site internet",
    href: "/creation-site-internet",
    linkLabel: "Voir la création de site internet",
    lines: [
      {
        label: "Site de 6 pages",
        price: "à partir de 590 €*",
        hint: "Accueil, prestations, à propos, contact, mentions légales, politique de confidentialité. Avec un formulaire de contact, une galerie photos, un site adapté au téléphone, un référencement local limité aux balises et à la fiche Google, votre fiche Google créée ou mise à jour et les liens vers vos réseaux sociaux. Le nom de domaine, à votre nom, reste à votre charge.",
      },
      {
        label: "Pour aller plus loin",
        price: "sur devis",
        hint: "Réservation en ligne ou agenda, boutique, espace client, logo et identité visuelle, photographie, nouvelles pages en volume, refonte, blog.",
      },
    ],
    options: [
      { label: "Page supplémentaire, textes fournis par vous", price: "60 €*" },
      { label: "Rédaction des textes du site, 6 pages", price: "150 €*" },
      { label: "Formulaire avancé de devis ou de commande", price: "120 €*" },
      { label: "Galerie étendue ou page de réalisations", price: "90 €*" },
      { label: "Fiche Google seule, créée ou optimisée", price: "90 €*" },
      { label: "Adresse e-mail professionnelle sur votre domaine", price: "60 €*" },
    ],
    monthly: [
      {
        label: "Site : hébergement",
        price: "19 € par mois",
        hint: "Hébergement, site sécurisé, sauvegardes, mises à jour de sécurité, renouvellement du nom de domaine à votre nom (les frais du domaine restent à votre charge) et export complet gratuit.",
      },
      {
        label: "Site : sérénité",
        price: "39 € par mois",
        hint: "Tout l'hébergement, plus 1 heure de modifications de contenu par mois, le suivi de votre fiche Google et un rapport tous les trois mois (visites, appels, demandes).",
      },
    ],
    monthlyNote: `${ENGAGEMENT_NOTE} ${ANNUAL_NOTE}`,
  },
  {
    title: "Automatisation",
    href: "/automatisation",
    linkLabel: "Voir l'automatisation des tâches",
    lines: [
      {
        label: "Simple",
        price: "à partir de 250 €*",
        hint: "Un flux entre deux outils.",
      },
      {
        label: "Standard",
        price: "à partir de 450 €*",
        hint: "Plusieurs étapes et plusieurs outils.",
      },
      {
        label: "Avancée",
        price: "à partir de 900 €*",
        hint: "Plusieurs flux liés, connexions entre outils, validation humaine sur les actions sensibles.",
      },
      {
        label: "Bon à savoir",
        hint: "Les licences et abonnements de vos outils restent à votre charge. Les actions irréversibles (envoi massif, suppression, paiement) restent soumises à votre validation.",
      },
    ],
    monthly: [
      {
        label: "Automatisation : suivi",
        price: "29 € par mois",
        hint: "Surveillance, corrections courantes et 30 minutes par mois. Proposé quand votre automatisation est hébergée chez moi. Sinon elle vous est remise avec sa documentation, et une intervention ultérieure se fait sur devis.",
      },
    ],
    monthlyNote: ENGAGEMENT_NOTE,
  },
  {
    title: "Intelligence artificielle",
    href: "/intelligence-artificielle",
    linkLabel: "Voir l'intelligence artificielle",
    lines: [
      {
        label: "Atelier de prise en main",
        price: "à partir de 250 €*",
        hint: "Pour dirigeants et équipes, chez vous ou en visio. Déplacement inclus jusqu'à 30 km de chez moi, frais kilométriques refacturés au-delà.",
      },
      {
        label: "Assistant sur vos informations",
        price: "à partir de 700 €*",
        hint: "Il répond aux questions courantes de vos clients ou de vos équipes.",
      },
      {
        label: "Assistant de recherche dans vos documents",
        price: "à partir de 1 100 €*",
        hint: "Fiches, procédures, catalogue.",
      },
      {
        label: "Veille et synthèse",
        price: "à partir de 250 €*",
        hint: "Mise en place d'une veille sur vos concurrents, vos clients visés ou votre secteur, avec synthèse automatique.",
      },
      {
        label: "Bon à savoir",
        hint: "Trier, résumer ou préparer une réponse à relire : voir l'automatisation.",
      },
    ],
  },
  {
    title: "Outils métier",
    href: "/outils-metier",
    linkLabel: "Voir les outils métier sur mesure",
    lines: [
      {
        label: "Outil simple",
        price: "à partir de 1 500 €*",
        hint: "Par exemple le suivi de vos demandes et de vos devis, avec un formulaire, un tableau de suivi et des statuts.",
      },
      {
        label: "Outil standard",
        price: "à partir de 3 400 €*",
        hint: "Par exemple la gestion de vos clients, de vos devis et de votre planning, avec des rôles pour une petite équipe.",
      },
      {
        label: "Outil avancé",
        price: "sur devis",
        hint: "Plusieurs modules liés, connexions à d'autres outils, droits d'accès précis, intelligence artificielle intégrée.",
      },
    ],
    monthly: [
      {
        label: "Outil métier : hébergement et suivi",
        price: "59 € par mois",
        hint: "Hébergement de votre outil et de ses données, sauvegardes, mises à jour de sécurité, surveillance et 30 minutes de corrections par mois. Proposé quand l'outil est hébergé chez moi.",
      },
    ],
    monthlyNote: ENGAGEMENT_NOTE,
  },
];

/**
 * Renvoie le prix d'entrée d'une ligne de tarif, sans astérisque, pour le citer en phrase.
 *
 * Lève une erreur si la ligne n'existe pas ou n'a pas de prix : un libellé renommé dans
 * `SERVICE_PRICING` fait échouer le build au lieu de laisser un texte public sans chiffre.
 */
export function entryPrice(href: string, label: string): string {
  const price = SERVICE_PRICING.find((entry) => entry.href === href)?.lines.find(
    (line) => line.label === label,
  )?.price;
  if (!price) throw new Error(`Aucun prix pour « ${label} » sur ${href}`);
  return price.replace("*", "");
}
