# Blog : contrat de rédaction

Rédigé le 2026-11-27 à 10:00 (Europe/Paris).

Ce document est le contrat de l'agent spécialisé blog. Il décrit le format **tel que le code le valide aujourd'hui** (`lib/blog/schema.ts`, `lib/blog/markdown.ts`, `lib/blog/articles.ts`). Quand le code et ce document divergent, le code fait foi, et ce document est à corriger.

Les points marqués **[à confirmer]** ne sont pas tranchés. Ne pas les appliquer sans accord de Christopher.

Référence de décision : `docs/superpowers/specs/2026-11-26-blog-design.md`.

---

## 1. Principe

- Un article = **un fichier** `content/blog/<slug>.md` + **ses images** dans `public/blog/<slug>/`.
- Publier = passer `draft` à `false`, commiter, déployer. Aucune base de données, aucun CMS, aucune API.
- Le site **valide** chaque article à la construction. Un article invalide fait échouer la construction avec un message qui nomme le champ en cause. Il n'est jamais publié à moitié.
- Un brouillon (`draft: true`) n'est pas validé et n'est jamais visible en production.

---

## 2. En-tête (frontmatter)

Le fichier commence par `---`, puis l'en-tête au format YAML, puis une seconde ligne `---`.

| Champ | Obligatoire | Règle |
|---|---|---|
| `title` | oui | Titre de la page (H1). Non vide. |
| `description` | oui | 160 caractères au maximum. Visé : ~150, pour Google et le partage. |
| `domain` | oui | Un des quatre domaines ci-dessous. |
| `template` | non | Un des trois gabarits (section 4). Valeur inconnue → gabarit `a-quoi-ca-sert`, sans erreur. |
| `publishedAt` | oui | Date `AAAA-MM-JJ`, existante. |
| `updatedAt` | non | Même format. **Seulement** si le contenu change vraiment. |
| `draft` | non | `true` = brouillon. Défaut : `false`. |
| `cover` | non | **Nom de fichier** d'une image déclarée dans `images`, avec un `alt`. |
| `images` | non | Liste des images de l'article (section 6). Défaut : liste vide. |

**Clés inconnues : erreur.** Une faute de frappe (`draf: true`) fait échouer la validation au lieu de publier silencieusement. Ne jamais inventer de clé.

### Domaines (`domain`)

Chaque domaine correspond à une page de service. Le domaine détermine le bloc de fin (section 5).

| Valeur | Page de service |
|---|---|
| `creation-site-internet` | `/creation-site-internet` |
| `automatisation` | `/automatisation` |
| `intelligence-artificielle` | `/intelligence-artificielle` |
| `outils-metier` | `/outils-metier` |

Un article = **un seul domaine**. Si un sujet touche deux domaines, on écrit deux articles.

---

## 3. Corps de l'article

### Autorisé

- Paragraphes séparés par une ligne vide.
- Titres `##` et `###` uniquement.
- Listes à puces (`- `) et numérotées (`1. `).
- `**gras**` et `*italique*`.
- Liens `[texte](adresse)`, avec une adresse :
  - `https://…` ou `http://…` ;
  - `mailto:…` ;
  - un chemin interne du site, commençant par un seul `/` (ex. `/automatisation`).
- Citation `> …` : rendue en encadré « À retenir » dans le gabarit `par-ou-commencer`, en citation dans les autres.
- Images `![texte alternatif](nom-du-fichier.jpg)` (section 6).

### Interdit (refusé à la validation)

- **HTML** sous toutes ses formes (`<p>`, `<img>`, `<div>`…). Le site ne joue jamais de HTML brut.
- Titre `#` (niveau 1). Le titre de page vient de l'en-tête.
- Titres de niveau 4 et plus.
- Liens `javascript:`, `data:`, ou `//adresse` (sans protocole).
- Image sans `alt`, ou dont le nom contient un dossier (`../x.jpg`).

### Structure type

- Le texte **avant le premier `##`** est l'introduction. Pas de titre.
- Chaque `##` ouvre une section. Les `###` restent dans leur section.
- Longueur indicative : 3 à 5 sections, chacune centrée sur une idée.

---

## 4. Gabarits

Le gabarit ne change que la mise en page. Le texte est le même.

| Gabarit | Usage | Rendu |
|---|---|---|
| `a-quoi-ca-sert` (défaut) | expliquer un sujet | Bandes pleine largeur, une par `##`. Une section avec image la place à côté du texte, en alternant les côtés (gauche, droite, gauche…). Une section sans image met son titre à gauche et son texte à droite. |
| `ou-l-utiliser` | énumérer des situations | Chaque `##` devient une **carte** dans une grille pleine largeur. La première image de la section sert de vignette. |
| `par-ou-commencer` | aider à décider | Comme `a-quoi-ca-sert`, mais chaque `##` est une **étape numérotée**. Une citation devient l'encadré « À retenir ». |

Dans les trois, l'article s'ouvre sur deux colonnes (titre, résumé et date à gauche, couverture à droite), le texte avant le premier `##` est une introduction pleine largeur (à garder courte), et l'article se termine par le bloc de fin (section 5). Une image de section doit être pensée pour un format paysage proche de 4/3.

Choisir le gabarit selon la forme de l'article, pas selon l'effet voulu. Pour `ou-l-utiliser`, chaque `##` doit donc être une situation distincte, et chaque section doit tenir en une carte.

---

## 5. Bloc de fin « Où je peux intervenir »

- **Produit par le site**, à partir du `domain`. L'article **ne l'écrit pas** et ne le recopie pas.
- Contient : une phrase, un bouton « Parler de mon besoin » (contact), un lien « Voir la page « … » » vers la page de service.
- Garantit qu'aucun article ne quitte le blog sans lien vers sa page de service.

### Liens dans le corps

- **Un seul lien vers la page de service** dans le corps est autorisé, et recommandé, placé juste après la section qui décrit le problème que la prestation résout. **[à confirmer]**
- Aucun appel à l'action en début d'article : le lecteur n'a pas encore reconnu son problème.
- Ancres formulées comme une action : « voir comment nous accompagnons… ». Jamais « cliquez ici ».
- Liens externes : aucun n'est requis. Si on en met un, il doit pointer vers une source d'autorité. **Les sources ne sont jamais citées dans le texte** (règle D3, section 7).

---

## 6. Images

### Source

**Pexels**, via son API. La clé `PEXELS_API_KEY` est dans le dossier de l'agent marketing.

- **La clé n'entre jamais dans le dépôt**, ni dans un fichier, ni dans un commit, ni dans un message.
- Le site n'appelle jamais Pexels. L'agent télécharge l'image dans le dépôt, puis le site la sert.

### Procédure

1. Chercher une image à partir d'un mot-clé lié à l'article.
2. Vérifier avant de télécharger :
   - pas de visage reconnaissable ;
   - pas de marque ou de logo visible ;
   - aucune personne qui semble appuyer l'article ou la marque de l'agence.
3. Télécharger dans `public/blog/<slug>/`, en 1 600 px de large au maximum. Nom de fichier simple : lettres, chiffres, `.` `_` `-`, extension `jpg`, `png`, `webp` ou `avif`.
4. Déclarer chaque image dans `images`, avec **tous** ces champs :

```yaml
images:
  - file: couverture.jpg      # nom simple, sans dossier
    alt: "Description utile pour un lecteur qui ne voit pas l'image"
    source: Pexels
    sourceUrl: https://www.pexels.com/photo/…   # https:// obligatoire
    licence: Licence Pexels
    author: Nom du photographe, tel qu'indiqué par Pexels
    width: 1600                 # dimensions réelles du fichier, entiers positifs
    height: 900
```

5. Pour la couverture : `cover: couverture.jpg`. Cette image doit exister dans `images` et avoir un `alt`.
6. Dans le corps : `![Texte alternatif](fichier.jpg)`. L'`alt` est obligatoire.

**Une image sans `source`, `sourceUrl`, `licence` ou `author` rend l'article invalide.** Il n'est pas publié.

### Licence Pexels

Relue le 2026-10-30 sur la page officielle, à relire avant chaque nouvelle utilisation de cette banque.

- Permis : usage gratuit, crédit non obligatoire, modification.
- Interdit : revente de l'image telle quelle, redistribution sur une autre banque, usage comme marque, laisser croire à l'appui d'une personne ou d'une marque visible.

---

## 7. Voix et règles éditoriales

### Voix (charte du site)

- Je, vouvoiement (« vous »).
- Discours humain, direct, local. Compréhensible par un dirigeant non technicien.
- Pas de jargon technique dans le texte public : API, middleware, SaaS, RAG, workflow, agents, architecture, framework, etc.
- Ne jamais écrire « numérique » comme catégorie.
- Pas de « payant », pas de HT/TTC.
- Pas de chatbot, pas de calendrier obligatoire, pas de qualification commerciale.

### Règles de fond

- **Reformuler, ne jamais recopier.** Aucune phrase reprise telle quelle d'une source.
- **Apporter quelque chose que les sources n'ont pas** : l'angle de l'agence, la situation d'un dirigeant vosgien, ce que l'agence peut faire. Un article qui ne dit que ce que disent les sources n'est pas publié.
- **Aucun chiffre repris d'une source**, puisque les sources ne sont pas citées. Pas de statistique, de pourcentage, ni de « selon une étude ».
- **Aucun cas client, nom d'entreprise, témoignage, résultat ou certification inventé.** Aucun client sous confidentialité. Les cas réels, s'ils existent, sont anonymisés et validés par Christopher.
- **Aucune affirmation que l'agence ne peut pas défendre.** Le doute se traite en le signalant à Christopher, jamais en l'écrivant.

### Ce que l'agent ne fait pas seul

- Choisir un angle à la place de Christopher.
- Passer un article à `draft: false`. C'est Christopher qui publie.
- Ajouter une prestation, une page ou un domaine.

---

## 8. Procédure, de bout en bout

1. **Entrée** : thème, sources (texte collé), prestation visée, question à laquelle répond l'article.
2. **Vérification** : le domaine existe. Sinon, demander.
3. **Lecture des sources** : extraire les faits et la structure. Tenir une trace interne de l'origine de chaque idée. Cette trace n'entre jamais dans l'article.
4. **Angle** : proposer 2 ou 3 angles propres à l'agence. Christopher choisit. **Aucune expérience n'est inventée.**
5. **Réécriture** : section par section, en voix de l'agence.
6. **Gabarit** : choisir selon la forme (section 4).
7. **Images** : section 6.
8. **Liens** : un lien vers la page de service dans le corps, si pertinent (section 5).
9. **Contrôle** : section 9.
10. **Livrable** : le fichier `content/blog/<slug>.md` avec `draft: true`, ses images, et une note séparée pour Christopher (les liens du corps, les points à vérifier, le résultat du contrôle).

---

## 9. Contrôle avant commit

Dans le dépôt, avec les dépendances installées :

```bash
npm test          # tests unitaires, dont la validation des en-têtes
npm run build     # valide les articles non brouillons ; échoue avec un message clair
```

Contrôles manuels, à faire avant de commiter :

- chaque image listée dans `images` existe dans `public/blog/<slug>/` ;
- chaque image a `alt`, `source`, `sourceUrl`, `licence`, `author`, `width`, `height` ;
- aucun HTML, aucun titre `#`, aucune clé inconnue ;
- aucun chiffre sourcé, aucun cas client inventé ;
- le domaine correspond bien au sujet de l'article ;
- le texte se lit sans jargon.

Prévisualiser un brouillon en local : construire avec `BLOG_SHOW_DRAFTS=1 NEXT_PUBLIC_POSTHOG_API_KEY= NEXT_PUBLIC_GA_ID= NEXT_PUBLIC_POSTHOG_HOST= npm run build`, puis servir la version construite (`PORT=3100 HOSTNAME=127.0.0.1 node .next/standalone/server.js`, après avoir copié `public` et `.next/static` dans `.next/standalone/`). **Jamais `npm run dev`** : `.env.local` contient de vraies clés. Ce réglage n'est **jamais** défini en production. Contrôle du résultat : `scripts/blog-check.sh http://127.0.0.1:3100 drafts` (articles d'essai) ou `prod` (production).

**À la première publication seulement** : ajouter la ligne « Blog » à `public/llms.txt` et demander l'indexation de `/blog` et de l'article dans Search Console. Avant le premier article publié, le blog est invisible (404, aucun lien dans l'en-tête, le pied de page ni le plan du site) ; avec le premier, tout apparaît d'un coup.

---

## 10. Exemple d'en-tête valide

```yaml
---
title: "À quoi sert un site internet pour une petite entreprise ?"
description: "Ce qu'un site change pour une entreprise vosgienne, et ce qu'il ne fait pas à sa place."
domain: creation-site-internet
template: a-quoi-ca-sert
publishedAt: 2026-12-04
draft: true
cover: couverture.png
images:
  - file: couverture.png
    alt: "Description de la couverture"
    source: Pexels
    sourceUrl: https://www.pexels.com/photo/exemple-123/
    licence: Licence Pexels
    author: Prénom Nom
    width: 1200
    height: 675
---
```

Les fichiers `content/blog/exemple-*.md` sont des articles d'essai en brouillon. Ils ne sont pas des modèles de contenu.

---

## 11. Points à confirmer

1. **Lien inline dans le corps** : oui, non, ou selon la prestation ? (section 5)
2. **Passage en publication** : Christopher seul, ou une autre personne à décider ?
3. **Rôle du skill global `redaction-article-seo`** par rapport à cet agent : préfiguration, ou procédure que l'agent reprend ?
4. **Emplacement de la clé Pexels** pour l'agent, hors dépôt.
5. **Thèmes des premiers articles** et rythme visé.
6. **Phrase « premier échange gratuit et sans engagement »** du bloc de fin : déjà utilisée sur le site (`components/method.tsx`, `components/contact-cta.tsx`). À confirmer comme affirmation défendable pour le blog.
