# Conception — Blog `/blog` alimenté par l'API de KrystOS

Rédigé le 2026-10-23 à 19:27 (Europe/Paris), à l'issue d'un brainstorming avec Christopher.
Statut : **remplacé le 2026-11-26** par `2026-11-26-blog-design.md` (KrystOS n'avance plus : articles en fichiers dans le dépôt, sans API). Conservé pour l'historique ; la partie API n'est plus d'actualité.

Ce document sert aux deux côtés du chantier : le site de l'agence (ce dépôt) et l'agent de développement de KrystOS. Ce qui est marqué **[décidé]** vient de Christopher. Ce qui est marqué **[ma proposition]** est un choix fait pendant la rédaction, à confirmer ou corriger.

## 1. Intention

Ajouter au site un blog 100 % orienté référencement, sur les sujets du cœur de métier de l'agence (par exemple « l'IA pour une TPE »), pour pousser le référencement de `metavosgiens.com` et alimenter les quatre pages de service en liens internes.

Les articles sont écrits par un agent de l'écosystème KrystOS, en s'inspirant de sources existantes sans les recopier. Il n'y a **pas de back-office**. KrystOS devient le « centre nerveux » du contenu et pourra alimenter d'autres sites : le site de l'agence n'est que son premier consommateur.

## 2. Décisions

| # | Décision | Origine |
|---|---|---|
| D1 | Le blog vit sur `metavosgiens.com/blog`, **pas** sur un sous-domaine. Un sous-domaine est le plus souvent traité par Google comme un site à part et ne renforcerait pas le domaine principal. | décidé |
| D2 | Le site **n'a pas de base de données**. Les articles et les métriques vivent côté KrystOS. | décidé |
| D3 | Le site lit une **API de contenu exposée par KrystOS**, côté serveur, avec un cache (approche A). Rejetés : dépôt Git alimenté par KrystOS avec redéploiement (chaque article effacerait les logs de visites et demanderait un accès en écriture au VPS), petite base de données dans le site (duplique KrystOS, ajoute volume, sauvegardes et migrations). | décidé |
| D4 | Les KPI (clics par article et par réseau) sont **relevés par KrystOS**, qui va les chercher (PostHog, logs du site). Le site ne les envoie à personne. | décidé |
| D5 | Une page `/blog` (liste filtrable) et une page par article, selon la charte graphique du site. | décidé |
| D6 | Plusieurs **gabarits** d'article, choisis par l'agent, pour que les articles ne soient pas tous construits pareil. | décidé |
| D7 | Un **seul filtre** sur `/blog` : les quatre domaines existants (création de site internet, automatisation, intelligence artificielle, outils métier). Les tags libres existent dans le contrat mais ne sont pas affichés comme filtres au départ. | décidé |
| D8 | Les articles sont écrits par nous (l'agent), inspirés de sources, jamais copiés. | décidé |

## 3. Buts, non-buts, anti-buts

**Buts**
- Publier un article sans toucher au code du site ni le redéployer.
- Que chaque article renvoie vers la page de service de son domaine.
- Que Google reçoive du HTML complet pour chaque page du blog.
- Que le blog reste lisible si KrystOS est indisponible.

**Non-buts** (pour cette première version)
- Pas de base de données, de CMS, de back-office ni d'authentification dans le site.
- Pas de commentaires, de recherche texte, de newsletter, de flux RSS.
- Pas de tableau de bord de métriques dans le site.
- Pas de filtre par tag, pas de multilingue.

**Anti-buts** (un échec même si « ça marche »)
- Des articles génériques produits en série, sans apport propre ni source citée.
- Un blog qui tombe ou affiche une erreur quand KrystOS est lent ou arrêté.
- Un agent qui peut casser la charte, injecter du HTML ou du script dans une page.
- Un brouillon visible publiquement.

## 4. Contraintes (issues du projet)

- Next.js 16.3.5, TypeScript, Tailwind, shadcn/ui ; `output: "standalone"` ; un conteneur Docker derrière le Caddy partagé du VPS.
- Aucune dépendance ajoutée sans besoin réel (`CLAUDE.md`). `zod` est déjà présent et sert à valider le contrat.
- Voix du site : « je », pas de jargon, jamais « numérique » comme catégorie, aucun chiffre, résultat client, logo ou témoignage inventé, cas clients anonymisés.
- JS client limité au strict nécessaire ; accessibilité, navigation clavier, `prefers-reduced-motion`.
- Les logs du conteneur sont effacés à chaque `deploy.sh prod --build`.
- HSTS du site sans `includeSubDomains` : sans effet ici puisque le blog n'est pas sur un sous-domaine.

## 5. Le contrat d'API (version 1) — [ma proposition]

C'est l'interface entre KrystOS et le site. Il est la référence unique : toute modification passe par les deux côtés. Elle ne casse jamais la version 1 (ajouts de champs seulement ; changement cassant = `/v2`).

**Accès.** Le serveur du site appelle l'API avec une clé d'accès dans un en-tête `Authorization: Bearer`. La clé n'est jamais envoyée au navigateur. Seuls les articles au statut « publié » sont renvoyés ; les brouillons n'existent pas pour cette API.

**Points d'entrée**
- `GET /api/v1/articles` : la liste, résumés seulement. Paramètres : `domain` (optionnel), `limit`, `cursor`. Tri : du plus récent au plus ancien.
- `GET /api/v1/articles/{slug}` : un article complet. `404` si le slug n'existe pas ou n'est pas publié.

**Un article** (champs)

| Champ | Type | Remarque |
|---|---|---|
| `slug` | texte | minuscules, chiffres, tirets ; stable : l'URL en dépend |
| `title` | texte | titre de la page (H1) |
| `description` | texte | description pour Google et le partage, environ 150 caractères |
| `domain` | `creation-site-internet` \| `automatisation` \| `intelligence-artificielle` \| `outils-metier` | identique au chemin de la page de service |
| `tags` | liste de textes | pas affichés comme filtres en V1 |
| `publishedAt`, `updatedAt` | date ISO 8601 | `updatedAt` change uniquement si le contenu change vraiment |
| `template` | texte | nom de gabarit (voir §6) |
| `cover` | image | voir « Image » |
| `blocks` | liste de blocs | voir « Blocs » |
| `sources` | liste `{name, url}` | sources dont l'article s'inspire ; affichées en fin d'article |

La liste renvoie tout sauf `blocks`.

**Image** : `{ url, alt, width, height }`. L'URL est en https, stable, et pointe vers une adresse publique. `alt` est obligatoire.

**Blocs** (chacun a un `type`)
- `heading` : `level` (2 ou 3), `text`.
- `paragraph` : `text`.
- `list` : `ordered` (booléen), `items` (liste de textes).
- `image` : une image avec `caption` facultatif.
- `quote` : `text`, `attribution` facultatif.
- `callout` : `variant` (`info` \| `conseil` \| `attention`), `text`.

Les textes n'acceptent **aucun HTML**. Un sous-ensemble de mise en forme en ligne est admis : `**gras**`, `*italique*`, `[texte](https://…)`. Le site l'interprète lui-même ; tout autre contenu est affiché comme du texte.

**Rafraîchissement du cache.** À chaque publication ou modification, KrystOS appelle `POST {site}/api/revalidate` avec le secret partagé et, facultativement, le `slug`. Le site vide alors le cache concerné.

**Question de l'agent de développement de KrystOS** : tout ce qui précède est une proposition. KrystOS peut y répondre ou demander des changements, tant que le contrat reste unique et écrit.

## 6. Les gabarits — [ma proposition]

Le champ `template` ne décide que de la **structure** (mise en page, place de l'image de couverture, présence d'un sommaire, mise en avant d'un encadré). La charte (couleurs, polices, espacements, composants) reste dans le site.

- Un nom inconnu du site n'est pas une erreur : l'article s'affiche avec le gabarit par défaut.
- Le contenu (`blocks`) est le même quel que soit le gabarit.
- Première version : **un seul gabarit complet** (`guide` : article pratique avec sommaire). Les suivants s'ajoutent ensuite, un par un, sans toucher au reste. Pistes de noms : `cas-concret`, `question-reponse`.
- Le nombre et la forme exacte des gabarits suivants seront fixés avec Christopher au moment de les ajouter.

## 7. Côté site de l'agence

1. **Client de l'API.** Lecture côté serveur, validation de chaque réponse avec `zod`. Un article invalide est écarté et journalisé, il n'écrase pas une page valide.
2. **Cache.** Chaque page est générée au premier accès puis gardée. Rafraîchissement à intervalle régulier (**1 h, ma proposition**) et à la demande par l'appel de §5. Si l'API est indisponible, le site sert la dernière version connue. Le mécanisme exact de Next 16 est à vérifier dans la documentation au moment du plan (`fetch` avec revalidation ou cache de composants).
3. **`/blog`.** Liste des articles, filtre par domaine dans l'URL (`/blog?domaine=automatisation`) pour qu'il soit partageable. Le canonical de toutes les variantes filtrées pointe vers `/blog`. Pagination à prévoir dans le contrat (`limit`, `cursor`), à activer quand le nombre d'articles le demande.
4. **`/blog/[slug]`.** Rendu par gabarit, lien vers la page de service du domaine, sources en fin d'article.
5. **Jeu d'articles factices.** Pour développer et tester sans KrystOS. Il sert aussi de preuve que le contrat suffit.
6. **SEO.** Métadonnées et canonical par page via `lib/seo.ts`, image de partage = couverture de l'article, données structurées `BlogPosting` reliées à l'organisation et à la personne déjà déclarées dans `app/layout.tsx`, articles ajoutés à `app/sitemap.ts` (avec la vraie `updatedAt` comme `lastmod`), `/blog` et chaque article indexables, mise à jour de `public/llms.txt`.
7. **Images.** Servies par `next/image` depuis l'adresse de KrystOS : à ajouter aux domaines autorisés de `next.config.ts` et à `img-src` de la politique de sécurité de contenu. Optimisation sur le VPS à surveiller.
8. **Chiffres.** `proxy.ts` compte aussi `/blog` et `/blog/[slug]` : un événement propre (le nom du chemin porte l'article), avec `src` comme aujourd'hui. Mise à jour de la politique de confidentialité, qui décrit ce comptage uniquement pour l'offre et l'accueil.
9. **Navigation.** Ajout d'un lien « Blog » : en-tête ou pied de page, **à confirmer par Christopher** (la navigation du `CLAUDE.md` est aujourd'hui fixée).
10. **Documentation.** Mise à jour de `docs/PRD.md` (le blog est en « hors périmètre V1 »), `docs/ARCHITECTURE.md`, `CLAUDE.md` (liste de navigation), `scripts/seo-check.sh`, et une entrée dans `docs/decisions/`.
11. **Déploiement.** Deux variables dans `.env.prod.local` (adresse de l'API, clé) et un secret pour le rafraîchissement ; le conteneur du site doit pouvoir joindre l'API (réseau Docker partagé ou adresse publique).

## 8. Côté KrystOS (ce que le contrat exige)

1. Stocker les articles et exposer l'API de lecture de §5, avec la clé d'accès.
2. Appeler le point de rafraîchissement du site à chaque publication ou modification.
3. Générer les images et les héberger à une adresse publique stable.
4. Un agent rédacteur qui produit des articles conformes au contrat, avec les règles éditoriales du §4 (voix « je », pas de jargon, aucun chiffre inventé, sources citées, article écrit et non copié).
5. Collecter les KPI : PostHog et logs du site. Comme les logs sont effacés à chaque redéploiement, la relève doit être régulière, et KrystOS doit pouvoir lire ces logs sur le VPS (accès à définir).

**À décider côté KrystOS** : qui bascule un article de brouillon à publié, l'agent seul ou après relecture de Christopher. Pour le premier article, Christopher le relit.

## 9. Ordre de réalisation

1. Valider ce document, puis fixer le contrat avec l'agent de développement de KrystOS.
2. En parallèle : le site sur les articles factices (§7, points 1 à 6), et l'API côté KrystOS (§8, points 1 à 3).
3. Connexion des deux, test de bout en bout, déploiement.
4. Un premier vrai article, écrit par l'agent et relu par Christopher.
5. Les chiffres (§7 point 8 et §8 point 5).
6. Les gabarits suivants, un par un, quand il y a de vrais articles qui en ont besoin.

Le développement se fera en échange direct entre moi et l'agent de développement de KrystOS ; le mode d'échange est à fixer au lancement.

## 10. Points ouverts

- Nom, nombre et forme exacte des gabarits après le premier.
- Emplacement du lien « Blog » (en-tête ou pied de page).
- Adresse publique et domaine des images.
- Accès de KrystOS aux logs du site sur le VPS.
- Validation d'un article avant publication (décision KrystOS).
- Rythme de publication visé, pour dimensionner le cache.
