import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { BlogContentError } from "../lib/blog/errors.ts";
import { loadArticles } from "../lib/blog/articles.ts";

type Workspace = { contentDir: string; publicDir: string };

function workspace(): Workspace {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "blog-"));
  const contentDir = path.join(root, "content");
  const publicDir = path.join(root, "public");
  fs.mkdirSync(contentDir, { recursive: true });
  fs.mkdirSync(publicDir, { recursive: true });
  return { contentDir, publicDir };
}

function header(extra: Record<string, string> = {}): string {
  const fields = {
    title: '"Un titre"',
    description: '"Une description."',
    domain: "automatisation",
    publishedAt: "2026-12-01",
    ...extra,
  };
  return Object.entries(fields)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");
}

function write(space: Workspace, name: string, front: string, body = "Texte."): void {
  fs.writeFileSync(path.join(space.contentDir, name), `---\n${front}\n---\n${body}\n`);
}

const IMAGE_FRONT = `images:
  - file: couverture.jpg
    alt: Un atelier
    source: Pexels
    sourceUrl: https://www.pexels.com/photo/exemple-1/
    licence: Licence Pexels
    author: Prénom Nom
    width: 1600
    height: 900`;

function load(space: Workspace, showDrafts = false) {
  return loadArticles({ ...space, showDrafts });
}

function failure(run: () => unknown): string {
  try {
    run();
  } catch (error) {
    assert.ok(error instanceof BlogContentError);
    return error.message;
  }
  assert.fail("une erreur était attendue");
}

test("deux articles publiés sont rendus du plus récent au plus ancien", () => {
  const space = workspace();
  write(space, "ancien.md", header({ publishedAt: "2026-11-01" }));
  write(space, "recent.md", header({ publishedAt: "2026-12-05" }));
  assert.deepEqual(
    load(space).map((article) => article.slug),
    ["recent", "ancien"],
  );
});

test("un brouillon est absent par défaut, même avec un en-tête invalide, et présent sur demande", () => {
  const space = workspace();
  write(space, "brouillon.md", header({ draft: "true", domain: "domaine-inconnu" }));
  assert.deepEqual(load(space), []);
  assert.match(failure(() => load(space, true)), /^brouillon\.md : .*domain/);
});

test("un brouillon valide est rendu quand les brouillons sont demandés", () => {
  const space = workspace();
  write(space, "brouillon.md", header({ draft: "true" }));
  const articles = load(space, true);
  assert.equal(articles.length, 1);
  assert.equal(articles[0].draft, true);
});

test("une image déclarée mais absente du disque fait échouer, avec le fichier dans le message", () => {
  const space = workspace();
  write(space, "mon-article.md", `${header({ cover: "couverture.jpg" })}\n${IMAGE_FRONT}`);
  const message = failure(() => load(space));
  assert.match(message, /^mon-article\.md : /);
  assert.match(message, /couverture\.jpg/);
});

test("une image du texte non déclarée dans images fait échouer", () => {
  const space = workspace();
  write(space, "mon-article.md", header(), "![Un atelier](atelier.jpg)");
  assert.match(failure(() => load(space)), /atelier\.jpg/);
});

test("la couverture rend son adresse publique et ses dimensions", () => {
  const space = workspace();
  fs.mkdirSync(path.join(space.publicDir, "blog", "mon-article"), { recursive: true });
  fs.writeFileSync(path.join(space.publicDir, "blog", "mon-article", "couverture.jpg"), "x");
  write(space, "mon-article.md", `${header({ cover: "couverture.jpg" })}\n${IMAGE_FRONT}`);
  const [article] = load(space);
  assert.deepEqual(article.cover, {
    src: "/blog/mon-article/couverture.jpg",
    alt: "Un atelier",
    width: 1600,
    height: 900,
  });
});

test("un article invalide fait échouer avec son nom de fichier en tête du message", () => {
  const space = workspace();
  write(space, "mon-article.md", header({ domain: "marketing" }));
  assert.match(failure(() => load(space)), /^mon-article\.md : /);
});

test("du HTML dans le texte fait échouer", () => {
  const space = workspace();
  write(space, "mon-article.md", header(), "<script>alert(1)</script>");
  assert.match(failure(() => load(space)), /^mon-article\.md : .*HTML/);
});

test("un fichier qui n'est pas en .md est ignoré", () => {
  const space = workspace();
  fs.writeFileSync(path.join(space.contentDir, "LISEZMOI.txt"), "ignoré");
  assert.deepEqual(load(space), []);
});

test("un nom de fichier qui n'est pas un slug valide fait échouer", () => {
  const space = workspace();
  write(space, "Mon Article.md", header());
  assert.match(failure(() => load(space)), /slug/);
});

test("un dossier de contenu absent donne une liste vide", () => {
  const space = workspace();
  assert.deepEqual(
    loadArticles({ contentDir: path.join(space.contentDir, "absent"), publicDir: space.publicDir, showDrafts: false }),
    [],
  );
});