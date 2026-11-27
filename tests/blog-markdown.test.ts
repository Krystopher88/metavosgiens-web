import { test } from "node:test";
import assert from "node:assert/strict";
import { BlogContentError } from "../lib/blog/errors.ts";
import { parseBody, parseInline, splitFrontmatter } from "../lib/blog/markdown.ts";

function failure(run: () => unknown): string {
  try {
    run();
  } catch (error) {
    assert.ok(error instanceof BlogContentError);
    return error.message;
  }
  assert.fail("une erreur était attendue");
}

test("un titre, puis un paragraphe avec gras, italique et lien", () => {
  const blocks = parseBody(
    "## Titre\n\nTexte **gras** et *italique* et [lien](https://exemple.fr).",
  );
  assert.equal(blocks.length, 2);
  assert.equal(blocks[0].type, "heading");
  assert.equal(blocks[0].type === "heading" && blocks[0].level, 2);
  const paragraph = blocks[1];
  assert.equal(paragraph.type, "paragraph");
  if (paragraph.type !== "paragraph") return;
  assert.deepEqual(paragraph.inlines, [
    { type: "text", text: "Texte " },
    { type: "strong", text: "gras" },
    { type: "text", text: " et " },
    { type: "em", text: "italique" },
    { type: "text", text: " et " },
    { type: "link", text: "lien", href: "https://exemple.fr" },
    { type: "text", text: "." },
  ]);
});

test("liste à puces et liste numérotée", () => {
  const bullets = parseBody("- a\n- b");
  assert.deepEqual(bullets, [
    {
      type: "list",
      ordered: false,
      items: [[{ type: "text", text: "a" }], [{ type: "text", text: "b" }]],
    },
  ]);
  const numbered = parseBody("1. a\n2. b");
  assert.equal(numbered[0].type === "list" && numbered[0].ordered, true);
  assert.equal(numbered[0].type === "list" && numbered[0].items.length, 2);
});

test("une citation", () => {
  assert.deepEqual(parseBody("> à retenir"), [
    { type: "quote", inlines: [{ type: "text", text: "à retenir" }] },
  ]);
});

test("une image seule sur sa ligne devient un bloc image", () => {
  assert.deepEqual(parseBody("![Une cuisine](cuisine.jpg)"), [
    { type: "image", file: "cuisine.jpg", alt: "Une cuisine" },
  ]);
});

test("une image sans texte alternatif est refusée", () => {
  assert.match(failure(() => parseBody("![](x.jpg)")), /alt/);
});

test("une image dont le nom contient un dossier est refusée", () => {
  assert.match(failure(() => parseBody("![Un texte](../x.jpg)")), /image/);
});

test("du HTML est refusé", () => {
  assert.match(failure(() => parseBody("<script>alert(1)</script>")), /HTML/);
  assert.match(failure(() => parseBody("Texte <b>gras</b>")), /HTML/);
});

test("un signe inférieur dans une phrase n'est pas du HTML", () => {
  assert.doesNotThrow(() => parseBody("Si a < b alors c."));
});

test("les liens javascript:, data: et ftp: sont refusés", () => {
  assert.match(failure(() => parseBody("[x](javascript:alert(1))")), /lien/);
  assert.match(failure(() => parseBody("[x](data:text/html,a)")), /lien/);
  assert.match(failure(() => parseBody("[x](ftp://a.b)")), /lien/);
  assert.match(failure(() => parseBody("[x](//autre.site/page)")), /lien/);
});

test("les liens https, http, mailto et internes sont admis", () => {
  for (const href of ["https://a.fr", "http://a.fr", "mailto:a@b.fr", "/tarif"]) {
    assert.doesNotThrow(() => parseBody(`[x](${href})`));
  }
});

test("un titre de niveau 1 ou 4 est refusé", () => {
  assert.match(failure(() => parseBody("# Titre")), /titre/);
  assert.match(failure(() => parseBody("#### Titre")), /titre/);
});

test("des ** sans fermeture restent du texte", () => {
  assert.deepEqual(parseInline("un **mot sans fin"), [{ type: "text", text: "un **mot sans fin" }]);
});

test("une multiplication avec des étoiles entourées d'espaces reste du texte", () => {
  assert.deepEqual(parseInline("2 * 3 * 4"), [{ type: "text", text: "2 * 3 * 4" }]);
});

test("des étoiles collées à des chiffres ou des lettres restent du texte", () => {
  assert.deepEqual(parseInline("de 10*2 et 3*4"), [{ type: "text", text: "de 10*2 et 3*4" }]);
});

test("un mot entouré d'étoiles reste de l'italique, même devant une ponctuation", () => {
  assert.deepEqual(parseInline("un *mot*, puis (*autre*)"), [
    { type: "text", text: "un " },
    { type: "em", text: "mot" },
    { type: "text", text: ", puis (" },
    { type: "em", text: "autre" },
    { type: "text", text: ")" },
  ]);
});

test("une adresse de lien peut contenir des parenthèses", () => {
  assert.deepEqual(parseInline("voir [la page](https://fr.wikipedia.org/wiki/Vosges_(massif)) ici"), [
    { type: "text", text: "voir " },
    { type: "link", text: "la page", href: "https://fr.wikipedia.org/wiki/Vosges_(massif)" },
    { type: "text", text: " ici" },
  ]);
});

test("des lignes consécutives forment un seul paragraphe", () => {
  const blocks = parseBody("première ligne\nseconde ligne");
  assert.equal(blocks.length, 1);
  assert.deepEqual(blocks[0], {
    type: "paragraph",
    inlines: [{ type: "text", text: "première ligne seconde ligne" }],
  });
});

test("un paragraphe est interrompu par une liste qui le suit", () => {
  const blocks = parseBody("Intro\n- a\n- b");
  assert.deepEqual(
    blocks.map((block) => block.type),
    ["paragraph", "list"],
  );
});

test("splitFrontmatter lit l'en-tête et rend le corps", () => {
  assert.deepEqual(splitFrontmatter("---\ntitle: A\n---\nCorps"), {
    data: { title: "A" },
    body: "Corps",
  });
});

test("splitFrontmatter lit une date non entourée de guillemets comme du texte", () => {
  const { data } = splitFrontmatter("---\npublishedAt: 2026-12-01\ndraft: true\n---\nx");
  assert.deepEqual(data, { publishedAt: "2026-12-01", draft: true });
});

test("splitFrontmatter refuse un fichier sans en-tête", () => {
  assert.match(failure(() => splitFrontmatter("Juste du texte")), /en-tête/);
});

test("splitFrontmatter refuse un YAML invalide", () => {
  assert.match(failure(() => splitFrontmatter("---\ntitle: a: b: c\n---\nx")), /YAML/);
});