# Conception — Blog `/blog` à partir d'articles en fichiers

Rédigé le 2026-11-26 à 17:55 (Europe/Paris), à l'issue d'un brainstorming avec Christopher.
Statut : **en attente d'approbation**. Aucun code n'est écrit.

Ce document **remplace** `2026-10-23-blog-design.md` (blog alimenté par l'API de KrystOS, jamais approuvé), car KrystOS n'avance plus et ne peut plus être une brique du site. Ce qui est marqué **[décidé]** vient de Christopher. Ce qui est marqué **[ma proposition]** est un choix fait pendant la rédaction, à confirmer ou corriger.

## 1. Intention

Ajouter au site un blog qui met en évidence les endroits où l'agence peut intervenir dans l'entreprise d'un dirigeant vosgien (« un site pour une TPE, à quoi ça sert », « l'intelligence artificielle, où l'utiliser »). Chaque article renvoie vers la page de service de son domaine. Le but est de gagner en référencement sur des questions que se posent les dirigeants, et de donner aux quatre pages de service des liens internes. **[décidé]**

Les articles sont produits à partir d'articles existants : Christopher fait des recherches sur une thématique, on regroupe ce qui existe, puis on le réécrit à la manière de l'agence. Plus tard, un **agent spécialisé**, guidé par Christopher, prendra en charge cette production. **[décidé]**

## 2. Décisions

| # | Décision | Origine |
|---|---|---|
| D1 | Le blog vit sur `metavosgiens.com/blog`, pas sur un sous-domaine (un sous-domaine est le plus souvent traité par Google comme un site à part). | décidé (spec d'octobre, maintenu) |
| D2 | Les articles sont des **fichiers texte dans le dépôt**. Pas de base de données, pas de CMS, pas d'API, pas de lien avec KrystOS. Publier = ajouter le fichier, commiter, déployer. Rejetés : fichiers lus depuis un dossier du VPS (plus de mécanique pour un rythme d'articles qui ne l'exige pas), API KrystOS (à l'arrêt). | décidé |
| D3 | **Les sources ne sont pas citées** dans les articles. | décidé |
| D4 | Plusieurs **gabarits**, un par forme d'article (voir §6). Un gabarit ne décide que de la mise en page ; le contenu est le même texte simple. | décidé pour le principe, **[ma proposition]** pour les trois formes et leurs noms |
| D5 | Chaque gabarit prévoit des **emplacements d'images** (couverture et images dans le texte), libres de droit. | décidé |
| D6 | Les images sont **choisies par l'agent spécialisé**, qui a une connexion API avec une banque d'images libre de droit. Le site, lui, n'appelle jamais cette banque : l'agent télécharge l'image dans le dépôt, donc aucune clé d'accès dans le site. La banque en place est **Pexels** (clé `PEXELS_API_KEY` dans le dossier de l'agent marketing, appel direct sans serveur MCP, essai réussi le 2026-10-30 ; Unsplash écarté car son API impose un crédit, Pixabay car sa licence n'était pas confirmée à la source officielle). | décidé (le principe) ; la banque est le constat du 2026-11-26 |
| D7 | Le domaine de l'article (les quatre domaines existants) sert de filtre sur `/blog` et détermine la page de service vers laquelle l'article renvoie. | **[ma proposition]**, reprise du spec d'octobre |

## 3. Buts, non-buts, anti-buts

**Buts**
- Publier un article en ajoutant un fichier (et ses images), sans écrire de code.
- Que chaque article renvoie vers la page de service de son domaine, sans que l'auteur ait à y penser.
- Que Google reçoive du HTML complet pour chaque page du blog.
- Que le blog soit invisible (page absente, aucun lien) tant qu'il n'y a pas d'article publié.

**Non-buts** (première version)
- Pas de commentaires, de recherche texte, de newsletter, de flux RSS, de multilingue, de filtre par tag.
- Pas de back-office, pas de tableau de métriques dans le site.
- Pas de comptage de visites propre au blog (Search Console et l'analyse existante suffisent pour démarrer).

**Anti-buts** (un échec même si « ça marche »)
- Un blog de réécritures sans apport propre : Google traite le contenu produit en série sans valeur ajoutée comme du contenu de faible qualité, ce qui peut nuire à tout le site, pas seulement au blog. C'est le risque principal de ce chantier (voir §8).
- Un article qui contient un chiffre, un client, une promesse ou une affirmation que l'agence ne peut pas défendre.
- Un brouillon visible en production.
- Un article avec une image dont la licence n'est pas connue.
- Un article qui casse la charte ou injecte du HTML ou du script dans une page.

## 4. Contraintes (issues du projet)

- Next.js 16.3.5, TypeScript, Tailwind ; `output: "standalone"` ; un conteneur Docker derrière le Caddy partagé du VPS.
- Aucune dépendance ajoutée sans besoin réel (`CLAUDE.md`). Si un lecteur Markdown ou un lecteur d'en-tête de fichier est nécessaire, le choix est vérifié dans la documentation et justifié ; sinon, un petit code maison suffit pour le sous-ensemble ci-dessous.
- Voix du site : « je », vouvoiement, pas de jargon, jamais « numérique » comme catégorie, aucun chiffre ni cas client inventé, pas de « payant », pas de HT/TTC, aucun nom de client sous confidentialité.
- Composants serveur par défaut, JS client limité au strict nécessaire ; accessibilité, navigation clavier, `prefers-reduced-motion`.
- Règle du jour sur le plan du site : `lastmod` seulement s'il est vraiment exact (décision du 2026-10-03).
- `CLAUDE.md` limite aujourd'hui les pages de service et la navigation ; le blog est ajouté sur demande explicite de Christopher, ce qui est une évolution à consigner (voir §11).

## 5. Le format d'un article — [ma proposition]

Un fichier par article : `content/blog/<slug>.md`, avec un bloc d'en-tête puis le texte.

**En-tête**

| Champ | Remarque |
|---|---|
| `title` | titre de la page (H1) |
| `description` | description pour Google et le partage, environ 150 caractères |
| `domain` | `creation-site-internet`, `automatisation`, `intelligence-artificielle` ou `outils-metier` (même nom que la page de service) |
| `template` | `a-quoi-ca-sert`, `ou-l-utiliser` ou `par-ou-commencer`. Un nom inconnu n'est pas une erreur : gabarit `a-quoi-ca-sert` par défaut |
| `publishedAt` | date de publication |
| `updatedAt` | facultatif ; renseigné **seulement** si le contenu change vraiment |
| `draft` | `true` = brouillon, jamais visible en production, jamais dans le plan du site |
| `cover` | image de couverture : fichier, texte alternatif, crédit (voir ci-dessous). Facultative |

**Le texte** : titres de niveau 2 et 3, paragraphes, listes (à puces ou numérotées), `**gras**`, `*italique*`, liens `[texte](https://…)`, images `![texte alternatif](fichier)`. **Aucun HTML.** Le site transforme ce texte en éléments de page lui-même, jamais en HTML brut injecté.

**Images.** Les fichiers sont dans `public/blog/<slug>/`, à côté de l'article, environ 1 600 pixels de large au maximum. Pour chaque image (couverture ou dans le texte), l'en-tête contient : `alt` (texte alternatif, **obligatoire**), `source` (nom de la banque), `sourceUrl`, `licence`, `auteur`. Ces champs ne sont pas affichés ; ils servent de preuve. **Un article dont une image n'a pas ces champs n'est pas valide.** Les images sont servies par `next/image` depuis le site : aucun site externe à autoriser dans la configuration ni dans la politique de sécurité.

**Validation.** À la construction du site, chaque article est vérifié : champs obligatoires présents, domaine et gabarit connus, fichiers d'images existants, crédits remplis, aucun HTML. Un article invalide **fait échouer la construction avec un message clair**, plutôt que d'être publié à moitié. Le même contrôle est lançable à la main avant de commiter.

## 6. Les gabarits — [ma proposition]

Le gabarit ne décide que de la **mise en page** ; la charte (couleurs, polices, espacements, composants) reste celle du site. Même fichier, trois rendus possibles.

| Gabarit | Pour | Rendu |
|---|---|---|
| `a-quoi-ca-sert` | expliquer un sujet (« un site pour une TPE, à quoi ça sert ») | lecture continue, une image large possible au milieu |
| `ou-l-utiliser` | énumérer des situations (« l'IA, où l'utiliser ») | chaque titre de niveau 2 devient une carte, avec une petite image possible |
| `par-ou-commencer` | aider à décider | étapes numérotées, encadré « à retenir » |

**Commun aux trois**
- En-tête et pied de page du site, titre, domaine, date.
- **Image de couverture** en haut et comme image de partage ; sans couverture, le motif de courbes de niveau du site (`TopographicContours`) prend la place et l'image de partage par défaut du site est utilisée.
- **Bloc de fin « Où je peux intervenir »**, produit **par le site** (pas écrit dans l'article) à partir du domaine : phrase, lien vers la page de service, bouton « Parler de mon besoin ». Il est obligatoire et garantit le lien vers la page de service.

La forme exacte des gabarits sera montrée à Christopher sur le serveur de test avant d'être figée ; les noms et le nombre sont à confirmer.

## 7. Côté site

1. **Lecture des articles** côté serveur, au moment de la construction, avec la validation du §5. Pages statiques ; `generateStaticParams` et pas de page à la volée. Avec `output: "standalone"`, le dossier `content/blog` doit être embarqué dans la construction : point à vérifier au moment du plan.
2. **`/blog`** : liste des articles (couverture, titre, description, domaine, date), du plus récent au plus ancien. **S'il n'y a aucun article publié, la page renvoie 404.** Le filtre par domaine ne s'affiche que s'il y a des articles dans au moins deux domaines ; sinon il serait vide de sens **[ma proposition]**. Si le filtre est dans l'adresse (`?domaine=…`), le canonical des variantes pointe vers `/blog`.
3. **`/blog/[slug]`** : rendu selon le gabarit, bloc de fin du §6.
4. **SEO** : métadonnées et canonical via `pageMetadata` (`lib/seo.ts`), image de partage = couverture, données structurées `BlogPosting` reliées à l'organisation et à la personne déjà déclarées dans `app/layout.tsx`, articles publiés ajoutés à `app/sitemap.ts` (`lastmod` = `updatedAt` seulement s'il existe, sinon aucun `lastmod`), `/blog` et chaque article indexables, `public/llms.txt` mis à jour.
5. **Navigation** : le lien « Blog » apparaît **automatiquement** dès qu'il existe un article publié, et jamais avant. Emplacement proposé : colonne « L'agence » du pied de page. L'ajouter à l'en-tête est une décision de Christopher **[à confirmer]**.
6. **Brouillons et exemples.** Les articles d'essai servent à construire et tester les gabarits ; ils sont `draft: true`. Un réglage local (jamais défini dans la production) les rend visibles pour prévisualiser. Ce réglage n'est jamais dans `.env.prod.local` et `scripts/seo-check.sh` vérifie qu'aucun brouillon n'est visible en production.

## 8. Règles éditoriales — [ma proposition], à ajuster avec Christopher

Elles seront consignées dans `docs/BLOG.md`, le document que lira l'agent spécialisé.

- Chaque article est **reformulé, jamais recopié** : pas de passage repris tel quel d'une source.
- Chaque article apporte quelque chose que les sources n'ont pas : l'angle de l'agence, la situation d'un dirigeant vosgien, ce que l'agence peut faire. Un article qui ne dit que ce que disent les sources n'est pas publié.
- **Aucun chiffre** repris d'une source, puisque les sources ne sont pas citées. Aucune statistique, aucun pourcentage, aucun « selon une étude ».
- Aucun cas client, nom d'entreprise, témoignage ou résultat inventé ; aucun client sous confidentialité.
- Voix, vocabulaire et interdits du §4.
- Rythme : quelques articles de qualité plutôt qu'un flux (cf. anti-but du §3).

## 9. Ordre de réalisation

1. Valider ce document, puis le plan.
2. Construire le moteur (lecture, validation, `/blog`, `/blog/[slug]`, SEO) et les trois gabarits, avec des articles d'essai en brouillon.
3. Montrer les gabarits à Christopher sur le serveur de test ; ajuster.
4. Écrire `docs/BLOG.md` (format, gabarits, règles éditoriales, règles d'images) : c'est le contrat de l'agent spécialisé.
5. Déployer le moteur : sans article publié, le blog est invisible.
6. Premier vrai article, écrit puis relu par Christopher ; c'est lui qui passe `draft` à `false`. Le blog et son lien apparaissent alors.
7. Demande d'indexation de `/blog` et du premier article dans Search Console.

## 10. Points ouverts

- Noms et nombre définitifs des gabarits (§6).
- Lien « Blog » dans l'en-tête en plus du pied de page.
- Pexels : relire sa licence sur la page officielle au moment de rédiger `docs/BLOG.md` (lue le 2026-10-30 : usage gratuit, crédit non obligatoire, modification permise ; interdits : revente telle quelle, laisser croire à l'appui d'une personne ou d'une marque visible, redistribution sur une autre banque, usage comme marque). Conséquence pour les articles : éviter les visages reconnaissables et les marques visibles.
- La clé Pexels vit dans le dossier de l'agent marketing, pas dans ce dépôt. Où l'agent spécialisé du blog la trouvera (même clé ou clé à lui) est à décider ; elle ne doit jamais entrer dans le dépôt du site.
- Qui passe un article de brouillon à publié : Christopher pour les premiers ; ensuite à décider.
- Thèmes des premiers articles et rythme visé.
- Comptage de visites du blog, repoussé à plus tard.

## 11. Documentation à mettre à jour

`docs/PRD.md` (le blog est « hors périmètre V1 »), `docs/ARCHITECTURE.md`, `CLAUDE.md` (liste de navigation et règle sur les pages), `scripts/seo-check.sh`, `docs/decisions/` (une entrée), et la création de `docs/BLOG.md`.
