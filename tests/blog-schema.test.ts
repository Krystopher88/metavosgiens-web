import { test } from "node:test";
import assert from "node:assert/strict";
import { BlogContentError } from "../lib/blog/errors.ts";
import { parseFrontmatter } from "../lib/blog/schema.ts";

const valid = {
  title: "À quoi sert un site pour une TPE",
  description: "Une description courte et claire de l'article pour les moteurs de recherche.",
  domain: "automatisation",
  publishedAt: "2026-12-01",
};

const image = {
  file: "couverture.jpg",
  alt: "Un atelier",
  source: "Pexels",
  sourceUrl: "https://www.pexels.com/photo/exemple-123/",
  licence: "Licence Pexels",
  author: "Prénom Nom",
  width: 1600,
  height: 900,
};

function errorMessage(input: unknown): string {
  try {
    parseFrontmatter(input);
  } catch (error) {
    assert.ok(error instanceof BlogContentError);
    return error.message;
  }
  assert.fail("une erreur était attendue");
}

test("un en-tête minimal reçoit les valeurs par défaut", () => {
  const result = parseFrontmatter(valid);
  assert.equal(result.draft, false);
  assert.deepEqual(result.images, []);
  assert.equal(result.template, "a-quoi-ca-sert");
});

test("un gabarit inconnu n'est pas une erreur et prend le gabarit par défaut", () => {
  assert.equal(parseFrontmatter({ ...valid, template: "inconnu" }).template, "a-quoi-ca-sert");
  assert.equal(parseFrontmatter({ ...valid, template: "ou-l-utiliser" }).template, "ou-l-utiliser");
});

test("un domaine inconnu est refusé et le message nomme le champ", () => {
  assert.match(errorMessage({ ...valid, domain: "marketing" }), /domain/);
});

test("une description de plus de 160 caractères est refusée", () => {
  assert.match(errorMessage({ ...valid, description: "a".repeat(161) }), /description/);
});

test("une date inexistante est refusée", () => {
  assert.match(errorMessage({ ...valid, publishedAt: "2026-13-45" }), /publishedAt/);
});

test("une image sans licence est refusée et le message nomme le champ", () => {
  const { licence, ...withoutLicence } = image;
  void licence;
  assert.match(errorMessage({ ...valid, images: [withoutLicence] }), /licence/);
});

test("une adresse source qui n'est pas en https est refusée", () => {
  assert.match(
    errorMessage({ ...valid, images: [{ ...image, sourceUrl: "http://exemple.fr" }] }),
    /sourceUrl/,
  );
});

test("une couverture non déclarée dans images est refusée", () => {
  assert.match(errorMessage({ ...valid, cover: "absente.jpg" }), /cover/);
});

test("une couverture sans texte alternatif est refusée", () => {
  const { alt, ...withoutAlt } = image;
  void alt;
  assert.match(errorMessage({ ...valid, cover: "couverture.jpg", images: [withoutAlt] }), /alt/);
});

test("une couverture déclarée avec son texte alternatif est acceptée", () => {
  const result = parseFrontmatter({ ...valid, cover: "couverture.jpg", images: [image] });
  assert.equal(result.cover, "couverture.jpg");
});

test("une clé inconnue (faute de frappe sur draft) est refusée", () => {
  assert.match(errorMessage({ ...valid, draf: true }), /draf/);
});

test("un nom de fichier d'image avec un dossier est refusé", () => {
  assert.match(
    errorMessage({ ...valid, images: [{ ...image, file: "../secret.jpg" }] }),
    /file/,
  );
});