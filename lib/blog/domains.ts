// The four service domains. An article's `domain` is the name of the matching service page
// (without the leading slash). Kept free of any import so that the browser can load it.
export const DOMAIN_IDS = [
  "creation-site-internet",
  "automatisation",
  "intelligence-artificielle",
  "outils-metier",
] as const;

export type DomainId = (typeof DOMAIN_IDS)[number];

export type Domain = { id: DomainId; label: string; path: string };

const DOMAIN_BY_ID: Record<DomainId, Domain> = {
  "creation-site-internet": {
    id: "creation-site-internet",
    label: "Création de site internet",
    path: "/creation-site-internet",
  },
  automatisation: {
    id: "automatisation",
    label: "Automatisation",
    path: "/automatisation",
  },
  "intelligence-artificielle": {
    id: "intelligence-artificielle",
    label: "Intelligence artificielle",
    path: "/intelligence-artificielle",
  },
  "outils-metier": {
    id: "outils-metier",
    label: "Outils métier",
    path: "/outils-metier",
  },
};

export const DOMAINS: readonly Domain[] = DOMAIN_IDS.map((id) => DOMAIN_BY_ID[id]);

export function domainById(id: DomainId): Domain {
  return DOMAIN_BY_ID[id];
}